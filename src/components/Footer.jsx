import React from "react";
import { Search } from "lucide-react";
import "./Footer.css";

// Your fixed custom local SVG paths
import LinkedinIcon from "../assets/small/colored/linkedIn.svg";
import InstagramIcon from "../assets/small/colored/instagram.svg";
import FacebookIcon from "../assets/small/colored/facebook.svg";
import TwitterIcon from "../assets/small/colored/twitter-x.svg";

const Footer = () => {
  const scrollToTop = () => {
    const mobileFrame = document.querySelector(".forced-mobile-view");
    if (mobileFrame) {
      mobileFrame.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="immersive-footer">
      <div className="footer-energy-glow-line"></div>

      <div className="partners-branding-row">
        <span className="partners-label">OUR PRINCIPAL BUSINESS PARTNERS</span>
        <div className="partners-logos-grid">
          <span>ASB</span>
          <span>Google</span>
          <span>TRA</span>
          <span>Spark NZ</span>
          <span>Goodman Fielder</span>
        </div>
      </div>

      <div className="footer-main-grid">
        <div className="footer-brand-column">
          <h2 className="footer-logo-text">MANZ.</h2>
          <div className="footer-nav-links">
            <a href="#membership">MEMBERSHIP</a>
            <a href="#about">ABOUT US</a>
            <a href="#contact">CONTACT US</a>
          </div>
          <div className="footer-stealth-search-wrap">
            <label className="footer-field-label">Search</label>
            <div className="footer-search-input-box">
              <input
                type="text"
                placeholder="Enter search terms"
                className="footer-glass-input"
              />
              <button className="footer-search-submit-btn">
                <Search size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="footer-newsletter-column">
          <h3 className="newsletter-heading">
            Subscribe to our monthly newsletter
          </h3>
          <form
            className="newsletter-submission-form"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="form-row-single">
              <label className="footer-field-label">Email*</label>
              <input
                type="email"
                placeholder="Your email"
                className="footer-glass-input"
                required
              />
            </div>
            <div className="form-row-split">
              <div className="form-field-half">
                <label className="footer-field-label">First Name*</label>
                <input
                  type="text"
                  placeholder="First Name"
                  className="footer-glass-input"
                  required
                />
              </div>
              <div className="form-field-half">
                <label className="footer-field-label">Last Name*</label>
                <input
                  type="text"
                  placeholder="Last Name"
                  className="footer-glass-input"
                  required
                />
              </div>
            </div>
            <span className="footer-legal-notice">
              Your information will be stored and used in accordance with our{" "}
              <a href="#privacy">privacy policy</a>.
            </span>
            <div className="form-action-row">
              <div className="recaptcha-stealth-badge">
                <span>protected by reCAPTCHA</span>
              </div>
              <button type="submit" className="footer-gradient-submit-btn">
                SUBSCRIBE
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="footer-bottom-row">
        <button
          className="footer-back-to-top-trigger"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
        >
          <span className="native-arrow-shape">▲</span>
          <span className="btn-label-text">BACK TO TOP</span>
        </button>

        <div className="footer-socials">
          <a href="#linkedin" aria-label="LinkedIn">
            <img
              src={LinkedinIcon}
              alt="LinkedIn Link"
              className="footer-social-asset-img"
            />
          </a>
          <a href="#instagram" aria-label="Instagram">
            <img
              src={InstagramIcon}
              alt="Instagram Link"
              className="footer-social-asset-img"
            />
          </a>
          <a href="#facebook" aria-label="Facebook">
            <img
              src={FacebookIcon}
              alt="Facebook Link"
              className="footer-social-asset-img"
            />
          </a>
          <a href="#twitter" aria-label="Twitter">
            <img
              src={TwitterIcon}
              alt="Twitter Link"
              className="footer-social-asset-img"
            />
          </a>
        </div>
        <p className="copyright-text">
          &copy; {new Date().getFullYear()} Marketing Association NZ. All Rights
          Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
