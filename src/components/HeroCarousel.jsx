import React, { useState, useEffect, useRef } from "react";
import HeroSearch from "./HeroSearch";
import "./HeroCarousel.css";

import Logo1 from "../assets/Logo1.jpeg";
import Logo5 from "../assets/Logo5.jpeg";
import Logo6 from "../assets/Logo6.jpeg";
import Logo7 from "../assets/Logo7.jpeg";
import Logo8 from "../assets/Logo8.jpeg";
import Logo9 from "../assets/Logo9.jpeg";
import Logo10 from "../assets/Logo10.jpeg";
import Logo11 from "../assets/Logo11.jpeg";
import Logo12 from "../assets/Logo12.jpeg";
import Logo15 from "../assets/Logo15.jpeg";

const textNodes = [
  {
    tag: "Mana Node 01 // Core",
    quote: "STRATEGIC LEADERSHIP FOR DISRUPTIVE MARKETS",
    image: Logo1,
  },
  {
    tag: "Mana Node 02 // Growth",
    quote: "DATA-DRIVEN INSIGHTS, CULTURALLY GROUNDED",
    image: Logo5,
  },
  {
    tag: "Mana Node 03 // Network",
    quote: "UNIFIED ECOSYSTEMS OF CREATIVE EXCELLENCE",
    image: Logo6,
  },
  {
    tag: "Mana Node 04 // Security",
    quote: "ENTERPRISE-GRADE IMMUTABLE SHIELDING",
    image: Logo7,
  },
  {
    tag: "Mana Node 05 // Synthesis",
    quote: "CROSS-PLATFORM ARCHITECTURAL SYNERGY",
    image: Logo8,
  },
  {
    tag: "Mana Node 06 // Evolution",
    quote: "CONTINUOUS MACHINE LEARNING INTEGRATION",
    image: Logo9,
  },
  {
    tag: "Mana Node 07 // Operations",
    quote: "FRICTIONLESS GLOBAL SCALABILITY",
    image: Logo10,
  },
  {
    tag: "Mana Node 08 // Vision",
    quote: "PREDICTIVE ALGORITHMIC FORECASTING",
    image: Logo11,
  },
  {
    tag: "Mana Node 09 // Integration",
    quote: "SEAMLESS API DATALAKE BRIDGING",
    image: Logo12,
  },
  {
    tag: "Mana Node 10 // Horizon",
    quote: "PIONEERING THE NEXT DIGITAL FRONTIER",
    image: Logo15,
  },
];

const HeroCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCarouselActive, setIsCarouselActive] = useState(true);
  const [isScrolling, setIsScrolling] = useState(false);

  const heroRef = useRef(null);
  const scrollTimeoutRef = useRef(null);

  const isScrollingRef = useRef(false);
  const isCarouselActiveRef = useRef(true);

  // Sync primitive state parameters to reference hooks for cross-thread async lookups
  useEffect(() => {
    isScrollingRef.current = isScrolling;
  }, [isScrolling]);

  useEffect(() => {
    isCarouselActiveRef.current = isCarouselActive;
  }, [isCarouselActive]);

  // Logic Loops: Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsCarouselActive(entry.isIntersecting),
      { threshold: 0.1 },
    );
    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  // Logic Loops: Multi-Target Scroll Engine
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolling(true);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);

      scrollTimeoutRef.current = setTimeout(() => {
        setIsScrolling(false);
      }, 600);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    const mobileContainer = document.querySelector(".forced-mobile-view");
    if (mobileContainer) {
      mobileContainer.addEventListener("scroll", handleScroll, {
        passive: true,
      });
    }

    const appWrapper = document.querySelector(".ocean-container");
    if (appWrapper) {
      appWrapper.addEventListener("scroll", handleScroll, { passive: true });
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (mobileContainer)
        mobileContainer.removeEventListener("scroll", handleScroll);
      if (appWrapper) appWrapper.removeEventListener("scroll", handleScroll);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, []);

  // Safe Stable Interval Loop
  useEffect(() => {
    const interval = setInterval(() => {
      if (isScrollingRef.current || !isCarouselActiveRef.current) {
        return;
      }
      setActiveIndex((prev) => (prev + 1) % textNodes.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [textNodes.length]);

  return (
    <section
      ref={heroRef}
      className={`fullscreen-hero-canvas ${isScrolling ? "system-paused" : ""}`}
    >
      {/* 1. HUD OVERLAY TELEMETRY INTERFACE */}
      <div className="hud-overlay-container">
        <div className="hud-badge badge-1">
          STATUS:{" "}
          {isScrolling
            ? "PAUSED // SCROLL TRACK"
            : isCarouselActive
              ? "LIVE ENGINE"
              : "PAUSED"}
        </div>
        <div className="hud-badge badge-2">NZQA VERIFIED</div>
        <div className="hud-badge badge-3">100% UPTIME</div>

        <div className="hud-badge badge-4">
          <span className="accolade-header">Peer Accolade</span>
          <div className="star-row">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className="hud-star-svg"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
            ))}
          </div>
          <span className="accolade-name">George</span>
        </div>
      </div>

      {/* 2. CORE SYSTEM SPLIT ENGINE GRAPHICS */}
      <div className="immersive-split-grid">
        {/* Left Projection Column: Media Assets */}
        <div className="hero-visual-column-left">
          <div className="logo-hologram-wrapper">
            <img
              key={activeIndex}
              src={textNodes[activeIndex].image}
              className="pounamu-ring-asset image-hologram-fade"
              alt="MANZ Master System Core"
            />
          </div>
        </div>

        {/* Right Projection Column: Anchor Typography Texts */}
        <div className="hero-quote-column-right">
          <div className="quote-carousel-block slide-enter">
            <span className="node-tag active-node-glow">
              {textNodes[activeIndex].tag}
            </span>
            <h1 className="mana-quote">{textNodes[activeIndex].quote}</h1>
            <div className="carousel-indicators">
              {textNodes.map((_, idx) => (
                <div
                  key={idx}
                  className={`dot ${idx === activeIndex ? "active" : ""}`}
                  onClick={() => setActiveIndex(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3. FUNCTIONAL SEARCH CORE BRIDGES */}
      <HeroSearch />
    </section>
  );
};

export default HeroCarousel;
