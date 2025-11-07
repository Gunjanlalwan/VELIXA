import React from "react";
import deliveryIcon from "../assets/img/icons/f-delivery.png";
import coinIcon from "../assets/img/icons/coin.png";
import chatIcon from "../assets/img/icons/chat.png";
import fBox1 from "../assets/img/f22.png";
import fBox2 from "../assets/img/resized_image.jpg";
import fBox3 from "../assets/img/f-box-3.jpg";
import { Link } from "react-router-dom";

const Features = () => {
  return (
    <section className="features-section spad">
      <div className="features-ads">
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <div className="single-features-ads first">
                <img src={deliveryIcon} alt="Free Delivery" />
                <h4>Free shipping</h4>
                <p>
                  Enjoy free shipping on all orders — no minimum. Get your
                  favorite products delivered to your doorstep at no extra cost.
                </p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="single-features-ads second">
                <img src={coinIcon} alt="Money Back" />
                <h4>100% Money back</h4>
                <p>
                  Shop with confidence! If you're not completely satisfied with
                  your purchase, we offer a hassle-free 100% money-back
                  guarantee. Your satisfaction is our top priority.
                </p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="single-features-ads">
                <img src={chatIcon} alt="Online Support" />
                <h4>Online support 24/7</h4>
                <p>
                  We’re here for you anytime! Our dedicated support team is
                  available 24/7 to assist you with any questions or concerns.
                  Get help whenever you need it.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="features-box">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="row">
                <div className="col-lg-12">
                  <div className="single-box-item first-box">
                    <img src={fBox1} alt="Jewelry" />
                    <div className="box-text">
                      <h2>Furniture</h2>
                      <span className="trend-alert">New Arrival</span>
                      <Link
                        to="/shop?category=Furniture"
                        className="primary-btn"
                        style={{ textDecoration: "none", color: "#000" }}
                      >
                        See More
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="col-lg-12">
                  <div className="single-box-item second-box">
                    <img src={fBox2} alt="Footwear" />
                    <div className="box-text">
                      <h2>Footwear</h2>
                      <span className="trend-alert">Bold & Black</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="single-box-item large-box">
                <img src={fBox3} alt="Collection" />
                <div className="box-text">
                  <h2>Collection</h2>
                  <div className="trend-alert">Trend Alert</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Features;
