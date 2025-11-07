import React from "react";
import * as Accordion from "@radix-ui/react-accordion";
import {
  ShieldCheck,
  FileText,
  Truck,
  CreditCard,
  ArrowRightCircle,
  Lock,
  Undo2,
  Info,
  BookOpenCheck,
  Gavel,
  Mail
} from "lucide-react";

const terms = [
  {
    icon: <FileText className="mr-2 h-5 w-5" />,
    title: "Acceptance of Terms",
    content:
      "By accessing and using our website, you agree to be bound by the terms and conditions outlined below.",
  },
  {
    icon: <ArrowRightCircle className="mr-2 h-5 w-5" />,
    title: "Modifications",
    content:
      "We may revise these terms at any time. Continued use of the site indicates acceptance of those changes.",
  },
  {
    icon: <Info className="mr-2 h-5 w-5" />,
    title: "Product Information",
    content:
      "While we aim for accuracy, product details may contain errors which we reserve the right to correct.",
  },
  {
    icon: <CreditCard className="mr-2 h-5 w-5" />,
    title: "Payment",
    content:
      "Orders will be processed only after full payment is received through our secure payment gateways.",
  },
  {
    icon: <Truck className="mr-2 h-5 w-5" />,
    title: "Shipping",
    content:
      "Shipping times vary by location. Delays may occur due to logistical or weather-related issues.",
  },
  {
    icon: <Undo2 className="mr-2 h-5 w-5" />,
    title: "Returns & Exchanges",
    content:
      "Returns are accepted as per our Return Policy within the defined time window and in original condition.",
  },
  {
    icon: <Lock className="mr-2 h-5 w-5" />,
    title: "Data Security",
    content:
      "We protect your data using best practices and never share it with unauthorized third parties.",
  },
  {
    icon: <BookOpenCheck className="mr-2 h-5 w-5" />,
    title: "Intellectual Property",
    content:
      "All content including text, logos, and graphics are owned by us and protected by copyright.",
  },
  {
    icon: <ShieldCheck className="mr-2 h-5 w-5" />,
    title: "Limitation of Liability",
    content:
      "We are not liable for any damages arising from the use or inability to use the website.",
  },
  {
    icon: <Gavel className="mr-2 h-5 w-5" />,
    title: "Governing Law",
    content:
      "These terms shall be governed in accordance with the laws of India.",
  },
  {
    icon: <Mail className="mr-2 h-5 w-5" />,
    title: "Contact Information",
    content:
      "For any queries about our Terms & Conditions, email us at support@violexstore.com.",
  },
];

const TermsConditions = () => {
  return (
    <section style={{ padding: "60px 20px", background: "#f9f9f9" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <h2 style={{ fontSize: "32px", fontWeight: "700" }}>Terms & Conditions</h2>
          <p style={{ color: "#666", marginTop: "10px" }}>
            Please read these terms carefully before using our website.
          </p>
        </div>

        <Accordion.Root type="multiple" className="space-y-3">
          {terms.map((term, index) => (
            <Accordion.Item
              key={index}
              value={`item-${index}`}
              style={{
                background: "#fff",
                padding: "20px",
                borderRadius: "10px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
                marginBottom: "10px",
              }}
            >
              <Accordion.Header>
                <Accordion.Trigger
                  style={{
                    display: "flex",
                    alignItems: "center",
                    fontWeight: "600",
                    fontSize: "18px",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    width: "100%",
                    textAlign: "left",
                    padding: 0,
                  }}
                >
                  {term.icon}
                  {term.title}
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content
                style={{
                  marginTop: "10px",
                  color: "#555",
                  fontSize: "15px",
                  lineHeight: "1.6",
                }}
              >
                {term.content}
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
};

export default TermsConditions;
