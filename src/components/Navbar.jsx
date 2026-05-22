import React, { useState } from "react";
import { Menu, X, Smartphone, Monitor, Sun } from "lucide-react";
import Logo2 from "../assets/Logo2.jpeg";
import "./Navbar.css";

const Navbar = ({ toggleMobileView, isMobileView, toggleTheme, theme }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav
        className={`top-immersive-nav ${isMobileView ? "is-mobile-emulated" : ""}`}
      >
        {/* --- BRANDING --- */}
        <div className="brand-horizontal-stack">
          <img src={Logo2} className="navbar-brand-icon" alt="MANZ Logo" />
          <span className="brand-text-long">MARKETING ASSOCIATION NZ</span>
          <span className="brand-text-short">MANZ</span>
        </div>

        {/* --- CONTROLS --- */}
        <div className="nav-buttons-row">
          {/* THEME SWITCHER TOGGLE */}
          <button
            type="button"
            className="theme-toggle-btn-custom icon-adaptive-btn"
            onClick={toggleTheme}
          >
            <Sun
              size={16}
              className="btn-icon-element"
              style={{ pointerEvents: "none" }}
            />
            <span className="hide-on-mobile-text">Toggle Theme</span>
          </button>

          {/* PRESENTATION EMULATOR TOGGLE */}
          <button
            type="button"
            className="presentation-toggle-btn icon-adaptive-btn"
            onClick={toggleMobileView}
          >
            {isMobileView ? (
              <Monitor
                size={16}
                className="btn-icon-element"
                style={{ pointerEvents: "none" }}
              />
            ) : (
              <Smartphone
                size={16}
                className="btn-icon-element"
                style={{ pointerEvents: "none" }}
              />
            )}
            {isMobileView ? (
              <Monitor
                size={16}
                className="desktop-only-icon"
                style={{ pointerEvents: "none" }}
              />
            ) : (
              <Smartphone
                size={16}
                className="desktop-only-icon"
                style={{ pointerEvents: "none" }}
              />
            )}
            <span className="hide-on-mobile-text">
              {isMobileView ? " Desktop View" : " Mobile View"}
            </span>
          </button>

          {/* DESKTOP BUTTONS */}
          <button className="nav-glass-btn hide-on-mobile-btn">Sign In</button>
          <button className="nav-solid-btn active-toggle-btn hide-on-mobile-btn">
            Become a Member
          </button>

          {/* HAMBURGER TRIGGER */}
          <button
            type="button"
            className="hamburger-toggle-btn"
            onClick={() => setIsMenuOpen(true)}
          >
            <Menu size={28} style={{ pointerEvents: "none" }} />
          </button>
        </div>
      </nav>

      {/* SIDE DRAWER */}
      <div
        className={`side-menu-overlay ${isMenuOpen ? "open" : ""} ${isMobileView ? "is-mobile-emulated" : ""}`}
        onClick={() => setIsMenuOpen(false)}
      >
        <div className="side-menu-drawer" onClick={(e) => e.stopPropagation()}>
          <button
            className="close-menu-btn"
            onClick={() => setIsMenuOpen(false)}
          >
            <X size={32} />
          </button>

          <div className="mobile-drawer-actions">
            <button className="drawer-glass-btn">Sign In</button>
            <button className="drawer-solid-btn">Become a Member</button>
          </div>

          <div className="drawer-links">
            <a href="#platform" onClick={() => setIsMenuOpen(false)}>
              Platform
            </a>
            <a href="#solutions" onClick={() => setIsMenuOpen(false)}>
              Solutions
            </a>
            <a href="#mana" onClick={() => setIsMenuOpen(false)}>
              Mana Node
            </a>
            <a href="#advisory" onClick={() => setIsMenuOpen(false)}>
              Advisory
            </a>
          </div>

          <div className="drawer-sub-links">
            <a href="#about" onClick={() => setIsMenuOpen(false)}>
              About MANZ
            </a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)}>
              Contact Support
            </a>
            <a href="#legal" onClick={() => setIsMenuOpen(false)}>
              Legal & Privacy
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
