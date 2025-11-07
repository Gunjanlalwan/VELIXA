import React, { useState, useEffect } from "react";
import AddImg from "../assets/img/banner.png";
import { IMG_URL } from "../config";
import { toast } from "react-toastify";
import { useCart } from "../context/CartContext";
import { Link, useLocation } from "react-router-dom";
import {
  fetchAllProducts,
  fetchProductsByCategoryAndSubcategory,
  getCategories,
  fetchSubcategoriesByCategoryId,
} from "../api/productAPI";

import AOS from "aos";
import "aos/dist/aos.css";

const Shop = () => {
  const location = useLocation();

  const [showCategory, setShowCategory] = useState(false);
  const [openMenu, setOpenMenu] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSubcategory, setSelectedSubcategory] = useState("");
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedSizes, setSelectedSizes] = useState({});
  const [categoriesData, setCategoriesData] = useState([]);
  const [subcategoriesMap, setSubcategoriesMap] = useState({});
  const itemsPerPage = 12;
  const { addToCart, cartItems } = useCart();

  const toggleCategory = () => {
    setShowCategory(!showCategory);
    setOpenMenu("");
  };

  const toggleSubmenu = async (category) => {
    const key = category.category_name;

    if (!subcategoriesMap[key]) {
      const response = await fetchSubcategoriesByCategoryId(
        category.category_id
      );
      const subcategories =
        Array.isArray(response) && response[0]?.subcategories
          ? response[0].subcategories
          : [];
      setSubcategoriesMap((prev) => ({ ...prev, [key]: subcategories }));
    }

    setOpenMenu(openMenu === key ? "" : key);
  };

  const handleCategorySelect = (category, subcategory) => {
    setSelectedCategory(category);
    setSelectedSubcategory(subcategory);
    setShowCategory(false);
    setOpenMenu("");
    setCurrentPage(1);
  };

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const nextPage = () => {
    setCurrentPage((prev) => {
      const newPage = Math.min(prev + 1, totalPages);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return newPage;
    });
  };

  const prevPage = () => {
    setCurrentPage((prev) => {
      const newPage = Math.max(prev - 1, 1);

      window.scrollTo({ top: 0, behavior: "smooth" });
      return newPage;
    });
  };

  useEffect(() => {
    AOS.init({ duration: 1000, easing: "ease-in-out", once: false });
    const fetchCategories = async () => {
      const catData = await getCategories();
      setCategoriesData(catData);
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryFromURL = params.get("category");
    if (categoryFromURL) {
      setSelectedCategory(categoryFromURL);
      setSelectedSubcategory("");
    }
  }, [location.search]);

  useEffect(() => {
    const fetchProducts = async () => {
      let data = [];
      if (selectedCategory) {
        data = await fetchProductsByCategoryAndSubcategory(
          selectedCategory,
          selectedSubcategory
        );
      } else {
        data = await fetchAllProducts();
      }
      console.log("Fetched products:", data);
      setProducts(Array.isArray(data) ? data : []);
    };
    fetchProducts();
  }, [selectedCategory, selectedSubcategory]);

  useEffect(() => {
    const defaultSizes = {};
    products.forEach((product) => {
      try {
        const parsed = JSON.parse(product.final_rate || "[]");
        if (
          Array.isArray(parsed) &&
          parsed.length > 0 &&
          parsed[0].attribute !== undefined
        ) {
          defaultSizes[product.product_id] = parsed[0].attribute;
        }
      } catch (err) {
        
      }
    });
    setSelectedSizes(defaultSizes);
  }, [products]);

  const totalPages = Math.ceil(products.length / itemsPerPage) || 1;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProducts = products.slice(indexOfFirstItem, indexOfLastItem);

  const handleSizeChange = (productId, size) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  };

  const handleAddToCart = async (product) => {
    const selectedAttribute = selectedSizes[product.product_id] || "";
    let priceParsed = [];

    try {
      const parsed = JSON.parse(product.final_rate || "[]");
      priceParsed = Array.isArray(parsed) ? parsed : [];
    } catch {
      priceParsed = [];
    }

    const priceObj =
      priceParsed.find((p) => p.attribute === selectedAttribute) ||
      priceParsed[0];

    const normalizedPrice = {
      attribute: priceObj?.attribute || "",
      finalAmount: priceObj?.finalRate ?? priceObj?.finalAmount ?? 0, 
    };

    const updatedProduct = {
      ...product,
      quantity: 1,
      selectedSize: normalizedPrice.attribute,
      final_rate: JSON.stringify([normalizedPrice]),
    };

    const existingQty =
      cartItems.find(
        (item) =>
          item.product_id === product.product_id &&
          item.selectedSize === normalizedPrice.attribute
      )?.quantity || 0;

    if (existingQty >= 5) {
      toast.warn(
        `You can only order a maximum of 5 units of "${product.product_name}".`,
        {
          autoClose: 1500,
          position: "bottom-right",
        }
      );
      return;
    }

    await addToCart(updatedProduct, 1, normalizedPrice.attribute);
  };

  return (
    <>
      <section className="page-add">
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <div className="page-breadcrumb">
                <h2>
                  Shop<span>.</span>
                </h2>
              </div>
            </div>
            <div className="col-lg-8">
              <img src={AddImg} alt="" />
            </div>
          </div>
        </div>
      </section>

      <section className="categories-page spad">
        <div className="container">
          <div className="categories-controls">
            <div className="row">
              <div className="col-lg-12">
                <div className="categories-filter">
                  <div className="dropdown11">
                    <button
                      className="btn btn-light dropdown-toggle"
                      type="button"
                      onClick={toggleCategory}
                      aria-haspopup="true"
                      aria-expanded={showCategory ? "true" : "false"}
                      style={{ boxShadow: "none" }}
                    >
                      &#9776; Category
                    </button>

                    <ul
                      className={`dropdown-menu ${showCategory ? "show" : ""}`}
                    >
                      {Object.values(
                        categoriesData
                          .filter((cat) => cat && cat.category_name)
                          .reduce((acc, curr) => {
                            const trimmedName = curr.category_name.trim(); 
                            if (!acc[trimmedName]) {
                              acc[trimmedName] = {
                                ...curr,
                                category_name: trimmedName,
                              }; 
                            }
                            return acc;
                          }, {})
                      ).map((cat, i) => (
                        <li className="dropdown-submenu" key={i}>
                          <button
                            type="button"
                            onClick={() => toggleSubmenu(cat)}
                            className="category-submenu-btn"
                          >
                            {cat.category_name} <span>&#9654;</span>
                          </button>
                          <ul
                            className={`dropdown-menu ${
                              openMenu === cat.category_name ? "show" : ""
                            }`}
                          >
                            {Array.isArray(
                              subcategoriesMap[cat.category_name]
                            ) &&
                              subcategoriesMap[cat.category_name].map(
                                (sub, idx) => (
                                  <li key={idx}>
                                    <button
                                      type="button"
                                      className="dropdown-item"
                                      onClick={() =>
                                        handleCategorySelect(
                                          cat.category_name,
                                          sub.subcategory_name
                                        )
                                      }
                                    >
                                      {sub.subcategory_name}
                                    </button>
                                  </li>
                                )
                              )}
                          </ul>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            {currentProducts.length === 0 ? (
              <div className="col-lg-12 text-center">
                <p className="mt-4">
                  No products found for{" "}
                  <strong>
                    {selectedCategory}
                    {selectedSubcategory ? ` > ${selectedSubcategory}` : ""}
                  </strong>
                  .
                </p>
              </div>
            ) : (
              currentProducts.map((product, index) => {
                let parsedPrices = [];
                try {
                  parsedPrices = JSON.parse(product.final_rate) || [];
                } catch {
                  parsedPrices = [];
                }

                const selectedSize = selectedSizes[product.product_id] || "";

                return (
                  <div
                    className="col-lg-3 col-md-6 mb-4"
                    key={index}
                    data-aos="zoom-in"
                    data-aos-delay={index * 100}
                  >
                    <div className="single-product-item position-relative">
                      <figure className="position-relative product-figure">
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
                        <div className="hover-icons d-flex justify-content-center align-items-center mr-2">
                          <Link
                            to={`/productdetails/${product.product_name}`}
                            className="icon-btn mr-2"
                          >
                            <i className="fa fa-eye"></i>
                          </Link>

                          <button
                            className="icon-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleAddToCart(product);
                            }}
                          >
                            <i className="fa fa-shopping-cart"></i>
                          </button>
                        </div>
                      </figure>
                      <div
                        className="product-text text-center"
                        style={{ marginTop: "12px" }}
                      >
                        <h6
                          style={{
                            fontWeight: "500",
                            fontSize: "16px",
                            lineHeight: "22px",
                          }}
                        >
                          {product.product_name}
                        </h6>

                        {parsedPrices.length > 1 && (
                          <div className="size-selector my-2">
                            {parsedPrices.map((p, i) => (
                              <button
                                key={i}
                                onClick={() =>
                                  handleSizeChange(
                                    product.product_id,
                                    p.attribute
                                  )
                                }
                                className={`btn btn-sm mx-1 ${
                                  selectedSize === p.attribute
                                    ? "btn-dark"
                                    : "btn-outline-dark"
                                }`}
                              >
                                {p.attribute}
                              </button>
                            ))}
                          </div>
                        )}

                        {(() => {
                          try {
                            const priceParsed = JSON.parse(
                              product.price || "[]"
                            );
                            const finalParsed = JSON.parse(
                              product.final_rate || "[]"
                            );

                            const selectedAttribute =
                              selectedSizes[product.product_id] || "";

                            const originalObj =
                              priceParsed.find(
                                (p) => p.attribute === selectedAttribute
                              ) || priceParsed[0];
                            const finalObj =
                              finalParsed.find(
                                (p) => p.attribute === selectedAttribute
                              ) || finalParsed[0];

                            const original = originalObj?.price ?? null;
                            const final =
                              finalObj?.finalRate ??
                              finalObj?.finalAmount ?? // fallback for non-size products
                              null;

                            if (original && final) {
                              const discountPercentage = Math.round(
                                ((original - final) / original) * 100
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
                                    ₹{final}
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
                                  {final < original && (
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
                                  )}
                                </div>
                              );
                            } else if (final) {
                              return (
                                <span
                                  style={{
                                    fontWeight: "600",
                                    color: "#000",
                                    fontSize: "18px",
                                  }}
                                >
                                  ₹{final}
                                </span>
                              );
                            } else if (original) {
                              return (
                                <span
                                  style={{
                                    fontWeight: "600",
                                    color: "#000",
                                    fontSize: "18px",
                                  }}
                                >
                                  ₹{original}
                                </span>
                              );
                            } else {
                              return <p style={{ fontSize: "16px" }}>N/A</p>;
                            }
                          } catch (err) {
                            return <p style={{ fontSize: "16px" }}>N/A</p>;
                          }
                        })()}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {products.length > itemsPerPage && (
            <div className="row mt-4">
              <div className="col-lg-12 text-center">
                <nav>
                  <ul className="pagination justify-content-center stylish-pagination">
                    <li
                      className={`page-item nav-button ${
                        currentPage === 1 ? "disabled" : ""
                      }`}
                    >
                      <button className="page-link" onClick={prevPage}>
                        &lsaquo;
                      </button>
                    </li>

                    {/* Smart pagination goes here */}
                    {(() => {
                      const pagesToShow = [];
                      const showDots = totalPages > 5;

                      if (!showDots) {
                        for (let i = 1; i <= totalPages; i++) {
                          pagesToShow.push(i);
                        }
                      } else {
                        if (currentPage <= 3) {
                          pagesToShow.push(1, 2, 3, "...", totalPages);
                        } else if (currentPage >= totalPages - 2) {
                          pagesToShow.push(
                            1,
                            "...",
                            totalPages - 2,
                            totalPages - 1,
                            totalPages
                          );
                        } else {
                          pagesToShow.push(
                            1,
                            "...",
                            currentPage - 1,
                            currentPage,
                            currentPage + 1,
                            "...",
                            totalPages
                          );
                        }
                      }

                      return pagesToShow.map((page, idx) =>
                        page === "..." ? (
                          <li key={idx} className="page-item disabled">
                            <span className="page-link">...</span>
                          </li>
                        ) : (
                          <li
                            key={idx}
                            className={`page-item ${
                              currentPage === page ? "active" : ""
                            }`}
                          >
                            <button
                              className="page-link"
                              onClick={() => paginate(page)}
                            >
                              {page}
                            </button>
                          </li>
                        )
                      );
                    })()}

                    <li
                      className={`page-item nav-button ${
                        currentPage === totalPages ? "disabled" : ""
                      }`}
                    >
                      <button className="page-link" onClick={nextPage}>
                        &rsaquo;
                      </button>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Shop;
