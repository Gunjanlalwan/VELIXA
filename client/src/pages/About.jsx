import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";

import aboutImage from "../assets/img/about-image.jpg";

import visionIcon from "../assets/img/eye.png";
import missionIcon from "../assets/img/startup.png";

import electronics from "../assets/img/category/electronics.jpg";
import furniture from "../assets/img/category/furniture.jpg";
import fashion from "../assets/img/category/fashion.jpg";
import decor from "../assets/img/category/decor.jpg";
import clothes from "../assets/img/category/clothes.jpg";
import shoes from "../assets/img/category/shoes.jpg";

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const categories = [
    {
      title: "Electronics",
      content:
        "Upgrade your lifestyle with cutting-edge technology — from smartphones, laptops, and wearable devices to home automation gadgets. Each product is chosen for its performance, durability, and ability to enhance everyday living.",
      img: electronics,
    },
    {
      title: "Furniture",
      content:
        "Transform your home with premium furniture that blends modern aesthetics and functionality. Whether it's a sleek sofa, ergonomic chairs, or statement dining tables, our furniture is crafted to add both style and comfort to your space.",
      img: furniture,
    },
    {
      title: "Shopping & Fashion",
      content:
        "Stay ahead of trends with our curated fashion collections. From casual wear to premium ensembles, our styles are tailored to fit every mood and occasion, ensuring you look and feel your best.",
      img: fashion,
    },
    {
      title: "Home Decor",
      content:
        "Personalize your space with unique home decor pieces. Our collection includes timeless art, chic lighting, and decorative accents that bring warmth, charm, and a personal touch to your home.",
      img: decor,
    },
    {
      title: "Clothes & Accessories",
      content:
        "Discover versatile clothing options and stylish accessories designed for everyday elegance. From formal outfits to cozy casuals, our apparel celebrates individuality and confidence.",
      img: clothes,
    },
    {
      title: "Shoes",
      content:
        "Step into style with our wide range of footwear — from sporty sneakers to elegant heels. Designed for comfort, durability, and fashion-forward looks, we have something for every step of your journey.",
      img: shoes,
    },
  ];

  return (
    <section style={{ backgroundColor: "#f8f9fa", padding: "60px 0" }}>
      <div className="container">
        {/* About Section */}
        <div className="row align-items-center mb-5">
          <div className="col-md-6 mb-4 mb-md-0" data-aos="zoom-in">
            <img
              src={aboutImage}
              alt="Our Story"
              className="img-fluid rounded shadow"
              style={{ objectFit: "cover" }}
            />
          </div>
          <div className="col-md-6" data-aos="fade-left">
            <h2
              className="mb-4"
              style={{ fontWeight: "700", color: "#212529" }}
            >
              Discover <span style={{ color: "#000" }}>Velixa</span>
            </h2>

            {[
              "Welcome to Velixa — your one-stop online destination for everything that makes a house a home. Whether you're looking to upgrade your living space with elegant furniture, elevate your style with the latest fashion, or embrace innovation through top-tier electronics, Velixa brings it all together under one roof.",
              "Our platform was created with the vision to simplify shopping for modern Indian households. We understand that your lifestyle is multi-faceted — which is why our carefully curated collections span everything from home décor, shoes, and apparel to smart gadgets and luxury furnishings.",
              "At Velixa, we’re driven by a deep commitment to quality, aesthetics, and affordability. Every product you see is chosen not just for how it looks — but how it lives with you. It’s about offering function, style, and value in every purchase.",
              "We are proud to serve thousands of customers who trust us to deliver not only exceptional products but also a seamless shopping experience. Join us as we redefine what it means to shop online — stylishly, smartly, and confidently.",
            ].map((text, i) => (
              <p
                key={i}
                className="text-muted"
                style={{ fontSize: "1.05rem", lineHeight: "1.8" }}
              >
                {text}
              </p>
            ))}
            <Link
              to="/shop"
              className="btn mt-3 px-4 py-2"
              style={{
                background: "#212529",
                color: "#fff",
                borderRadius: "25px",
                fontWeight: 600,
                transition: "0.3s ease",
              }}
              onMouseEnter={(e) => (e.target.style.background = "#000")}
              onMouseLeave={(e) => (e.target.style.background = "#212529")}
            >
              Explore Products
            </Link>
          </div>
        </div>

        <div className="mt-5">
          <h2
            className="text-center mb-5"
            style={{ fontWeight: "700", color: "#212529" }}
          >
            Our Product Categories
          </h2>
          {categories.map((cat, index) => (
            <div className="row align-items-center mb-5" key={index}>
              <div
                className={`col-md-6 mb-4 mb-md-0 ${
                  index % 2 !== 0 ? "order-md-2" : ""
                }`}
                data-aos="zoom-in"
              >
                <img
                  src={cat.img}
                  alt={cat.title}
                  className="img-fluid rounded shadow"
                  style={{ objectFit: "cover", width: "100%", height: "300px" }}
                />
              </div>
              <div
                className={`col-md-6 ${index % 2 !== 0 ? "order-md-1" : ""}`}
                data-aos="fade-left"
              >
                <h4 style={{ fontWeight: "600", color: "#000" }}>
                  {cat.title}
                </h4>
                <p
                  className="text-muted"
                  style={{ fontSize: "1.05rem", lineHeight: "1.8" }}
                >
                  {cat.content}
                </p>
              </div>
            </div>
          ))}
        </div>
        {/* Vision & Mission Section */}
        <div className="row">
          {[
            {
              title: "Our Vision",
              icon: visionIcon,
              delay: 100,
              paragraphs: [
                "To become India’s most trusted lifestyle eCommerce brand — offering an inspiring blend of comfort, functionality, and modern aesthetics across categories.",
                "Velixa envisions a future where quality living is accessible to all, with products that elevate both everyday moments and extraordinary ones.",
              ],
            },
            {
              title: "Our Mission",
              icon: missionIcon,
              delay: 200,
              paragraphs: [
                "To provide a seamless and enriching shopping experience across home essentials, electronics, fashion, and lifestyle — all curated with care and delivered with excellence.",
                "We aim to blend design, technology, and affordability in every product, helping customers create spaces and styles they love.",
              ],
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="col-md-6 mb-4"
              data-aos="fade-up"
              data-aos-delay={item.delay}
            >
              <div
                className="bg-white rounded shadow-sm p-4 h-100 text-center"
                style={{ border: "1px solid #eee" }}
              >
                <div className="mb-3">
                  <img
                    src={item.icon}
                    alt={`${item.title} Icon`}
                    style={{ width: "50px", height: "50px" }}
                  />
                </div>
                <h4 className="mb-3 font-weight-bold text-dark">
                  {item.title}
                </h4>
                {item.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className="text-muted"
                    style={{ fontSize: "1rem", lineHeight: "1.7" }}
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
