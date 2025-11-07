import React, { useEffect, useRef, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const WhyChooseUs = () => {
  const scrollRef = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, once: false });
  }, []);

  useEffect(() => {
    const container = scrollRef.current;
    let animationId;

    const scroll = () => {
      if (!paused && container) {
        container.scrollLeft += 0.5;
        if (container.scrollLeft >= container.scrollWidth - container.clientWidth) {
          container.scrollLeft = 0;
        }
      }
      animationId = requestAnimationFrame(scroll);
    };

    scroll();
    return () => cancelAnimationFrame(animationId);
  }, [paused]);

  const items = [
    { emoji: "💎", title: "Premium Quality", text: "Finest fabrics and perfect stitching." },
    { emoji: "🚚", title: "Fast Delivery", text: "Quick dispatch & doorstep delivery." },
    { emoji: "🔄", title: "Easy Returns", text: "7-day returns, no questions asked." },
    { emoji: "🔒", title: "Secure Payment", text: "End-to-end encrypted checkout." },
    { emoji: "🌿", title: "Eco-Friendly", text: "Sustainable & cruelty-free fashion." },
    { emoji: "🤝", title: "24/7 Support", text: "Always here to help you anytime." },
    { emoji: "🌟", title: "Top Rated", text: "Loved by 10,000+ happy customers." },
    { emoji: "🎁", title: "Gift Ready", text: "Perfect for gifting someone special." },
  ];

  return (
    <section className="py-5 bg-white border-top border-bottom">
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scroll-container {
          overflow-x: auto;
          display: flex;
          scroll-behavior: smooth;
          padding-bottom: 10px;
        }
        .card-hover {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          cursor: pointer;
        }
        .card-hover:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 16px rgba(0,0,0,0.1);
        }
      `}</style>

      <div className="container-fluid">
        <div
          ref={scrollRef}
          className="scroll-container no-scrollbar px-2 px-md-3"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {items.map((item, index) => (
            <div
              key={index}
              className="card text-center mx-2 mx-md-3 flex-shrink-0 border-0 shadow-sm card-hover"
              style={{ minWidth: "260px" }}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="card-body">
                <div
                  className="rounded-circle bg-light d-flex align-items-center justify-content-center mx-auto mb-3 shadow"
                  style={{
                    width: "60px",
                    height: "60px",
                    fontSize: "28px",
                  }}
                >
                  {item.emoji}
                </div>
                <h5 className="font-weight-bold mb-1">{item.title}</h5>
                <p className="text-muted small">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
