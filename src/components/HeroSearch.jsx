// ==========================================================================
// CORE SEARCH ENGINE ROUTER NAVIGATION INTERFACE
// ==========================================================================
import React, { useState } from "react";

const HeroSearch = () => {
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    const normalizedQuery = query.toLowerCase().trim();

    // ==========================================================================
    // DICTIONARY DEFINITIONS MAPPING KEYWORDS TO ELEMENT DOM TARGETS
    // ==========================================================================
    const searchMap = {
      growth: "node-growth-marketing-summit",
      marketing: "node-growth-marketing-summit",
      summit: "node-growth-marketing-summit",
      data: "node-big-data-cloud-analytics",
      cloud: "node-big-data-cloud-analytics",
      analytics: "node-big-data-cloud-analytics",
      social: "node-omni-channel-social-engine",
      automation: "node-omni-channel-social-engine",
      react: "node-high-performance-react-19",
      bootcamp: "node-high-performance-react-19",
      ai: "node-autonomous-ai-agents",
      agents: "node-autonomous-ai-agents",
      funnel: "node-funnel-ui-mapping",
      mapping: "node-funnel-ui-mapping",
    };

    // ==========================================================================
    // VIEWPORT SMOOTH SCROLL JUMP ARCHITECTURE
    // ==========================================================================
    const targetId = searchMap[normalizedQuery];
    if (targetId) {
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        // Move viewport focus smoothly down center view tracking path
        targetElement.scrollIntoView({ behavior: "smooth", block: "center" });
        // Forces automated click to trigger the card drawer expansion open state
        targetElement.click();
      }
    } else {
      alert("No active modern technology vector discovered.");
    }
  };

  return (
    <div className="hero-search-bridge-row">
      <form onSubmit={handleSearch} className="hero-search-wrap">
        <input
          type="text"
          placeholder="Search core vectors (e.g., 'growth', 'ai', 'react')..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="stealth-search-input"
        />
      </form>
    </div>
  );
};

export default HeroSearch;
