"use client";

import { useState } from "react";
import Link from "next/link";

export default function HomePage() {
  const [hoveredPillar, setHoveredPillar] = useState<number | null>(null);

  const pillars = [
    {
      icon: "⚖️",
      title: "Algorithmic Adjudication",
      subtitle: "The Fairness Pillar",
      desc: "80/20 and 90/10 preference point systems applied with zero human interference. B-BBEE and price scores calculated automatically.",
      color: "#00d4aa",
    },
    {
      icon: "🔒",
      title: "Sealed-Bid Anonymity",
      subtitle: "The Anti-Bias Pillar",
      desc: "Bidder identities remain cryptographically hashed until final ranking. Officials cannot see who is bidding.",
      color: "#0ea5e9",
    },
    {
      icon: "📊",
      title: "Should-Cost Modeling",
      subtitle: "The Value Pillar",
      desc: "AI creates price benchmarks using historical data. Bids outside ±20% are flagged for fiscal leakage risk.",
      color: "#8b5cf6",
    },
    {
      icon: "✅",
      title: "Integrated Compliance",
      subtitle: "The Legal Pillar",
      desc: "Automated SARS TCS and CIPC Beneficial Ownership verification. Zero tolerance for fronting or tax evasion.",
      color: "#f59e0b",
    },
  ];

  const stats = [
    { value: "R0", label: "Discretionary Leakage", suffix: "" },
    { value: "100%", label: "Audit Trail Coverage", suffix: "" },
    { value: "<3s", label: "Adjudication Time", suffix: "" },
    { value: "4", label: "Compliance Gates", suffix: "" },
  ];

  return (
    <div className="bt-page">
      {/* Navigation */}
      <nav className="bt-nav">
        <div className="bt-nav-inner">
          <div className="bt-nav-logo">
            <div className="bt-nav-logo-icon">BT</div>
            <span>BetterTender</span>
          </div>
          <ul className="bt-nav-links">
            <li><Link href="/submit" className="bt-nav-link">Submit Bid</Link></li>
            <li><Link href="/dashboard" className="bt-nav-link">Dashboard</Link></li>
            <li><Link href="/audit" className="bt-nav-link">Audit Log</Link></li>
          </ul>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        padding: "100px 24px 80px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Glow effect */}
        <div style={{
          position: "absolute",
          top: "-200px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "800px",
          height: "600px",
          background: "radial-gradient(ellipse, rgba(0,212,170,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        <div className="bt-container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "6px 16px",
            background: "rgba(0,212,170,0.1)",
            border: "1px solid rgba(0,212,170,0.25)",
            borderRadius: "999px",
            fontSize: "12px",
            fontFamily: "var(--bt-font-mono)",
            color: "var(--bt-accent-primary)",
            marginBottom: "24px",
            fontWeight: 600,
          }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--bt-accent-primary)", animation: "glow 2s ease infinite" }} />
            PUBLIC PROCUREMENT ACT 2024 COMPLIANT
          </div>

          <h1 style={{
            fontSize: "clamp(36px, 5vw, 64px)",
            fontWeight: 900,
            lineHeight: 1.1,
            marginBottom: "20px",
            letterSpacing: "-1px",
          }}>
            The{" "}
            <span style={{
              background: "var(--bt-gradient-primary)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>Glass Box</span>
            <br />Procurement Engine
          </h1>

          <p style={{
            fontSize: "18px",
            color: "var(--bt-text-secondary)",
            maxWidth: "640px",
            margin: "0 auto 40px",
            lineHeight: 1.7,
          }}>
            Eliminate the discretionary gap. Every decision backed by data.
            Every cent accounted for. Built for municipal accounting officers
            who refuse to compromise.
          </p>

          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/submit" className="bt-btn bt-btn-primary bt-btn-lg">
              Submit a Bid →
            </Link>
            <Link href="/dashboard" className="bt-btn bt-btn-secondary bt-btn-lg">
              View Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section style={{ padding: "0 24px" }}>
        <div className="bt-container">
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "1px",
            background: "var(--bt-border)",
            borderRadius: "var(--bt-radius-lg)",
            overflow: "hidden",
          }}>
            {stats.map((stat, i) => (
              <div key={i} style={{
                background: "var(--bt-bg-secondary)",
                padding: "32px 24px",
                textAlign: "center",
              }}>
                <div className="bt-stat-value" style={{ fontSize: "28px" }}>
                  {stat.value}
                </div>
                <div className="bt-stat-label" style={{ marginTop: "8px" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Four Pillars */}
      <section style={{ padding: "80px 24px" }}>
        <div className="bt-container">
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <h2 style={{ fontSize: "32px", fontWeight: 800, marginBottom: "12px" }}>
              The Four Pillars
            </h2>
            <p style={{ color: "var(--bt-text-secondary)", maxWidth: "500px", margin: "0 auto" }}>
              Every layer of the procurement process is protected by an independent integrity mechanism.
            </p>
          </div>

          <div className="bt-grid-2 bt-stagger" style={{ maxWidth: "900px", margin: "0 auto" }}>
            {pillars.map((pillar, i) => (
              <div
                key={i}
                className="bt-card bt-animate-in"
                onMouseEnter={() => setHoveredPillar(i)}
                onMouseLeave={() => setHoveredPillar(null)}
                style={{
                  borderColor: hoveredPillar === i ? `${pillar.color}40` : undefined,
                  cursor: "default",
                }}
              >
                <div style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "var(--bt-radius-md)",
                  background: `${pillar.color}15`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "24px",
                  marginBottom: "16px",
                  border: `1px solid ${pillar.color}30`,
                }}>
                  {pillar.icon}
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "4px" }}>
                  {pillar.title}
                </h3>
                <div style={{
                  fontSize: "11px",
                  fontFamily: "var(--bt-font-mono)",
                  color: pillar.color,
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  marginBottom: "10px",
                }}>
                  {pillar.subtitle}
                </div>
                <p style={{
                  fontSize: "14px",
                  color: "var(--bt-text-secondary)",
                  lineHeight: 1.6,
                }}>
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section style={{ padding: "40px 24px 80px" }}>
        <div className="bt-container" style={{ maxWidth: "700px" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <h2 style={{ fontSize: "32px", fontWeight: 800, marginBottom: "12px" }}>
              How It Works
            </h2>
          </div>

          {[
            { step: "01", title: "Bidder Submits Anonymously", desc: "Upload proposal PDF and SARS PIN. Identity is hashed immediately — officials never see who you are." },
            { step: "02", title: "Compliance Gates Run Automatically", desc: "SARS TCS, CIPC Beneficial Ownership, and PEP screening execute in parallel. Non-compliant bids are auto-disqualified." },
            { step: "03", title: "AI Calculates Should-Cost", desc: "Historical municipal data and PPI indices produce a fair market value range. Outlier bids are flagged." },
            { step: "04", title: "Algorithmic Scoring", desc: "80/20 or 90/10 preference points calculated with zero discretion. The best-value bid wins on merit." },
            { step: "05", title: "Reveal & Award", desc: "Only when the Municipal Manager approves does the system reveal the winning company and generate the legal contract." },
          ].map((item, i) => (
            <div key={i} style={{
              display: "flex",
              gap: "20px",
              marginBottom: "32px",
              padding: "20px",
              borderRadius: "var(--bt-radius-md)",
              background: i === 4 ? "rgba(0,212,170,0.05)" : "transparent",
              border: i === 4 ? "1px solid rgba(0,212,170,0.15)" : "1px solid transparent",
            }}>
              <div style={{
                fontFamily: "var(--bt-font-mono)",
                fontSize: "32px",
                fontWeight: 800,
                color: "var(--bt-bg-tertiary)",
                minWidth: "50px",
                lineHeight: 1,
              }}>
                {item.step}
              </div>
              <div>
                <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "6px" }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: "14px", color: "var(--bt-text-secondary)", lineHeight: 1.6 }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        padding: "32px 24px",
        borderTop: "1px solid var(--bt-border)",
        textAlign: "center",
      }}>
        <div className="bt-container">
          <p style={{ fontSize: "12px", color: "var(--bt-text-muted)", fontFamily: "var(--bt-font-mono)" }}>
            BetterTender v1.0 — Public Procurement Act 2024 & Draft 2026 Regulations Compliant
          </p>
          <p style={{ fontSize: "11px", color: "var(--bt-text-muted)", marginTop: "4px" }}>
            A Glass Box System — Every decision backed by data.
          </p>
        </div>
      </footer>
    </div>
  );
}
