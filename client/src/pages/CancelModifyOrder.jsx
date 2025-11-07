import React, { useState } from "react";
import {
  FaBan,
  FaEdit,
  FaClock,
  FaExclamationTriangle,
  FaPhone,
} from "react-icons/fa";

const faqItems = [
  {
    title: "Can I Cancel My Order?",
    icon: <FaBan />,
    content:
      "Yes, you can cancel your order within 2 hours of placing it. After that, we start processing it and cancellation might not be possible.",
  },
  {
    title: "How Do I Cancel My Order?",
    icon: <FaEdit />,
    content: (
      <ul style={{ listStyle: "disc inside", paddingLeft: "10px", margin: 0 }}>
        <li>Login to your account</li>
        <li>Go to ‘My Orders’</li>
        <li>Select the order and click on ‘Cancel’</li>
        <li>Confirm the cancellation request</li>
      </ul>
    ),
  },
  {
    title: "Can I Modify My Order After Placing It?",
    icon: <FaClock />,
    content:
      "We currently do not support modification (e.g., changing size, color, or delivery address) after an order is placed. You can cancel and reorder instead.",
  },
  {
    title: "Order Already Shipped?",
    icon: <FaExclamationTriangle />,
    content:
      "If the order has already been shipped, you will not be able to cancel or modify it. However, you can reject the delivery or initiate a return once received.",
  },
  {
    title: "Need Help?",
    icon: <FaPhone />,
    content:
      "You can contact our support team at support@violex.com or call us at 1800-123-456 for any cancellation-related issues.",
  },
];

const AccordionItem = ({ title, icon, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      style={{
        borderBottom: "1px solid #eee",
        padding: "15px 0",
        transition: "all 0.3s ease-in-out",
      }}
    >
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
          justifyContent: "space-between",
          cursor: "pointer",
          paddingRight: "10px",
        }}
      >
        <span style={{ display: "flex", alignItems: "center", color: "#333" }}>
          <span style={{ marginRight: "10px", color: "#555", fontSize: "18px" }}>
            {icon}
          </span>
          {title}
        </span>
        <span style={{ fontSize: "20px", color: "#999" }}>
          {isOpen ? "−" : "+"}
        </span>
      </button>

      <div
        style={{
          maxHeight: isOpen ? "1000px" : "0px",
          overflow: "hidden",
          transition: "max-height 0.4s ease-in-out",
        }}
      >
        <div
          style={{
            marginTop: isOpen ? "10px" : "0",
            color: "#444",
            fontSize: "16px",
            paddingLeft: "28px",
            transition: "all 0.3s ease",
          }}
        >
          {content}
        </div>
      </div>
    </div>
  );
};

const CancelModifyOrder = () => {
  return (
    <section style={{ padding: "60px 20px", backgroundColor: "#f9f9f9" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <h2 style={{ fontSize: "32px", fontWeight: "700", color: "#212529" }}>
            Cancel / Modify Orders
          </h2>
          <p style={{ color: "#666", fontSize: "16px" }}>
            We understand that plans can change. Here’s how to cancel or edit
            your order.
          </p>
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

export default CancelModifyOrder;
