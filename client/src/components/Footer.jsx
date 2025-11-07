import { Link } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { IMG_URL } from "../config";

const Footer = () => {
  const { company } = useUser();

  return (
    <footer className="footer bg-dark text-light pt-3 pb-2">
      <div className="container">
        <div className="row justify-content-between align-items-start">
          {/* Company Info */}
          <div className="col-md-4 mb-3">
            {company?.logo && (
              <img
                src={`${IMG_URL}/uploads/${company.logo}`}
                alt="Company Logo"
                style={{ maxWidth: "120px", marginBottom: "10px" }}
              />
            )}
            <h6 className="mb-1">{company?.company_Name}</h6>
            <p className="mb-1">{company?.address}</p>
            <p className="mb-1">📞 {company?.contact_phone}</p>
            <p className="mb-0">📧 {company?.contact_email}</p>
          </div>

          {/* Pages Section */}
          <div className="col-md-2 mb-3">
            <h6 className="text-uppercase mb-2">Pages</h6>
            <ul className="list-unstyled mb-0">
              <li><Link to="/about" className="text-light text-decoration-none">About Us</Link></li>
              <li><Link to="/contact" className="text-light text-decoration-none">Contact Us</Link></li>
              <li><Link to="/faq" className="text-light text-decoration-none">FAQs</Link></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="col-md-3 mb-3">
            <h6 className="text-uppercase mb-2">Customer Care</h6>
            <ul className="list-unstyled mb-0">
              <li><Link to="/size" className="text-light text-decoration-none">Size Guide</Link></li>
              <li><Link to="/shippingInfo" className="text-light text-decoration-none">Shipping Information</Link></li>
              <li><Link to="/return&exchange" className="text-light text-decoration-none">Return & Exchange</Link></li>
              <li><Link to="/cancel" className="text-light text-decoration-none">Cancel/Modify Orders</Link></li>
            </ul>
          </div>

          {/* Policies Section */}
          <div className="col-md-2 mb-3">
            <h6 className="text-uppercase mb-2">Policies</h6>
            <ul className="list-unstyled mb-0">
              <li><Link to="/privacy-policy" className="text-light text-decoration-none">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-light text-decoration-none">Terms & Conditions</Link></li>
            </ul>
          </div>
        </div>

        {/* Divider before copyright */}
        <hr className="footer-divider" />

        <div className="d-flex justify-content-between align-items-center py-2">
          <small className="mb-0">
            &copy; {new Date().getFullYear()} Velixa. All rights reserved.
          </small>
          <small>
            Designed by{" "}
            <Link to="/" className="text-light">
              Velixa
            </Link>
          </small>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
