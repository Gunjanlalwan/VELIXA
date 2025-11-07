import React, { useState } from "react";

const faqs = [
  {
    question: "What is your return policy?",
    answer:
      "We accept returns within 7 days of delivery. Products must be unused and in original condition with tags attached.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Delivery usually takes 3–7 business days depending on your location.",
  },
  {
    question: "Do you offer international shipping?",
    answer:
      "Currently, we only ship within India. We're working on expanding internationally soon.",
  },
  {
    question: "Can I modify my order after placing it?",
    answer:
      "If your order hasn’t been processed, you can modify it by contacting our support team within 12 hours.",
  },
  {
    question: "How do I track my order?",
    answer:
      "Once your order is shipped, you’ll receive an email and SMS with a tracking link.",
  },
];

const FAQs = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggle = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section className="spad" style={{ padding: "60px 20px", backgroundColor: "#f9f9f9" }}>
      <div className="container" style={{ maxWidth: "900px", margin: "0 auto" }}>
        <div className="section-title text-center">
          <h2 style={{ fontSize: "32px", fontWeight: "700" }}>Frequently Asked Questions</h2>
          <p style={{ color: "#666", marginTop: "10px" }}>
            Find answers to some of the most common questions below.
          </p>
        </div>

        <div style={{ marginTop: "40px" }}>
          {faqs.map((faq, index) => (
            <div
              key={index}
              style={{
                marginBottom: "16px",
                borderRadius: "8px",
                background: "#fff",
                boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
                overflow: "hidden",
                transition: "all 0.3s ease-in-out",
              }}
            >
              <button
                onClick={() => toggle(index)}
                aria-expanded={activeIndex === index}
                aria-controls={`faq-content-${index}`}
                style={{
                  width: "100%",
                  textAlign: "left",
                  padding: "16px 20px",
                  background: "none",
                  border: "none",
                  fontSize: "18px",
                  fontWeight: "600",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  color: "#333",
                }}
              >
                <span>
                  <span role="img" aria-label="icon">❓</span> {faq.question}
                </span>
                <span style={{ fontSize: "20px", transition: "transform 0.3s" }}>
                  {activeIndex === index ? "▲" : "▼"}
                </span>
              </button>

              <div
                id={`faq-content-${index}`}
                style={{
                  maxHeight: activeIndex === index ? "300px" : "0",
                  overflow: "hidden",
                  padding: activeIndex === index ? "0 20px 16px" : "0 20px 0",
                  color: "#444",
                  fontSize: "16px",
                  lineHeight: "1.6",
                  transition: "all 0.3s ease",
                }}
              >
                {faq.answer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQs;
