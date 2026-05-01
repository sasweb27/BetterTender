"use client";

import { useState } from "react";
import Link from "next/link";
import {
  mockTenders,
  mockBids,
  mockBidders,
  getBidsForTender,
  getBidderById,
  formatCurrency,
  formatDate,
} from "@/lib/mockData";
import { runAdjudication } from "@/lib/adjudication";
import { Bid, Tender } from "@/lib/types";

export default function DashboardPage() {
  const [selectedTender, setSelectedTender] = useState<Tender>(mockTenders[0]);
  const [revealedBids, setRevealedBids] = useState<Set<string>>(new Set());
  const [showAwardModal, setShowAwardModal] = useState(false);
  const [awardingBid, setAwardingBid] = useState<Bid | null>(null);
  const [awarded, setAwarded] = useState(false);

  const rawBids = getBidsForTender(selectedTender.id);
  const adjudicatedBids = runAdjudication(selectedTender, rawBids);
  const compliantBids = adjudicatedBids.filter((b) => b.status !== "disqualified");
  const disqualifiedBids = adjudicatedBids.filter((b) => b.status === "disqualified");

  const handleReveal = (bid: Bid) => {
    setAwardingBid(bid);
    setShowAwardModal(true);
  };

  const confirmAward = () => {
    if (awardingBid) {
      setRevealedBids((prev) => new Set(prev).add(awardingBid.bidderId));
      setAwarded(true);
      setShowAwardModal(false);
    }
  };

  const getBidderName = (bidderId: string) => {
    const bidder = getBidderById(bidderId);
    return bidder?.companyName ?? "Unknown";
  };

  const getRiskBadge = (bid: Bid) => {
    if (bid.riskFlags.length === 0) return null;
    const worst = bid.riskFlags.reduce((a, b) =>
      ["critical", "high", "medium", "low"].indexOf(a.severity) <=
      ["critical", "high", "medium", "low"].indexOf(b.severity)
        ? a
        : b
    );
    if (worst.type === "fiscal_leakage_high" || worst.type === "fiscal_leakage_low") {
      return <span className="bt-badge bt-badge-fiscal-risk">⚠ FISCAL LEAKAGE</span>;
    }
    if (worst.type === "pep_exposure") {
      return <span className="bt-badge bt-badge-warning">PEP FLAGGED</span>;
    }
    return <span className="bt-badge bt-badge-warning">{worst.type.toUpperCase()}</span>;
  };

  const getComplianceDot = (status: string) => {
    const colors: Record<string, string> = {
      verified: "var(--bt-accent-success)",
      clear: "var(--bt-accent-success)",
      pending: "var(--bt-accent-warning)",
      non_compliant: "var(--bt-accent-danger)",
      flagged: "var(--bt-accent-danger)",
      invalid: "var(--bt-accent-danger)",
    };
    return (
      <span style={{
        display: "inline-block",
        width: "8px",
        height: "8px",
        borderRadius: "50%",
        background: colors[status] || "var(--bt-text-muted)",
      }} />
    );
  };

  return (
    <div className="bt-page">
      {/* Nav */}
      <nav className="bt-nav">
        <div className="bt-nav-inner">
          <Link href="/" className="bt-nav-logo">
            <div className="bt-nav-logo-icon">BT</div>
            <span>BetterTender</span>
          </Link>
          <ul className="bt-nav-links">
            <li><Link href="/submit" className="bt-nav-link">Submit Bid</Link></li>
            <li><Link href="/dashboard" className="bt-nav-link active">Dashboard</Link></li>
            <li><Link href="/audit" className="bt-nav-link">Audit Log</Link></li>
          </ul>
        </div>
      </nav>

      <div className="bt-container" style={{ padding: "32px 24px" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "32px", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <h1 style={{ fontSize: "26px", fontWeight: 800, marginBottom: "6px" }}>
              Adjudication Dashboard
            </h1>
            <p style={{ color: "var(--bt-text-muted)", fontSize: "13px", fontFamily: "var(--bt-font-mono)" }}>
              Municipal Manager View — Identities sealed until award
            </p>
          </div>
          <select
            className="bt-input bt-select"
            style={{ maxWidth: "400px" }}
            value={selectedTender.id}
            onChange={(e) => {
              const t = mockTenders.find((t) => t.id === e.target.value);
              if (t) { setSelectedTender(t); setRevealedBids(new Set()); setAwarded(false); }
            }}
          >
            {mockTenders.map((t) => (
              <option key={t.id} value={t.id}>{t.reference} — {t.title}</option>
            ))}
          </select>
        </div>

        {/* Tender Overview Cards */}
        <div className="bt-grid-4" style={{ marginBottom: "32px" }}>
          <div className="bt-card">
            <div className="bt-stat">
              <span className="bt-stat-label">Budget Allocation</span>
              <span className="bt-stat-value" style={{ fontSize: "24px" }}>{formatCurrency(selectedTender.budgetAmount)}</span>
            </div>
          </div>
          <div className="bt-card">
            <div className="bt-stat">
              <span className="bt-stat-label">Fair Market Value</span>
              <span className="bt-stat-value" style={{ fontSize: "24px" }}>{formatCurrency(selectedTender.fairMarketValue)}</span>
            </div>
          </div>
          <div className="bt-card">
            <div className="bt-stat">
              <span className="bt-stat-label">Total Bids</span>
              <span className="bt-stat-value" style={{ fontSize: "24px" }}>{adjudicatedBids.length}</span>
            </div>
          </div>
          <div className="bt-card">
            <div className="bt-stat">
              <span className="bt-stat-label">Preference System</span>
              <span className="bt-stat-value" style={{ fontSize: "24px" }}>{selectedTender.preferenceSystem}</span>
            </div>
          </div>
        </div>

        {/* Should-Cost Range Bar */}
        <div className="bt-card" style={{ marginBottom: "32px" }}>
          <div className="bt-card-header">
            <div>
              <div className="bt-card-title">Should-Cost Analysis</div>
              <div className="bt-card-subtitle">Based on Historical Municipal Spend + PPI Index</div>
            </div>
            <span className="bt-badge bt-badge-info">AI POWERED</span>
          </div>
          <div style={{ position: "relative", height: "60px", margin: "20px 0" }}>
            {/* Background bar */}
            <div style={{
              position: "absolute",
              top: "20px",
              left: 0,
              right: 0,
              height: "20px",
              background: "var(--bt-bg-tertiary)",
              borderRadius: "10px",
            }} />
            {/* FMV range */}
            <div style={{
              position: "absolute",
              top: "20px",
              left: `${((selectedTender.fmvLow / selectedTender.budgetAmount) * 100).toFixed(0)}%`,
              width: `${(((selectedTender.fmvHigh - selectedTender.fmvLow) / selectedTender.budgetAmount) * 100).toFixed(0)}%`,
              height: "20px",
              background: "rgba(0,212,170,0.2)",
              border: "1px solid rgba(0,212,170,0.4)",
              borderRadius: "10px",
            }} />
            {/* FMV marker */}
            <div style={{
              position: "absolute",
              top: "15px",
              left: `${((selectedTender.fairMarketValue / selectedTender.budgetAmount) * 100).toFixed(0)}%`,
              width: "3px",
              height: "30px",
              background: "var(--bt-accent-primary)",
              borderRadius: "2px",
              transform: "translateX(-50%)",
            }} />
            {/* Bid markers */}
            {compliantBids.map((bid, i) => (
              <div key={bid.id} style={{
                position: "absolute",
                top: "16px",
                left: `${Math.min(100, (bid.priceAmount / selectedTender.budgetAmount) * 100).toFixed(0)}%`,
                width: "12px",
                height: "28px",
                background: bid.riskFlags.length > 0 ? "var(--bt-accent-danger)" : "var(--bt-accent-secondary)",
                borderRadius: "3px",
                transform: "translateX(-50%)",
                opacity: 0.8,
                cursor: "pointer",
              }} title={`${bid.anonymousId}: ${formatCurrency(bid.priceAmount)}`} />
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", fontFamily: "var(--bt-font-mono)", color: "var(--bt-text-muted)" }}>
            <span>R0</span>
            <span>FMV Low: {formatCurrency(selectedTender.fmvLow)}</span>
            <span style={{ color: "var(--bt-accent-primary)", fontWeight: 700 }}>FMV: {formatCurrency(selectedTender.fairMarketValue)}</span>
            <span>FMV High: {formatCurrency(selectedTender.fmvHigh)}</span>
            <span>Budget: {formatCurrency(selectedTender.budgetAmount)}</span>
          </div>
        </div>

        {/* Ranked Bids Table */}
        <div className="bt-card" style={{ marginBottom: "32px", padding: 0, overflow: "hidden" }}>
          <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--bt-border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div className="bt-card-title">Ranked Bids — Compliant</div>
              <div className="bt-card-subtitle">Sorted by total score (Price + B-BBEE preference points)</div>
            </div>
            <span className="bt-badge bt-badge-success">{compliantBids.length} ELIGIBLE</span>
          </div>
          <div className="bt-table-wrap" style={{ border: "none", borderRadius: 0 }}>
            <table className="bt-table">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Bidder</th>
                  <th>Price</th>
                  <th>Price Score</th>
                  <th>B-BBEE</th>
                  <th>Total</th>
                  <th>Compliance</th>
                  <th>Risk</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {compliantBids.map((bid, i) => (
                  <tr key={bid.id}>
                    <td>
                      <span style={{
                        fontFamily: "var(--bt-font-mono)",
                        fontWeight: 800,
                        fontSize: "18px",
                        color: i === 0 ? "var(--bt-accent-primary)" : "var(--bt-text-muted)",
                      }}>
                        #{i + 1}
                      </span>
                    </td>
                    <td>
                      <div style={{ fontWeight: 600, color: "var(--bt-text-primary)" }}>
                        {revealedBids.has(bid.bidderId)
                          ? getBidderName(bid.bidderId)
                          : bid.anonymousId}
                      </div>
                      {revealedBids.has(bid.bidderId) && (
                        <div style={{ fontSize: "11px", fontFamily: "var(--bt-font-mono)", color: "var(--bt-text-muted)" }}>
                          Identity revealed
                        </div>
                      )}
                    </td>
                    <td style={{ fontFamily: "var(--bt-font-mono)", fontWeight: 600 }}>
                      {formatCurrency(bid.priceAmount)}
                    </td>
                    <td>
                      <span style={{ fontFamily: "var(--bt-font-mono)", fontWeight: 700, color: "var(--bt-accent-secondary)" }}>
                        {bid.priceScore.toFixed(1)}
                      </span>
                    </td>
                    <td>
                      <span style={{ fontFamily: "var(--bt-font-mono)", fontWeight: 700, color: "var(--bt-accent-tertiary)" }}>
                        {bid.bbbeeScore}
                      </span>
                    </td>
                    <td>
                      <span style={{
                        fontFamily: "var(--bt-font-mono)",
                        fontWeight: 800,
                        fontSize: "16px",
                        background: i === 0 ? "var(--bt-gradient-primary)" : "none",
                        WebkitBackgroundClip: i === 0 ? "text" : undefined,
                        WebkitTextFillColor: i === 0 ? "transparent" : "var(--bt-text-primary)",
                      }}>
                        {bid.totalScore.toFixed(1)}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                        {getComplianceDot(bid.complianceStatus.sarsTcs)}
                        {getComplianceDot(bid.complianceStatus.cipcBo)}
                        {getComplianceDot(bid.complianceStatus.pepScreen)}
                        {getComplianceDot(bid.complianceStatus.bbbee)}
                      </div>
                    </td>
                    <td>{getRiskBadge(bid)}</td>
                    <td>
                      {i === 0 && !awarded ? (
                        <button className="bt-btn bt-btn-primary bt-btn-sm" onClick={() => handleReveal(bid)}>
                          Approve Award
                        </button>
                      ) : revealedBids.has(bid.bidderId) ? (
                        <span className="bt-badge bt-badge-success">AWARDED</span>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Disqualified */}
        {disqualifiedBids.length > 0 && (
          <div className="bt-card" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--bt-border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div className="bt-card-title">Disqualified Bids</div>
                <div className="bt-card-subtitle">Auto-disqualified by the Compliance Gateway</div>
              </div>
              <span className="bt-badge bt-badge-danger">{disqualifiedBids.length} DISQUALIFIED</span>
            </div>
            <div className="bt-table-wrap" style={{ border: "none", borderRadius: 0 }}>
              <table className="bt-table">
                <thead>
                  <tr>
                    <th>Bidder</th>
                    <th>Price</th>
                    <th>Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {disqualifiedBids.map((bid) => (
                    <tr key={bid.id} style={{ opacity: 0.6 }}>
                      <td style={{ fontWeight: 600 }}>{bid.anonymousId}</td>
                      <td style={{ fontFamily: "var(--bt-font-mono)" }}>{formatCurrency(bid.priceAmount)}</td>
                      <td>
                        {bid.riskFlags.map((f, i) => (
                          <div key={i} style={{ fontSize: "12px", color: "var(--bt-accent-danger)" }}>
                            {f.message}
                          </div>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Award Modal */}
      {showAwardModal && awardingBid && (
        <div style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.7)",
          backdropFilter: "blur(8px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
        }}>
          <div className="bt-card bt-animate-in" style={{ maxWidth: "480px", width: "100%", margin: "20px" }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔓</div>
              <h2 style={{ fontSize: "20px", fontWeight: 800, marginBottom: "8px" }}>
                Confirm Award & Reveal Identity
              </h2>
              <p style={{ color: "var(--bt-text-secondary)", fontSize: "14px", marginBottom: "24px" }}>
                This action is <strong>irreversible</strong> and will be recorded in the audit log. The bidder&apos;s identity will be revealed.
              </p>

              <div style={{
                background: "var(--bt-bg-primary)",
                borderRadius: "var(--bt-radius-md)",
                padding: "16px",
                marginBottom: "24px",
                border: "1px solid var(--bt-border)",
                textAlign: "left",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                  <span className="bt-label">Bidder</span>
                  <span style={{ fontFamily: "var(--bt-font-mono)", fontWeight: 600 }}>{awardingBid.anonymousId}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                  <span className="bt-label">Total Score</span>
                  <span style={{ fontFamily: "var(--bt-font-mono)", fontWeight: 700, color: "var(--bt-accent-primary)" }}>{awardingBid.totalScore.toFixed(1)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span className="bt-label">Price</span>
                  <span style={{ fontFamily: "var(--bt-font-mono)", fontWeight: 600 }}>{formatCurrency(awardingBid.priceAmount)}</span>
                </div>
              </div>

              <div style={{ display: "flex", gap: "12px" }}>
                <button className="bt-btn bt-btn-secondary" style={{ flex: 1 }} onClick={() => setShowAwardModal(false)}>
                  Cancel
                </button>
                <button className="bt-btn bt-btn-primary" style={{ flex: 1 }} onClick={confirmAward}>
                  🔓 Reveal & Award
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
