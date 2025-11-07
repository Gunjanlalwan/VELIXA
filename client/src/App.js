import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import "./App.css";
import "./assets/css/style.css";
import "./assets/css/bootstrap.min.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ScrollToTopButton from "./components/ScrollToTopButton";
import Preloader from "./components/Preloader";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Shop from "./pages/Shop";
import ShopDetails from "./pages/ShopDetails";
import Register from "./pages/Register";
import SignIn from "./pages/SignIn";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Checkout from "./pages/Checkout";
import ShoppingCart from "./pages/ShoppingCart";
import TermsAndConditions from "./pages/TermsAndConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import LookBook from "./components/LookBook";
import FAQs from "./pages/FAQs";
import Gallery from "./pages/Gallery";
import SizeGuide from "./pages/SizeGuide";
import ShippingInfo from "./pages/ShippingInfo";
import ReturnExchange from "./pages/ReturnExchange";
import CancelModifyOrder from "./pages/CancelModifyOrder";
import Profile from "./pages/Profile";
import OrderDetails from "./pages/OrderDetails";
import ConfirmOrder from "./pages/ConfirmOrder";

function MainAppRoutes() {
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [isAOSReady, setIsAOSReady] = useState(false);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [location]);

  useEffect(() => {
    const timer = setTimeout(() => {
      AOS.init({ duration: 1000, once: false });
      AOS.refreshHard();
      setIsAOSReady(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isAOSReady) {
      setTimeout(() => {
        AOS.refreshHard();
      }, 300);
    }
  }, [location.pathname, isAOSReady]);

  return (
    <>
      {loading && <Preloader />}
      <ScrollToTop />
      <ScrollToTopButton />
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        limit={3}
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
      />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About />} />
        <Route path="/faq" element={<FAQs />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/register" element={<Register />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/resetpassword" element={<ResetPassword />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/ShoppingCart" element={<ShoppingCart />} />
        {/* <Route path="/product/:id" element={<ShopDetails />} /> */}
        <Route path="/productdetails/:product_name" element={<ShopDetails />} />
        <Route path="/terms" element={<TermsAndConditions />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/lookbook" element={<LookBook />} />
        <Route path="/size" element={<SizeGuide />} />
        <Route path="/shippingInfo" element={<ShippingInfo />} />
        <Route path="/return&exchange" element={<ReturnExchange />} />
        <Route path="/cancel" element={<CancelModifyOrder />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/orders" element={<OrderDetails />} />
        <Route path="/confirm-order" element={<ConfirmOrder />} />
      </Routes>
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <MainAppRoutes />
    </BrowserRouter>
  );
}

export default App;
