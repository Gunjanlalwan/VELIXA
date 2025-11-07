import React from "react";
import lookbookImg from "../assets/img/lookbok.jpg"; 
import { Link } from "react-router-dom";

const LookBook = () => {
  return (
    <section className="lookbok-section">
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-4 offset-lg-1">
            <div className="lookbok-left">
              <div className="section-title">
                <h2>
                  <br />
                  #lookbook
                </h2>
              </div>
              <p>
                Step into the future of fashion with our exclusive 2025
                lookbook. This year, it’s all about bold statements, timeless
                textures, and effortless style. From edgy streetwear to elevated
                everyday basics, discover what defines this season's must-have
                looks. Explore curated outfits designed to inspire your wardrobe
                and elevate your confidence. Whether you're heading to brunch or
                walking the runway of life, we've got the fit for every vibe.
                Dare to express. Dress to impress.
              </p>
              <Link to="/about" className="primary-btn look-btn mb-4" style={{ textDecoration: "none", color: "white" }}>
                See More
              </Link>
            </div>
          </div>
          <div className="col-lg-5 offset-lg-1">
            <div className="lookbok-pic">
              <img src={lookbookImg} alt="Lookbook" />
              <div className="pic-text">fashion</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LookBook;
