import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { IMG_URL } from "../config";
import { toast } from "react-toastify";
import { useCart } from "../context/CartContext";
import { FaShoppingCart } from "react-icons/fa";

const ProductCard = ({ image, title, prices, status, product }) => {
  const { addToCart } = useCart();

  const parsedPrices = useMemo(() => {
    try {
      return typeof prices === "string" ? JSON.parse(prices) : prices || [];
    } catch (e) {
      console.error("Invalid price JSON:", e);
      return [];
    }
  }, [prices]);

  const [selectedSize, setSelectedSize] = useState("");
  const [displayPrice, setDisplayPrice] = useState("");

  useEffect(() => {
    if (parsedPrices.length > 0) {
      setSelectedSize(parsedPrices[0].attribute);
      setDisplayPrice(parsedPrices[0].price);
    }
  }, [parsedPrices]);

  const handleSizeChange = (size) => {
    setSelectedSize(size);
    const matched = parsedPrices.find((p) => p.attribute === size);
    setDisplayPrice(matched?.price || "");
  };

  const handleAddToCart = async () => {
    if (!selectedSize) {
      toast.warn("Please select a size before adding to cart");
      return;
    }

    const result = await addToCart(product, 1, selectedSize);

    if (result.status === "added") {
      toast.success("Product added to cart!");
    } else {
      toast.error("Failed to add product to cart");
    }
  };

  return (
    <div className="single-product-item">
      {/* Product Image */}
      <figure
        className="product-figure position-relative"
        style={{
          height: "300px",
          overflow: "hidden",
          borderRadius: "8px",
        }}
      >
        <img
          src={`${IMG_URL}/uploads/${image}`}
          alt={title}
          className="w-100 h-100"
          style={{ objectFit: "cover" }}
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/300x400?text=No+Image";
          }}
        />
        {status && (
          <div className={`p-status ${status.toLowerCase()}`}>{status}</div>
        )}
        <div className="hover-icon">
          <Link
            to={`/product/${product.product_id}`}
            title="Quick View"
            className="eye-icon"
          >
            <i className="fa-regular fa-eye"></i>
          </Link>
        </div>
      </figure>

      {/* Product Text */}
      <div className="product-text mt-3">
        <Link to={`/product/${product.product_id}`}>
          <h6
            className="mb-2"
            style={{
              fontSize: "16px",
              fontWeight: "500",
              color: "#1c1c1c",
              wordBreak: "break-word",
            }}
          >
            {title}
          </h6>
        </Link>

        {/* Size Selector */}
        {parsedPrices.length > 1 && (
          <div className="size-selector mb-2 d-flex flex-wrap">
            {parsedPrices.map((p) => (
              <button
                key={p.attribute}
                type="button"
                onClick={() => handleSizeChange(p.attribute)}
                className={`btn btn-sm m-1 ${
                  selectedSize === p.attribute
                    ? "btn-dark"
                    : "btn-outline-dark"
                }`}
              >
                {p.attribute || "Default"}
              </button>
            ))}
          </div>
        )}

        {/* Price + Cart */}
        <div className="d-flex justify-content-between align-items-center">
          <p className="m-0" style={{ fontWeight: "600", fontSize: "16px" }}>
            ₹{displayPrice || "N/A"}
          </p>
          <button
            type="button"
            className="btn btn-dark btn-sm"
            title="Add to Cart"
            onClick={handleAddToCart}
          >
            <FaShoppingCart />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
