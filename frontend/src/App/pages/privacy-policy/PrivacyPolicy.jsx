import React from "react";
import "./css/PrivacyPolicy.css";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const PrivacyPolicy = () => {
  return (
    <div>
      <Navbar />

      <div className="container py-5">
        <h2 className="text-center fw-bold mb-4">Privacy Policy</h2>

        <div className="card shadow-sm p-4">

          <p className="policy-text">
            At <strong>iBlog</strong>, we value and respect your privacy. This Privacy Policy
            explains how we collect, use, and protect your information when you
            visit or use our website.
          </p>

          <h4 className="section-title mt-4">1. Information We Collect</h4>
          <p className="policy-text">
            We may collect personal information such as your name, email address,
            and messages that you submit through our contact forms. We also
            collect non-personal data like browser type, device information, and
            pages visited.
          </p>

          <h4 className="section-title mt-4">2. How We Use Your Information</h4>
          <p className="policy-text">
            The information we collect is used to improve our website, send
            updates, respond to inquiries, and enhance user experience. We do not
            sell or share your information with any third parties.
          </p>

          <h4 className="section-title mt-4">3. Cookies & Tracking</h4>
          <p className="policy-text">
            We may use cookies to store user preferences, track website traffic,
            and optimize performance. You can disable cookies in your browser
            settings at any time.
          </p>

          <h4 className="section-title mt-4">4. Third-Party Services</h4>
          <p className="policy-text">
            Our website may contain links to external websites. We are not
            responsible for the privacy practices or content of these third-party
            platforms.
          </p>

          <h4 className="section-title mt-4">5. Data Protection</h4>
          <p className="policy-text">
            We implement security measures to safeguard your information.
            However, no internet transmission is completely secure, and we
            cannot guarantee absolute protection.
          </p>

          <h4 className="section-title mt-4">6. Updates to This Policy</h4>
          <p className="policy-text">
            We may update our Privacy Policy occasionally. Any changes will be
            posted here with a revised "Last Updated" date.
          </p>

          <h4 className="section-title mt-4">7. Contact Us</h4>
          <p className="policy-text">
            If you have any questions regarding our Privacy Policy, feel free to
            contact us via the Contact Us page.
          </p>

          <p className="text-muted mt-3">
            <strong>Last Updated:</strong> January 2025
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
