
import React from "react";
import { Link } from "react-router-dom";
import addImg from "../assets/img/banner.png";
import { IMG_URL } from "../config";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";
import { FaHome } from "react-icons/fa";

const ShoppingCart = () => {
  const { cartItems, handleDelete, increaseQuantity, decreaseQuantity } =
    useCart();
  const token = localStorage.getItem("token");

  const getFinalAmount = (price, size) => {
    try {
      if (!price.includes("[") && !price.includes("{")) {
        return Number(price);
      }

      const priceArray = typeof price === "string" ? JSON.parse(price) : [];

      const matched = size
        ? priceArray.find((p) => p.attribute === size)
        : priceArray.find(
            (p) => !p.attribute || p.attribute === " "
          ) || priceArray[0];


      return Number(matched?.finalAmount || 0);
    } catch (error) {
      console.error("Error parsing price:", error);
      return 0;
    }
  };

  return (
    <>
      <section className="page-add cart-page-add">
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <div className="page-breadcrumb">
                <h2>
                  Cart<span>.</span>
                </h2>
                <Link to="/">
                  <FaHome style={{ marginRight: "5px", marginBottom: "2px" }} />
                  Home &nbsp;
                </Link>
                &nbsp;
                <Link className="active" to="/cart">
                  Cart
                </Link>
              </div>
            </div>
            <div className="col-lg-8">
              <img src={addImg} alt="Banner" />
            </div>
          </div>
        </div>
      </section>

      <div className="cart-page">
        <div className="container">
          <div className="cart-table">
            <table>
              <thead>
                <tr>
                  <th className="product-h">Product</th>
                  <th>Price</th>
                  <th className="quan">Quantity</th>
                  <th>Total</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {cartItems.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center">
                      Your cart is empty
                    </td>
                  </tr>
                ) : (
                  cartItems.map((item, index) => {
                    // const finalAmount = getFinalAmount(item.price, item.size);
                    // const finalAmount = Number(item.final_rate || 0);
                    const finalAmount =
                      Number(item.final_rate) ||
                      getFinalAmount(item.price, item.size);

                    return (
                      <tr key={index}>
                        <td className="product-col">
                          <img
                            src={`${IMG_URL}/uploads/${item.image}`}
                            alt={item.product_name}
                            style={{
                              width: "70px",
                              height: "70px",
                              objectFit: "cover",
                            }}
                          />
                          <div className="p-title">
                            <Link
                              to={`/productdetails/${item.product_name}`}
                              className="product-link"
                              style={{ textDecoration: "none", color: "#000" }}
                            >
                              <h5>{item.product_name}</h5>
                            </Link>
                            {/* {item.size && <p>Size: {item.size}</p>} */}
                            {item.size !== "" && <p>Size: {item.size}</p>}

                          </div>
                        </td>

                        {/* ✅ Final price shown here */}
                        <td className="price-col">₹{finalAmount}</td>

                        <td className="quantity-col">
                          <div className="quantity-wrapper">
                            <button
                              className="qty-btn"
                              onClick={() => decreaseQuantity(item)}
                            >
                              −
                            </button>
                            <input
                              type="text"
                              className="qty-box"
                              value={item.quantity}
                              readOnly
                            />
                            <button
                              className="qty-btn"
                              onClick={() => {
                                if (item.quantity >= 5) {
                                  toast.warn(
                                    `You can only order a maximum of 5 units of "${item.product_name}".`,
                                    {
                                      position: "bottom-right",
                                      autoClose: 3000,
                                    }
                                  );
                                } else {
                                  increaseQuantity(item);
                                }
                              }}
                            >
                              +
                            </button>
                          </div>
                        </td>

                        {/* ✅ Total = finalAmount * quantity */}
                        <td className="total">
                          ₹{(finalAmount * item.quantity).toFixed(2)}
                        </td>

                        <td
                          className="product-close"
                          onClick={() =>
                            handleDelete(
                              item.product_id,
                              item.cart_id,
                              item.size
                            )
                          }
                          style={{ cursor: "pointer" }}
                        >
                          x
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <div className="cart-btn">
            <div className="row">
              <div className="col-lg-11 offset-lg-1 text-left text-lg-right">
                {cartItems.length > 0 &&
                  (token ? (
                    <Link to="/checkout" className="btn btn-outline-dark">
                      Place Order
                    </Link>
                  ) : (
                    <Link to="/signin" className="btn btn-outline-dark">
                      Proceed to checkout
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ShoppingCart;
