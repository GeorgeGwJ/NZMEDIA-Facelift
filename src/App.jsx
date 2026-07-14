import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import HeroCarousel from "./components/HeroCarousel";
import ManaNode from "./components/ManaNode";
import Footer from "./components/Footer";

import GrowthMarket from "./assets/images/GrowthMarket.jpeg";
import BigData from "./assets/images/BigData.jpeg";
import omni from "./assets/images/omni.jpeg";
import AAI from "./assets/images/AAI.jpeg";
import aa2 from "./assets/images/aa2.jpeg";
import Funnel from "./assets/images/Funnel.jpeg";

import "./App.css";

const nodeModules = [
  {
    tag: "Live Masterclass",
    title: "Growth Marketing Summit",
    summary:
      "Scale customer acquisition loops and optimize conversion funnels using viral growth hacks.",
    extendedDetails:
      "Our comprehensive conversion architecture deep-dives into modern multi-channel attribution paths, predictive consumer analytics engines, and hyper-targeted landing page copy frameworking.",
    date: "Masterclass Track",
    location: "Auckland Mainframe",
    cardImage: GrowthMarket,
  },
  {
    tag: "SaaS Launch",
    title: "Big Data Cloud Analytics",
    summary:
      "Unifying fragmented enterprise data lakes into real-time visual telemetry dashboards.",
    extendedDetails:
      "Unlock modern enterprise-grade operational efficiency. This syllabus breaks down advanced serverless data aggregation layers, data lake modeling, latency bottleneck optimizations, and cross-platform API ingestion routing.",
    date: "Keynote Event",
    location: "Wellington Node",
    cardImage: BigData,
  },
  {
    tag: "Automation Panel",
    title: "Omni-Channel Social Engine",
    summary:
      "Deploying automated social media scheduling micro-tools driven by AI content loops.",
    extendedDetails:
      "Automate brand presence entirely across modern channels. We analyze how to construct secure programmatic queue managers, build direct programmatic integrations with major networks.",
    date: "Panel Discussion",
    location: "Virtual Stream",
    cardImage: omni,
  },
  {
    tag: "Technical Bootcamp",
    title: "High-Performance React 19",
    summary:
      "Mastering concurrent rendering frameworks, client server components, and performance optimizations.",
    extendedDetails:
      "Step directly into the next generation of web engineering. This intensive hands-on track forces mastery over server-side layout compilation, advanced state tracking hooks, asynchronous batch rendering.",
    date: "2-Day Sprint",
    location: "HQ Training Center",
    cardImage: AAI,
  },
  {
    tag: "AI Engineering",
    title: "Autonomous AI Agents",
    summary:
      "Deep dive training into predictive LLMs, custom vector databases, and model fine-tuning.",
    extendedDetails:
      "Stop wrapping third-party endpoints and build standalone artificial intelligence systems. Engineers will calibrate private contextual data loops, build vector embedding index pathways.",
    date: "4-Week Cohort",
    location: "Hybrid / Virtual",
    cardImage: aa2,
  },
  {
    tag: "Conversion Sprint",
    title: "Funnel UI Mapping",
    summary:
      "Architecting visual tracking layouts to eliminate user churn and maximize operational ROI.",
    extendedDetails:
      "A practical layout architecture crash course. Discover the geometric structural patterns used by leading products to guide user attention. We cover spatial interface balancing, interactive hover feedback tracking.",
    date: "1-Day Intensive",
    location: "Christchurch Lab",
    cardImage: Funnel,
  },
];

function App() {
  const [isMobileView, setIsMobileView] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [expandedNodeId, setExpandedNodeId] = useState(null);

  const toggleMobileView = () => setIsMobileView(!isMobileView);
  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <div
      className={
        isMobileView ? "ocean-container forced-mobile-view" : "ocean-container"
      }
    >
      <Navbar
        toggleMobileView={toggleMobileView}
        isMobileView={isMobileView}
        toggleTheme={toggleTheme}
        theme={theme}
      />

      <HeroCarousel />

      <section
        className="bento-box-showcase-section"
        style={{ padding: "4rem 5%", width: "100%" }}
      >
        <div className="bento-grid-container">
          {nodeModules.map((moduleData, idx) => {
            const nodeId = `node-${moduleData.title.toLowerCase().replace(/\s+/g, "-")}`;
            return (
              <ManaNode
                key={idx}
                id={nodeId}
                isExpanded={expandedNodeId === nodeId}
                onToggle={() => setExpandedNodeId(expandedNodeId === nodeId ? null : nodeId)}
                tag={moduleData.tag}
                title={moduleData.title}
                summary={moduleData.summary}
                extendedDetails={moduleData.extendedDetails}
                date={moduleData.date}
                location={moduleData.location}
                cardImage={moduleData.cardImage}
              />
            );
          })}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default App;
