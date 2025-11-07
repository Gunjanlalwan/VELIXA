import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import addImg from "../assets/img/banner.png";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useProducts } from "../context/ProductContext";

import { IMG_URL, BASE_URL } from "../config";
import { useCart } from "../context/CartContext";
import axios from "axios";
import { FaHome } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

const ShopDetails = () => {
  const { product_name } = useParams();
  const navigate = useNavigate();
  const { products } = useProducts();
  const { addToCart, cartItems } = useCart();

  const [addedToCart, setAddedToCart] = useState(false);
  const [selectedSize, setSelectedSize] = useState("");
  const [displayPrice, setDisplayPrice] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [warningShown, setWarningShown] = useState(false);
  const [fetchedProduct, setFetchedProduct] = useState(null);

  const scrollRef = useRef(null);
  const intervalRef = useRef(null);

  const safeProducts = useMemo(
    () => (Array.isArray(products) ? products : []),
    [products]
  );
  const contextProduct = safeProducts.find(
    (p) => String(p?.product_id) === String(product_name)
  );
  const product = contextProduct || fetchedProduct;

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  useEffect(() => {
    setAddedToCart(false);
  }, [quantity, selectedSize]);

  useEffect(() => {
    if (!contextProduct && product_name) {
      const fetchProductById = async () => {
        try {
          const res = await axios.post(
            `${BASE_URL}/findbyId?product_name=${encodeURIComponent(
              product_name
            )}`
          );

          if (res.data?.data) {
            console.log("res", res.data.data);
            setFetchedProduct(res.data.data);
          } else {
            console.warn("Product not found");
          }
        } catch (err) {
          console.error("Failed to fetch product by name:", err);
        }
      };
      fetchProductById();
    }
  }, [product_name, contextProduct]);

  const parsedFinalRates = useMemo(() => {
    try {
      if (!product?.final_rate) return [];
      const raw = JSON.parse(product.final_rate);
      return raw.map((r) => ({
        attribute: r.attribute || "",
        finalRate: r.finalRate ?? r.finalAmount ?? null,
      }));
    } catch {
      return [];
    }
  }, [product]);

  const relatedProducts = useMemo(() => {
    if (!product || !product.category_id) return [];
    return safeProducts
      .filter(
        (p) =>
          p.product_id !== product.product_id &&
          p.category_id === product.category_id
      )
      .slice(0, 8);
  }, [product, safeProducts]);

  useEffect(() => {
    if (parsedFinalRates.length > 0) {
      setSelectedSize(parsedFinalRates[0].attribute);
      setDisplayPrice(parsedFinalRates[0].finalRate);
    }
  }, [parsedFinalRates]);

  const handleSizeChange = (size) => {
    setSelectedSize(size);
    const match = parsedFinalRates.find((r) => r.attribute === size);
    setDisplayPrice(match?.finalRate || "");
  };

  const getCartQuantity = () => {
    if (!product || !cartItems) return 0;
    const hasSize = parsedFinalRates.length > 1;
    const item = cartItems.find((i) => {
      if (hasSize) {
        return i.product_id === product.product_id && i.size === selectedSize;
      } else {
        return i.product_id === product.product_id;
      }
    });
    return item ? item.quantity : 0;
  };

  const handleAddToCart = async () => {
    const existingQty = getCartQuantity();
    if (existingQty + quantity > 5) {
      toast.warn(
        `You can only order a maximum of 5 units of "${product.product_name}".`,
        {
          position: "bottom-right",
          autoClose: 1500,
        }
      );
      return;
    }
    // const result = await addToCart(product, quantity, selectedSize);

    const priceObj =
      parsedFinalRates.find((p) => p.attribute === selectedSize) ||
      parsedFinalRates[0];

    const updatedProduct = {
      ...product,
      selectedSize: selectedSize,
      quantity: quantity,
      final_rate: JSON.stringify([
        {
          attribute: priceObj?.attribute || "",
          finalAmount: priceObj?.finalRate ?? 0,
        },
      ]),
    };

    const result = await addToCart(updatedProduct, quantity, selectedSize);

    if (result.status === "added") {
      setAddedToCart(true);
    }
  };

  const increaseQuantity = () => {
    if (!product) return;
    const existingQty = getCartQuantity();
    const newTotal = existingQty + quantity;
    if (newTotal >= 5) {
      if (!warningShown) {
        toast.warn(
          `You can only order a maximum of 5 units of "${product.product_name}".`,
          {
            position: "bottom-right",
            autoClose: 1500,
          }
        );
        setWarningShown(true);
      }
      return;
    }
    setQuantity((prev) => prev + 1);
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity((prev) => {
        const newQty = prev - 1;
        if (warningShown && getCartQuantity() + newQty < 5) {
          setWarningShown(false);
        }
        return newQty;
      });
    }
  };

  useEffect(() => {
    const scroll = () => {
      if (scrollRef.current) {
        scrollRef.current.scrollLeft += 1;
        if (
          scrollRef.current.scrollLeft + scrollRef.current.clientWidth >=
          scrollRef.current.scrollWidth
        ) {
          scrollRef.current.scrollLeft = 0;
        }
      }
    };
    intervalRef.current = setInterval(scroll, 20);
    return () => clearInterval(intervalRef.current);
  }, []);

  if (!product) {
    return (
      <div className="container text-center py-5">
        <h3>Loading product...</h3>
        <Link to="/" className="btn btn-dark mt-3">
          Go Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <>
      <section className="page-add">
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <div className="page-breadcrumb">
                <h3>
                  {product.product_name} <span>.</span>
                </h3>
                <Link to="/">
                  <FaHome style={{ marginRight: "5px", marginBottom: "2px" }} />
                  Home &nbsp;
                </Link>
                &nbsp;
                <Link to="/shop">Shop &nbsp;</Link>&nbsp;
                <Link className="active" href="#">
                  {product.product_name}
                </Link>
              </div>
            </div>
            <div className="col-lg-8">
              <img src={addImg} alt="Add Banner" />
            </div>
          </div>
        </div>
      </section>

      <section className="product-page pb-4">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="product-slider">
                <div className="product-img">
                  <figure>
                    <img
                      src={`${IMG_URL}/uploads/${product.image}`}
                      alt={product.product_name}
                    />
                    {product.status && (
                      <div className="p-status">{product.status}</div>
                    )}
                  </figure>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="product-content">
                <h2>{product.product_name}</h2>
                <div className="pc-meta">
                  {(() => {
                    try {
                      const priceParsed = JSON.parse(product.price || "[]");
                      const finalParsed = JSON.parse(
                        product.final_rate || "[]"
                      );

                      const originalObj =
                        priceParsed.find((p) => p.attribute === selectedSize) ||
                        priceParsed[0];
                      const finalObj =
                        finalParsed.find((p) => p.attribute === selectedSize) ||
                        finalParsed[0];

                      const original = originalObj?.price ?? null;
                      const final =
                        finalObj?.finalRate ?? finalObj?.finalAmount ?? null;

                      if (original && final) {
                        const discountPercentage = Math.round(
                          ((original - final) / original) * 100
                        );
                        return (
                          <div>
                            <h5>
                              ₹{final}
                              <del className="ml-2 text-muted">₹{original}</del>
                              <span className="ml-2 badge badge-success">
                                {discountPercentage}% OFF
                              </span>
                            </h5>
                          </div>
                        );
                      } else if (final) {
                        return <h5>₹{final}</h5>;
                      } else if (original) {
                        return <h5>₹{original}</h5>;
                      } else {
                        return <h5>N/A</h5>;
                      }
                    } catch {
                      return <h5>N/A</h5>;
                    }
                  })()}

                  <div className="rating">
                    {Array(5)
                      .fill()
                      .map((_, i) => (
                        <i className="fa fa-star" key={i}></i>
                      ))}
                  </div>
                </div>

                {parsedFinalRates.length > 1 && (
                  <div className="size-selector my-3">
                    {parsedFinalRates.map((r) => (
                      <button
                        key={r.attribute}
                        onClick={() => handleSizeChange(r.attribute)}
                        className={`btn btn-sm mx-1 ${
                          selectedSize === r.attribute
                            ? "btn-dark"
                            : "btn-outline-dark"
                        }`}
                      >
                        {r.attribute || "Default"}
                      </button>
                    ))}
                  </div>
                )}

                <p>{product.description || "Product description goes here."}</p>
                <div className="d-flex align-items-center mb-3">
                  <div className="input-group" style={{ width: "120px" }}>
                    <div className="input-group-prepend">
                      <button
                        className="btn btn-outline-secondary"
                        type="button"
                        onClick={decreaseQuantity}
                      >
                        −
                      </button>
                    </div>
                    <input
                      type="text"
                      className="form-control text-center"
                      value={quantity}
                      readOnly
                    />
                    <div className="input-group-append">
                      <button
                        className="btn btn-outline-secondary"
                        type="button"
                        onClick={increaseQuantity}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    className="btn btn-outline-dark ml-3"
                    onClick={() => {
                      if (addedToCart) {
                        navigate("/ShoppingCart");
                      } else {
                        handleAddToCart();
                      }
                    }}
                  >
                    {addedToCart ? "Go to Cart" : "Add to cart"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <section className="related-product spad categories-page">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center">
              <div className="section-title">
                <h2>Related Products</h2>
              </div>
            </div>
          </div>

          <div className="row">
            {relatedProducts.map((item, index) => {
              let parsedPrices = [];
              try {
                parsedPrices = JSON.parse(item.final_rate);
              } catch {
                parsedPrices = [];
              }

              const handleRelatedAddToCart = () => {
                const size = parsedPrices[0]?.attribute || "";
                addToCart(item, 1, size);
              };

              return (
                <div
                  className="col-lg-3 col-md-4 col-sm-6 mb-4"
                  key={index}
                  data-aos="zoom-in"
                  data-aos-delay={index * 100}
                >
                  <div className="single-product-item position-relative">
                    <figure className="position-relative product-figure">
                      <Link to={`/product/${item.product_id}`}>
                        <img
                          src={`${IMG_URL}/uploads/${item.image}`}
                          alt={item.product_name}
                          className="img-fluid product-image"
                          style={{ height: "300px", objectFit: "cover" }}
                        />
                      </Link>
                      <div className="hover-icons d-flex justify-content-center align-items-center mr-2">
                        <Link
                          to={`/productdetails/${item.product_name}`}
                          className="icon-btn mr-2"
                        >
                          <i className="fa fa-eye"></i>
                        </Link>

                        <button
                          className="icon-btn"
                          onClick={handleRelatedAddToCart}
                        >
                          <i className="fa fa-shopping-cart"></i>
                        </button>
                      </div>
                    </figure>
                    <div className="product-text text-center mt-2">
                      <h6 style={{ fontWeight: 500, fontSize: 16 }}>
                        {item.product_name}
                      </h6>
                      {(() => {
                        try {
                          const priceParsed = JSON.parse(item.price || "[]");
                          const finalParsed = JSON.parse(
                            item.final_rate || "[]"
                          );
                          const original = priceParsed?.[0]?.price;
                          const discount = finalParsed?.[0]?.finalRate;
                          if (discount && discount < original) {
                            const discountPercentage = Math.round(
                              ((original - discount) / original) * 100
                            );
                            return (
                              <div>
                                <span style={{ fontWeight: 600, fontSize: 18 }}>
                                  ₹{discount}
                                </span>
                                <del className="ml-2 text-muted">
                                  ₹{original}
                                </del>
                                <span className="ml-2 badge badge-success">
                                  {discountPercentage}% OFF
                                </span>
                              </div>
                            );
                          } else if (original) {
                            return (
                              <span style={{ fontWeight: 600, fontSize: 18 }}>
                                ₹{original}
                              </span>
                            );
                          } else {
                            return <p style={{ fontSize: "16px" }}>N/A</p>;
                          }
                        } catch {
                          return <p style={{ fontSize: "16px" }}>N/A</p>;
                        }
                      })()}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section> */}
    </>
  );
};

export default ShopDetails;
