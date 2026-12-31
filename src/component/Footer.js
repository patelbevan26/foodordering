
import React from "react";
import "./footer.css";

function Footer() {
  return (
    <footer className="food-footer">

      <div className="footer-container">

        {/* About */}
        <div className="footer-column">
          <h2 className="footer-logo">🍔 Foodies</h2>

          <p>
            Order your favourite food online and enjoy
            delicious meals delivered straight to your door.
          </p>

          <div className="social-links">
            <a href="https://facebook.com">Facebook</a>
            <a href="https://instagram.com">Instagram</a>
            <a href="https://linkedin.com">LinkedIn</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/menu">Our Menu</a>
          <a href="/restaurants">Restaurants</a>
          <a href="/about">About Us</a>
          <a href="/contact">Contact Us</a>
        </div>

        {/* Services */}
        <div className="footer-column">
          <h3>Our Services</h3>
          <a href="/delivery">Food Delivery</a>
          <a href="/takeaway">Takeaway</a>
          <a href="/tracking">Order Tracking</a>
          <a href="/offers">Special Offers</a>
          <a href="/support">Customer Support</a>
        </div>

        {/* Contact */}
        <div className="footer-column">
          <h3>Contact Us</h3>
          <p>📍 Ahmedabad, Gujarat, India</p>
          <p>📞 +91 9876543210</p>
          <p>✉️ support@foodies.com</p>
          <p>🕒 9 AM - 11 PM</p>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} Foodies.
          All Rights Reserved.
        </p>

        <div className="footer-policy">
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms & Conditions</a>
        </div>

      </div>

    </footer>
  );
}

export default Footer;
