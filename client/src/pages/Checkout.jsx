import React, { useEffect, useState } from "react";
import addImg from "../assets/img/banner.png";
import axios from "axios";
import { toast } from "react-toastify";
import { useCart } from "../context/CartContext";
import { useUser } from "../context/UserContext";
import { BASE_URL } from "../config";
import md5 from "md5";
const Checkout = () => {
  const { cartItems } = useCart();
  const { company } = useUser();

  const [formData, setFormData] = useState({
    merchantno: "",
    secretKey: "",
    callback_url: "",
    order_id: "",
    lname: "",
    fname: "",
    mobile_no: "",
    email: "",
    currency: "",
    address: "",
    city: "",
    state: "",
    country: "",
    pincode: "",
    description: "",
    upi_id: "",
    pay_by: "",
    payment_mode: "",
  });

  const [errors, setErrors] = useState({});
  const [selected, setSelected] = useState("upi");

  const generateTransactionId = () => {
    const timestamp = Date.now().toString().slice(-6);
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return `VELIXA-${timestamp}${randomNum}`;
  };

  const [order_id] = useState(generateTransactionId());
  const totalPrice = cartItems.reduce((acc, item) => {
    let price = 0;
    try {
      const parsed = JSON.parse(item.price);
      price = parsed[0]?.finalAmount ?? 0;
    } catch {
      price = 0;
    }
    return acc + price * item.quantity;
  }, 0);

  const gstRate = totalPrice <= 1000 ? 5 : 12;
  const gstAmount = (totalPrice * gstRate) / 100;
  const grandTotal = parseFloat(totalPrice + gstAmount).toFixed(2);

  useEffect(() => {
    if (company) {
      setFormData((prev) => ({
        ...prev,
        merchantno: company.merchantno || "",
        secretKey: company.secretKey || "",
        callback_url: company.callback_url || "",
        currency: company.currency || "",
        description: company.description || "",
        pay_by: company.pay_by || "",
        payment_mode: company.payment_mode || "",
      }));
    }
  }, [company]);

  useEffect(() => {
    const fetchLocation = async () => {
      if (formData.pincode.length === 6) {
        try {
          const res = await axios.get(
            `https://api.postalpincode.in/pincode/${formData.pincode}`
          );
          const data = res.data[0];
          if (data.Status === "Success") {
            const office = data.PostOffice[0];
            setFormData((prev) => ({
              ...prev,
              city: office.District,
              state: office.State,
              country: office.Country || "India",
            }));
          } else {
            toast.error("Invalid PIN code.");
          }
        } catch {
          toast.error("Failed to fetch address info.");
        }
      }
    };
    fetchLocation();
  }, [formData.pincode]);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };
  const validate = () => {
    const newErrors = {};

    if (!formData.fname) newErrors.fname = "First name is required";
    if (!formData.lname) newErrors.lname = "Last name is required";

    if (!formData.mobile_no || !/^\d{10}$/.test(formData.mobile_no)) {
      newErrors.mobile_no = "Enter valid 10-digit mobile number";
    }

    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.address) newErrors.address = "Address is required";
    if (!formData.city) newErrors.city = "City is required";
    if (!formData.state) newErrors.state = "State is required";
    if (!formData.country) newErrors.country = "Country is required";

    if (!formData.pincode || !/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = "Enter a valid 6-digit PIN code";
    }

    if (selected === "upi" && !formData.upi_id) {
      newErrors.upi_id = "UPI ID is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const storeDetails = async () => {
    const authToken = localStorage.getItem("token");
    try {
      const billingDetails = {
        order_id,
        upi_id: formData.upi_id,
        firstName: formData.fname,
        lastName: formData.lname,
        country: formData.country,
        streetAddress: formData.address,
        state: formData.state,
        city: formData.city,
        postcode: formData.pincode,
        phone: formData.mobile_no,
        email: formData.email,
      };
      const response = await axios.post(
        `${BASE_URL}/placeOrder`,
        {
          order_id,
          billingDetails,
        },
        {
          headers: {
            Authorization: `Bearer ${authToken}`,
          },
        }
      );
      if (response.status === 200) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        alert("Failed to place order.");
      }
    } catch (error) {
      alert(error.message || "Network Error");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const updatedAmount = parseFloat(grandTotal).toFixed(2);
    const returnUrl = `https://velixa.co.in/confirm-order?order_id=${order_id}`;
    // const returnUrl = `http://localhost:3000/confirm-order?order_id=${order_id}`;
    const checksumString = `${formData.merchantno}#@#${updatedAmount}@#@${order_id}#@#${formData.mobile_no}@#@${returnUrl}#@#${formData.secretKey}`;
    const checksum = md5(checksumString);
    const finalFormData = {
      ...formData,
      amount: updatedAmount,
      return_url: returnUrl,
      order_id,
      checksum,
    };
    const paymentUrl = company?.payment_url;
    await storeDetails();
    try {
      const response = await axios.post(
        paymentUrl,
        JSON.stringify(finalFormData),
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        }
      );
      const result = response.data;
      if (result.status === "SUCCESS" && result.payment_url) {
        window.location.href = result.payment_url;
      } else {
        alert(
          result.FailCause || ":warning: Payment failed or invalid response."
        );
      }
    } catch (error) {
      alert("Payment error: " + error);
    }
  };

  return (
    <>
      <section className="page-add">
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <div className="page-breadcrumb">
                <h2>
                  Checkout<span>.</span>
                </h2>
              </div>
            </div>
            <div className="col-lg-8">
              <img src={addImg} alt="Banner" />
            </div>
          </div>
        </div>
      </section>

      <section className="cart-total-page spad">
        <div className="container">
          <form className="checkout-form">
            <div className="row">
              <div className="col-lg-8">
                <h3>Your Information</h3>
                <div className="row">
                  {[
                    { label: "First Name", name: "fname" },
                    { label: "Last Name", name: "lname" },
                    { label: "Phone", name: "mobile_no" },
                    { label: "Email", name: "email" },
                    { label: "City", name: "city" },
                    { label: "State", name: "state" },
                    { label: "Country", name: "country" },
                    { label: "ZIP Code", name: "pincode" },
                    { label: "Full Address", name: "address" },
                  ].map((field, i) => (
                    <div className="col-md-6 mb-3" key={i}>
                      <input
                        type="text"
                        name={field.name}
                        placeholder={field.label}
                        value={formData[field.name]}
                        onChange={handleChange}
                        className="form-control"
                        readOnly={field.readOnly}
                      />
                      {errors[field.name] && (
                        <small className="text-danger">
                          {errors[field.name]}
                        </small>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-lg-4">
                <div className="p-3 border border-dark rounded mb-4">
                  <h5 className="fw-bold mb-3">Order Summary</h5>
                  <div
                    style={{
                      maxHeight: "110px",
                      overflowY: "scroll",
                      paddingRight: "5px",
                    }}
                  >
                    {cartItems.map((item, i) => (
                      <div key={i} className="mb-2 border-bottom pb-2">
                        <div className="d-flex justify-content-between">
                          <span className="text-muted">Product</span>
                          &nbsp;&nbsp;
                          <span className="text-dark font-weight-bold">
                            {item.product_name}
                          </span>
                        </div>
                        <div className="d-flex justify-content-between">
                          <span className="text-muted">Qty</span>
                          <span>{item.quantity}</span>
                        </div>
                        <div className="d-flex justify-content-between">
                          <span className="text-muted">Subtotal</span>
                          <span>
                            ₹
                            {(() => {
                              let price = 0;
                              try {
                                const parsed = JSON.parse(item.price);
                                price = parsed[0]?.finalAmount ?? 0;
                              } catch {
                                price = 0;
                              }
                              return (item.quantity * price).toFixed(2);
                            })()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="d-flex justify-content-between mt-3">
                    <strong>Subtotal</strong>
                    <strong>₹{totalPrice.toFixed(2)}</strong>
                  </div>
                  <div className="d-flex justify-content-between">
                    <strong>Miscellaneous Tax ({gstRate}%)</strong>
                    <strong>₹{gstAmount.toFixed(2)}</strong>
                  </div>
                  <div className="d-flex justify-content-between mt-2 border-top pt-2">
                    <strong>Total</strong>
                    <strong>₹{grandTotal}</strong>
                  </div>
                </div>

                <div className="p-3 border border-dark rounded">
                  <h5 className="fw-bold mb-3">Payment</h5>
                  <div className="form-check mb-2">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="payment"
                      value="upi"
                      checked={selected === "upi"}
                      onChange={() => setSelected("upi")}
                    />
                    <label className="form-check-label">UPI</label>
                    <input
                      type="text"
                      placeholder="Enter your UPI ID"
                      className="form-control mt-2"
                      name="upi_id"
                      value={formData.upi_id}
                      onChange={handleChange}
                    />
                    {errors.upi_id && (
                      <small className="text-danger">{errors.upi_id}</small>
                    )}
                  </div>
                  <div className="form-check mb-2 text-muted">
                    <input className="form-check-input" type="radio" disabled />
                    <label className="form-check-label">
                      Netbanking (Currently Unavailable)
                    </label>
                  </div>
                  <div className="form-check mb-2 text-muted">
                    <input className="form-check-input" type="radio" disabled />
                    <label className="form-check-label">
                      Card (Currently Unavailable)
                    </label>
                  </div>
                  <button
                    type="submit"
                    className="btn btn-dark w-100 mt-3"
                    onClick={handleSubmit}
                  >
                    PLACE ORDER
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </section>
    </>
  );
};
export default Checkout;
