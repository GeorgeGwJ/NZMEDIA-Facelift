// ==========================================================================
// SECTION 1: INTERACTIVE CONTENT LAYER CONTROLLERS
// ==========================================================================
import React, { useState } from "react";
import "./ManaNode.css";

const ManaNode = ({
  id,
  tag,
  title,
  summary,
  extendedDetails,
  date,
  location,
  cardImage,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  // ==========================================================================
  // SECTION 2: DRAWER Lifecycles EVENT INTERCEPTS
  // ==========================================================================
  const toggleDrawer = (e) => {
    // Halts panel closure triggers if user is actively entering text fields inside the form
    if (e.target.closest(".drawer-lead-capture-form")) return;
    setIsExpanded(!isExpanded);
  };

  const handleLeadSubmit = (e) => {
    e.preventDefault();
    if (
      inputValue.trim() === "" ||
      (!inputValue.includes("@") && !inputValue.includes("+"))
    ) {
      alert(
        "Invalid context string. Provide valid email or phone telemetry strings.",
      );
      return;
    }
    setIsSubmitted(true);
  };

  return (
    <div
      id={id}
      className={`mana-card ${isExpanded ? "node-drawer-expanded" : ""}`}
      onClick={toggleDrawer}
    >
      <div className="mana-glow-border" />

      {/* CARD COMPONENT ATTACHED GRAPHIC CONTAINER CANVAS */}
      <div className="card-image-canvas">
        <img
          src={cardImage}
          alt={`${title} display representation`}
          className="card-mesh-texture"
        />
        <div className="card-image-vignette" />
      </div>

      <div className="card-header-row">
        <span className="node-pill-tag">{tag}</span>
        <div
          className={`expansion-chevron-indicator ${isExpanded ? "rotated-active" : ""}`}
        >
          ▼
        </div>
      </div>

      <h3>{title}</h3>

      {/* EXTENDED BRIEF UNCLAMP SLOTS (DROPS HEIGHT RESTRICTIONS GRACEFULLY WHEN OPENED) */}
      <div
        className={`summary-text-wrapper ${isExpanded ? "summary-clamping-disabled" : ""}`}
      >
        <p className="summary">{summary}</p>
        {isExpanded && (
          <p className="extended-narrative-paragraph-block">
            {extendedDetails}
          </p>
        )}
      </div>

      {/* ==========================================================================
         SECTION 3: INLINE CHROMATIC MARKETING Funnel DRAWER
         ========================================================================== */}
      {isExpanded && (
        <div className="node-internal-drawer drawer-slide-open">
          <div className="drawer-divider-line" />

          {!isSubmitted ? (
            // STAGE 2 PRESENTATION VIEW: CHROMATIC INPUT INTERACTIVE FORM
            <form
              onSubmit={handleLeadSubmit}
              className="drawer-lead-capture-form chromatic-gradient-panel"
            >
              <span className="drawer-technical-tag">
                SUBSCRIBER PIPELINE EXCLUSIVITY ENTRY
              </span>
              <p className="conversion-instructions-text">
                Pricing metrics maps, system orientation blueprints, and digital
                calendar access reservation tokens will be automatically
                dispatched to your string link profile.
              </p>
              <div className="inline-input-bridge-wrap">
                <input
                  type="text"
                  placeholder="Email or Mobile Phone Track"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className="funnel-stealth-input"
                  required
                />
                <button type="submit" className="funnel-neon-submit-btn">
                  SUBSCRIBE
                </button>
              </div>
            </form>
          ) : (
            // STAGE 3 PRESENTATION VIEW: CHROMATIC DYNAMIC CONFIRMATION OVERLAY
            <div className="funnel-validation-manifestation-box chromatic-success-glow">
              <span className="validation-blink-indicator">
                ✓ SECTOR REGISTRATION SECURED // TRANSMITTING
              </span>
              <p className="validation-subtext">
                Orientation variables, curriculum briefings, and entry keys have
                successfully routed to <strong>{inputValue}</strong>. Check your
                device interfaces immediately.
              </p>
            </div>
          )}
        </div>
      )}

      <div className="card-lower-deck">
        <span>{date}</span>
        <span>{location}</span>
      </div>
    </div>
  );
};

export default ManaNode;
