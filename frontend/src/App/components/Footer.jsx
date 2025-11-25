import React from "react";
import "./css/Footer.css";
import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <footer className="footer mt-5">
      <div className="container">

        <div className="row py-4">

          {/* Logo & Info */}
          <div className="col-md-4 mb-3">
            <h3 className="footer-logo">iBlog</h3>
            <p className="footer-text">
              Your daily source of amazing blogs on technology, travel,
              lifestyle, food and more.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-3">
            <h5 className="footer-heading">Quick Links</h5>
            <ul className="footer-links">
              <li><Link to='/'>Home</Link></li>
              <li><Link to='/allcategories'>Categories</Link></li><li>
              <Link to='/contact'>Contact Us</Link></li>
              <li><Link to='/privacy'>Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Social */}
          <div className="col-md-4 mb-3">
            <h5 className="footer-heading">Follow Us</h5>
            <div className="social-icons">
              <a href="#"><i className="bi bi-facebook"></i></a>
              <a href="#"><i className="bi bi-instagram"></i></a>
              <a href="#"><i className="bi bi-twitter"></i></a>
              <a href="#"><i className="bi bi-youtube"></i></a>
            </div>
          </div>

        </div>

        <div className="footer-bottom text-center py-3">
          © 2025 iBlog — All Rights Reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;
