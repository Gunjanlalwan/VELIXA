import React from "react";
import feature1 from "../assets/img/feature/feature_1.png";
import feature2 from "../assets/img/feature/feature_2.png";
import feature3 from "../assets/img/feature/feature_3.png";
import feature4 from "../assets/img/feature/feature_4.png";
import { Link } from "react-router-dom";

const featuredItems = [
  {
    id: 1,
    img: feature1,
    col: "col-lg-7 col-sm-6",
    title: "Top Electronics Collection",
    subtitle: "Mobiles, TVs, Laptops & More in One Place",
    category: "Electronics",
  },
  {
    id: 2,
    img: feature2,
    col: "col-lg-5 col-sm-6",
    title: "Home Decor",
    subtitle: "Style Your Space",
    category: "Home Decor",
  },
  {
    id: 3,
    img: feature3,
    col: "col-lg-5 col-sm-6",
    title: "Modern Sofa Sets",
    subtitle: "Premium Comfort & Design",
    category: "Furniture",
  },
  {
    id: 4,
    img: feature4,
    col: "col-lg-7 col-sm-6",
    title: "Trendy Footwear",
    subtitle: "Step Up Your Style",
    category: "Footwear",
  },
];

const FeaturedCategory = () => {
  return (
    <section className="feature_part padding_top py-5">
      <div className="container">
        <div className="row justify-content-center mb-4">
          <div className="col-lg-6">
            <div className="section-title">
              <h2>Featured Category</h2>
            </div>
          </div>
        </div>
        <div className="row align-items-center justify-content-between">
          {featuredItems.map((item, index) => (
            <div className={item.col} key={item.id}>
              <div className="single_feature_post_text mb-4 position-relative">
                <p>{item.subtitle}</p>
                <h3>{item.title}</h3>
                <Link
                  to={`/shop?category=${encodeURIComponent(item.category)}`}
                  className="feature_btn"
                >
                  EXPLORE NOW <i className="fas fa-play"></i>
                </Link>
                <img
                  src={item.img}
                  alt={`Feature ${index + 1}`}
                  className="img-fluid mt-3"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategory;
