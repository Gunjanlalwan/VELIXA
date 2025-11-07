import React from 'react';

const PrivacyPolicy = () => {
  return (
    <section className="spad" style={{ backgroundColor: "#fdfdfd", padding: "60px 20px" }}>
      <div className="container">
        <div className="section-title text-center mb-5">
          <h2 className="fw-bold" style={{ fontSize: "32px" }}>Privacy Policy</h2>
          <p style={{ maxWidth: "600px", margin: "0 auto", color: "#666" }}>
            We value your privacy and are committed to protecting your personal information.
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="tc-content" style={{ background: "#fff", padding: "30px", borderRadius: "10px", boxShadow: "0 5px 15px rgba(0,0,0,0.05)" }}>
              
              <h4 className="fw-semibold mb-2">1. Information We Collect</h4>
              <p>
                We may collect personal information such as your name, email address, phone number, shipping address, and payment details
                when you use our website or make a purchase.
              </p>

              <h4 className="fw-semibold mt-4 mb-2">2. How We Use Your Information</h4>
              <p>
                We use your information to process orders, provide customer support, improve our services, and send promotional emails (only if you opt-in).
              </p>

              <h4 className="fw-semibold mt-4 mb-2">3. Sharing of Information</h4>
              <p>
                We do not sell or rent your personal data to third parties. We may share your information with trusted service providers to facilitate delivery, payment, and analytics.
              </p>

              <h4 className="fw-semibold mt-4 mb-2">4. Data Security</h4>
              <p>
                We use appropriate security measures to protect your personal data from unauthorized access or disclosure.
              </p>

              <h4 className="fw-semibold mt-4 mb-2">5. Cookies</h4>
              <p>
                Our website uses cookies to enhance your browsing experience. You can choose to disable cookies in your browser settings.
              </p>

              <h4 className="fw-semibold mt-4 mb-2">6. Your Rights</h4>
              <p>
                You have the right to access, update, or delete your personal information by contacting us at any time.
              </p>

              <h4 className="fw-semibold mt-4 mb-2">7. Changes to This Policy</h4>
              <p>
                We may update this privacy policy periodically. Changes will be posted on this page with an updated revision date.
              </p>

              <h4 className="fw-semibold mt-4 mb-2">8. Contact Us</h4>
              <p>
                If you have any questions about our Privacy Policy, contact us at <strong>support@velixastore.com</strong>.
              </p>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
