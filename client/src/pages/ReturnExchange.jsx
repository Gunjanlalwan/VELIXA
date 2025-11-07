import React, { useState } from "react";
import { FaClock, FaShieldAlt, FaTruck, FaUndo, FaExclamationTriangle, FaQuestionCircle } from "react-icons/fa";

const faqItems = [
  {
    title: "Return Period",
    icon: <FaClock />,
    content: "You can return or exchange any product within 7 days of delivery, provided the item is unused and in original condition.",
  },
  {
    title: "Return Eligibility",
    icon: <FaShieldAlt />,
    content: "Products should be unused, unwashed, and with all tags intact. Items like innerwear or personalized products are non-returnable.",
  },
  {
    title: "How to Initiate a Return",
    icon: <FaTruck />,
    content: (
      <ul style={{ listStyle: "inside disc", paddingLeft: "10px" }}>
        <li>Go to 'My Orders' in your account</li>
        <li>Select the product and click 'Return/Exchange'</li>
        <li>Choose a reason and submit</li>
        <li>We’ll arrange pickup or guide you for return</li>
      </ul>
    ),
  },
  {
    title: "Refund Process",
    icon: <FaUndo />,
    content: "Once the returned product passes quality check, the refund is processed within 5–7 business days to the original payment method.",
  },
  {
    title: "Damaged or Wrong Item?",
    icon: <FaExclamationTriangle />,
    content: "If you receive a damaged or incorrect item, please contact our support within 48 hours of delivery with images as proof.",
  },
  {
    title: "Need Help?",
    icon: <FaQuestionCircle />,
    content: "For any return-related queries, feel free to email us at support@violex.com or call our helpline.",
  },
];

const AccordionItem = ({ title, icon, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ borderBottom: "1px solid #eee", padding: "15px 0" }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          background: "none",
          border: "none",
          width: "100%",
          textAlign: "left",
          fontSize: "18px",
          fontWeight: "600",
          display: "flex",
          alignItems: "center",
          cursor: "pointer",
        }}
      >
        <span style={{ marginRight: "10px", color: "#555" }}>{icon}</span>
        {title}
      </button>
      {isOpen && (
        <div style={{ marginTop: "10px", color: "#444", fontSize: "16px", paddingLeft: "28px" }}>
          {content}
        </div>
      )}
    </div>
  );
};

const ReturnExchange = () => {
  return (
    <section style={{ padding: "60px 20px", backgroundColor: "#f9f9f9" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <h2 style={{ fontSize: "32px", fontWeight: "700" }}>Return & Exchange Policy</h2>
          <p style={{ color: "#666" }}>Our goal is to ensure you're 100% satisfied with every purchase.</p>
        </div>

        <div>
          {faqItems.map((item, idx) => (
            <AccordionItem
              key={idx}
              title={item.title}
              icon={item.icon}
              content={item.content}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReturnExchange;
