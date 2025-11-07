import React, { useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import logo from "../assets/img/logo.png";
import delivery from "../assets/img/icons/delivery.png";
import voucher from "../assets/img/icons/voucher.png";
import sales from "../assets/img/icons/sales.png";
import { useCart } from "../context/CartContext";

const Header = () => {
  const { cartItems, fetchCart, setCartItems } = useCart();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("user"));
    console.log(user);
  } catch (error) {
    console.error("User parse error:", error);
  }

  useEffect(() => {
    if (token) fetchCart();
  }, [fetchCart, token]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setCartItems([]);
    navigate("/");
  };

  return (
    <>
      <header className="header-section bg-white sticky-top shadow-sm">
        <div className="container-fluid">
          <nav className="navbar navbar-expand-md navbar-light px-3 px-md-5">
            <NavLink className="navbar-brand" to="/">
              <img src={logo} alt="logo" height="36" />
            </NavLink>

            <button
              className="navbar-toggler"
              type="button"
              data-toggle="collapse"
              data-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div
              className="collapse navbar-collapse"
              id="navbarSupportedContent"
            >
              <ul className="navbar-nav mx-auto">
                <li className="nav-item">
                  <NavLink
                    to="/"
                    className={({ isActive }) =>
                      `nav-link mx-2 ${isActive ? "active" : ""}`
                    }
                  >
                    Home
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    to="/shop"
                    className={({ isActive }) =>
                      `nav-link mx-2 ${isActive ? "active" : ""}`
                    }
                  >
                    Shop
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    to="/about"
                    className={({ isActive }) =>
                      `nav-link mx-2 ${isActive ? "active" : ""}`
                    }
                  >
                    About
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    to="/contact"
                    className={({ isActive }) =>
                      `nav-link mx-2 ${isActive ? "active" : ""}`
                    }
                  >
                    Contact
                  </NavLink>
                </li>
              </ul>

              <div className="d-flex align-items-center mt-3 mt-md-0">
                {token ? (
                  <div className="dropdown custom-user-dropdown">
                    <button
                      className="bg-transparent border-0 p-0"
                      type="button"
                      id="userDropdown"
                      data-toggle="dropdown"
                      aria-haspopup="true"
                      aria-expanded="false"
                      style={{
                        fontSize: "26px",
                        color: "#333",
                      }}
                    >
                      <i className="fa fa-user-circle"></i>
                    </button>

                    <div
                      className="dropdown-menu dropdown-menu-right mt-2 shadow border-0"
                      aria-labelledby="userDropdown"
                      style={{ minWidth: "160px", borderRadius: "8px" }}
                    >
                      <NavLink
                        to="/profile"
                        className="dropdown-item text-dark d-flex align-items-center"
                      >
                        <i className="fa fa-user mr-2"></i> Profile
                      </NavLink>
                      <NavLink
                        to="/orders"
                        className="dropdown-item text-dark d-flex align-items-center"
                      >
                        <i className="fa fa-box mr-2"></i> Orders
                      </NavLink>
                      <div className="dropdown-divider my-1"></div>
                      <button
                        onClick={handleLogout}
                        className="dropdown-item text-danger d-flex align-items-center"
                      >
                        <i className="fa fa-sign-out-alt mr-2"></i> Logout
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <NavLink
                      to="/signin"
                      className="btn btn-outline-dark btn-sm mr-2 px-4 py-1"
                    >
                      Login
                    </NavLink>
                    <NavLink
                      to="/register"
                      className="btn btn-dark btn-sm px-3 py-1"
                    >
                      Sign Up
                    </NavLink>
                  </>
                )}

                <NavLink to="/ShoppingCart" className="position-relative ml-3">
                  <i className="fa fa-shopping-cart fa-lg text-dark"></i>
                  <span
                    className="badge badge-dark position-absolute"
                    style={{
                      top: "-8px",
                      right: "-10px",
                      fontSize: "11px",
                      borderRadius: "50%",
                      width: "20px",
                      height: "20px",
                      lineHeight: "20px",
                      padding: "0",
                      textAlign: "center",
                    }}
                  >
                    {cartItems?.length || 0}
                  </span>
                </NavLink>
              </div>
            </div>
          </nav>
        </div>
      </header>

      <div className="header-info py-3" style={{ backgroundColor: "#c1cbd7" }}>
        <div className="container-fluid">
          <div className="row text-center text-md-left align-items-center">
            <div className="col-md-4 mb-2 mb-md-0 d-flex align-items-center justify-content-center justify-content-md-start">
              <img src={delivery} alt="delivery" className="mr-2" />
              <p className="mb-0 text-white">
                Fast & Secure Delivery Across India
              </p>
            </div>
            <div className="col-md-4 mb-2 mb-md-0 d-flex align-items-center justify-content-center">
              <img src={voucher} alt="voucher" className="mr-2 mb-2" />
              <p className="mb-0 text-white">Exclusive Offers for New Customers</p>
            </div>
            <div className="col-md-4 d-flex align-items-center justify-content-center justify-content-md-end">
              <img src={sales} alt="sales" className="mr-2" />
              <p className="mb-0 text-white">
                Mega Sale on Latest Collection
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
