import React, { useState } from "react";
import {
  Truck,
  MapPin,
  Clock,
  Locate,
  PackageCheck,
  AlertTriangle,
  ShieldCheck,
  HelpCircle,
} from "lucide-react";

const sections = [
  {
    title: "Order Processing",
    icon: <Clock className="icon" />,
    content:
      "All orders are processed within 1–2 business days. Orders placed after 2 PM IST will be processed on the next business day. We do not process or ship orders on Sundays or public holidays.",
  },
  {
    title: "Shipping Methods & Timelines",
    icon: <Truck className="icon" />,
    content: (
      <ul>
        <li><strong>Standard Shipping:</strong> 4–6 business days (free).</li>
        <li><strong>Express Shipping:</strong> 2–3 business days (charges apply).</li>
      </ul>
    ),
  },
  {
    title: "Shipping Locations",
    icon: <MapPin className="icon" />,
    content:
      "We currently ship across all major cities and towns in India. International shipping is not available at the moment.",
  },
  {
    title: "Order Tracking",
    icon: <Locate className="icon" />,
    content:
      "Once your order is shipped, you will receive a tracking link via SMS or email. You can also track it in the 'My Orders' section.",
  },
  {
    title: "Delivery Partners",
    icon: <PackageCheck className="icon" />,
    content:
      "We partner with Delhivery, Bluedart, and Ekart for reliable and safe deliveries.",
  },
  {
    title: "Delays & Issues",
    icon: <AlertTriangle className="icon" />,
    content:
      "In rare cases of delays (weather, strikes, etc.), we will notify you. Contact support for help.",
  },
  {
    title: "Packaging",
    icon: <ShieldCheck className="icon" />,
    content:
      "Items are packed securely in tamper-proof packaging. If damaged, please refuse delivery and notify us.",
  },
  {
    title: "Need Help?",
    icon: <HelpCircle className="icon" />,
    content:
      "For queries, email us at support@velixastore.com.",
  },
];

const ShippingInfo = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section style={{ padding: "60px 20px", background: "#f9f9f9" }}>
      <div className="container" style={{ maxWidth: "900px", margin: "0 auto" }}>
        <h2 style={{ textAlign: "center", marginBottom: "40px", fontSize: "32px", fontWeight: "700" }}>
          Shipping Information
        </h2>

        {sections.map((section, index) => (
          <div
            key={index}
            style={{
              marginBottom: "20px",
              border: "1px solid #ddd",
              borderRadius: "8px",
              backgroundColor: "#fff",
              overflow: "hidden",
            }}
          >
            <button
              onClick={() => toggle(index)}
              style={{
                width: "100%",
                textAlign: "left",
                padding: "16px 20px",
                fontSize: "18px",
                fontWeight: "600",
                background: "none",
                border: "none",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
              }}
            >
              {section.icon}
              {section.title}
            </button>

            {activeIndex === index && (
              <div style={{ padding: "0 20px 20px", fontSize: "16px", lineHeight: "1.6", color: "#444" }}>
                {section.content}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default ShippingInfo;
