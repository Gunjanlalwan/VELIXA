import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import g1 from "../assets/img/gallery/g2.jpg";
import g2 from "../assets/img/gallery/g-2.jpg";
import g3 from "../assets/img/gallery/g-3.jpg";
import g4 from "../assets/img/gallery/g4.jpg";
import g5 from "../assets/img/gallery/g6.jpg";
import g6 from "../assets/img/gallery/g7.jpg";
import g7 from "../assets/img/gallery/g8.jpg";
import g8 from "../assets/img/gallery/g9.jpg";

const images = [
  {
    src: g1,
    caption: "Elegant Winter Dress",
    description: "Soft knits and delicate touches for sunny days and easy elegance.",
  },
  {
    src: g2,
    caption: "Boho Chic Vibes",
    description: "Florals and heels crafted for bold, carefree celebrations.",
  },
  {
    src: g3,
    caption: "Classic Minimal",
    description: "Simple lines and bold prints for timeless casual outfits.",
  },
  {
    src: g4,
    caption: "Urban Explorer Fit",
    description: "Earthy layers and boots for modern-day city adventures.",
  },
  {
    src: g5,
    caption: "Cozy Fall Style",
    description: "Snuggle into soft fabrics and warm palettes for cooler days.",
  },
  {
    src: g6,
    caption: "Street Style",
    description: "Cool, laid-back fashion for everyday individuality.",
  },
  {
    src: g7,
    caption: "Evening Glamour",
    description: "Add sparkle to your nights with chic, standout pieces.",
  },
  {
    src: g8,
    caption: "Retro Lookbook",
    description: "Iconic footwear silhouettes reborn for modern wardrobes.",
  },
];

const Gallery = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: false });
  }, []);

  const sectionStyle = {
    padding: "80px 20px",
    background: "#fdfdfd",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "30px",
    maxWidth: "1200px",
    margin: "0 auto",
  };

  const cardStyle = {
    background: "#fff",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    transition: "transform 0.3s, box-shadow 0.3s",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  };

  const imgStyle = {
    height: "250px",
    width: "100%",
    objectFit: "cover",
    display: "block",
  };

  return (
    <section style={sectionStyle}>
      <div style={{ textAlign: "center", marginBottom: "60px" }} data-aos="fade-down">
        <h5 style={{ color: "#999", letterSpacing: "2px", marginBottom: "10px" }}>
          OUR GALLERY
        </h5>
        <h2 style={{ fontSize: "36px", fontWeight: "700", color: "#222" }}>
          Explore Our Collection
        </h2>
        <p style={{ maxWidth: "600px", margin: "0 auto", color: "#666", marginTop: "10px" }}>
          A curated look into our seasonal highlights, trends, and timeless fashion essentials.
        </p>
      </div>

      <div style={gridStyle}>
        {images.map((item, index) => (
          <div
            key={index}
            data-aos="zoom-in-up"
            style={cardStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.03)";
              e.currentTarget.style.boxShadow = "0 18px 48px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.08)";
            }}
          >
            <img src={item.src} alt={item.caption} style={imgStyle} />
            <div style={{ padding: "16px", textAlign: "center" }}>
              <h5 style={{ margin: 0, fontWeight: 600, fontSize: "18px" }}>{item.caption}</h5>
              <p
                style={{
                  fontSize: "14px",
                  color: "#777",
                  marginTop: "8px",
                  maxWidth: "90%",
                  marginInline: "auto",
                }}
              >
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
