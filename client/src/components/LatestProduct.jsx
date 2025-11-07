import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { BASE_URL, IMG_URL } from "../config";
import { getCategories } from "../api/productAPI";
import AOS from "aos";
import "aos/dist/aos.css";

const LatestProduct = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [categories, setCategories] = useState(["All"]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/getallproducts`);
        const products = Array.isArray(res.data) ? res.data : res.data.data;

        const sorted = [...products].sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );

        setAllProducts(sorted);
        setFilteredProducts(sorted.slice(0, 8));

        // Fetch categories dynamically
        const categoryData = await getCategories();
        const dynamicCategories = Array.isArray(categoryData)
          ? categoryData.map((c) => c.category_name)
          : [];

        setCategories(["All", ...dynamicCategories]);
      } catch (err) {
        console.error("Error fetching products or categories", err);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: false,
    });
  }, []);

  const handleFilter = (categoryName) => {
    setActiveFilter(categoryName);

    if (categoryName === "All") {
      setFilteredProducts(allProducts.slice(0, 8));
    } else {
      const filtered = allProducts
        .filter(
          (p) =>
            p.category_name?.toLowerCase() === categoryName.toLowerCase()
        )
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 8);

      setFilteredProducts(filtered);
    }
  };

  return (
    <section className="latest-products spad categories-page">
      <div className="container">
        <div className="product-filter" style={{ paddingTop: "0px" }}>
  <div className="row">
    <div className="col-lg-12 text-center">
      <div className="section-title" style={{ marginBottom: "10px" }}>
        <h2>Latest Products</h2>
      </div>
      <ul
        className="product-controls d-flex flex-wrap justify-content-center"
        >
        {categories.map((cat) => (
          <li
            key={cat}
            className={`mx-2 ${activeFilter === cat ? "active" : ""}`}
            onClick={() => handleFilter(cat)}
            style={{
              cursor: "pointer",
              fontWeight: activeFilter === cat ? "bold" : "normal",
              color: activeFilter === cat ? "#000" : "#777",
              padding: "6px 12px",
            }}
          >
            {cat}
          </li>
        ))}
      </ul>
    </div>
  </div>
</div>


        <div className="row" id="product-list">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product, index) => (
              <div
                className="col-lg-3 col-md-4 col-sm-6 col-12"
                key={index}
                data-aos="zoom-in"
                data-aos-delay={index * 100}
              >
                <div className="single-product-item position-relative">
                  <figure className="position-relative product-figure">
                    <Link to={`/product/${product.product_id}`}>
                      <img
                        src={`${IMG_URL}/uploads/${product.image}`}
                        alt={product.product_name}
                        className="img-fluid product-image"
                        style={{
                          height: "300px",
                          objectFit: "cover",
                          width: "100%",
                        }}
                      />
                    </Link>
                    <div className="p-status">new</div>
                    <div className="hover-icon d-flex align-items-center justify-content-center">
                      <Link
                        to={`/productdetails/${product.product_name}`}
                        className="eye-icon"
                      >
                        <i className="fa fa-eye"></i>
                      </Link>
                    </div>
                  </figure>

                  <div className="product-text text-center mt-3">
                    <h6
                      style={{
                        fontWeight: "500",
                        fontSize: "16px",
                        lineHeight: "22px",
                        color: "#1c1c1c",
                        marginBottom: "8px",
                        whiteSpace: "normal",
                        wordBreak: "break-word",
                      }}
                    >
                      {product.product_name}
                    </h6>

                    {(() => {
                      try {
                        const priceParsed = JSON.parse(product.price || "[]");
                        const finalParsed = JSON.parse(product.final_rate || "[]");

                        const original = priceParsed?.[0]?.price;
                        const discount =
                          finalParsed?.[0]?.finalRate ??
                          finalParsed?.[0]?.finalAmount ??
                          null;

                        if (original && discount && discount < original) {
                          const discountPercentage = Math.round(
                            ((original - discount) / original) * 100
                          );

                          return (
                            <div>
                              <span
                                style={{
                                  fontWeight: "600",
                                  color: "#000",
                                  fontSize: "18px",
                                }}
                              >
                                ₹{discount}
                              </span>{" "}
                              <del
                                style={{
                                  color: "#9e9e9e",
                                  fontSize: "15px",
                                  marginLeft: "6px",
                                }}
                              >
                                ₹{original}
                              </del>{" "}
                              <span
                                style={{
                                  backgroundColor: "#e8f5e9",
                                  color: "#388e3c",
                                  fontSize: "12px",
                                  fontWeight: 600,
                                  padding: "2px 6px",
                                  borderRadius: "4px",
                                  marginLeft: "8px",
                                }}
                              >
                                {discountPercentage}% OFF
                              </span>
                            </div>
                          );
                        } else if (discount) {
                          return (
                            <span
                              style={{
                                fontWeight: "600",
                                color: "#000",
                                fontSize: "18px",
                              }}
                            >
                              ₹{discount}
                            </span>
                          );
                        } else {
                          return <p style={{ fontSize: "16px" }}>N/A</p>;
                        }
                      } catch (e) {
                        return <p style={{ fontSize: "16px" }}>N/A</p>;
                      }
                    })()}

                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-lg-12 text-center">
              <p>No products found for "{activeFilter}".</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default LatestProduct;

