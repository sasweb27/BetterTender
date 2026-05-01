"use client";

import { useState } from "react";
import Link from "next/link";
import { mockAuditLog } from "@/lib/mockData";

export default function AuditPage() {
  const [filter, setFilter] = useState("all");

  const filteredLogs = filter === "all"
    ? mockAuditLog
    : mockAuditLog.filter((l) => l.entityType === filter);

  const getActionBadge = (action: string) => {
    const map: Record<string, { cls: string; label: string }> = {
      TENDER_CREATED: { cls: "bt-badge-info", label: "CREATED" },
      BID_SUBMITTED: { cls: "bt-badge-success", label: "SUBMITTED" },
      COMPLIANCE_FAILED: { cls: "bt-badge-danger", label: "FAILED" },
      ADJUDICATION_RUN: { cls: "bt-badge-info", label: "ADJUDICATED" },
      RISK_FLAG_RAISED: { cls: "bt-badge-warning", label: "RISK FLAG" },
    };
    const entry = map[action] || { cls: "bt-badge-neutral", label: action };
    return <span className={`bt-badge ${entry.cls}`}>{entry.label}</span>;
  };

  return (
    <div className="bt-page">
      <nav className="bt-nav">
        <div className="bt-nav-inner">
          <Link href="/" className="bt-nav-logo">
            <div className="bt-nav-logo-icon">BT</div>
            <span>BetterTender</span>
          </Link>
          <ul className="bt-nav-links">
            <li><Link href="/submit" className="bt-nav-link">Submit Bid</Link></li>
            <li><Link href="/dashboard" className="bt-nav-link">Dashboard</Link></li>
            <li><Link href="/audit" className="bt-nav-link active">Audit Log</Link></li>
          </ul>
        </div>
      </nav>

      <div className="bt-container" style={{ padding: "32px 24px" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "32px", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <h1 style={{ fontSize: "26px", fontWeight: 800, marginBottom: "6px" }}>
              Immutable Audit Trail
            </h1>
            <p style={{ color: "var(--bt-text-muted)", fontSize: "13px", fontFamily: "var(--bt-font-mono)" }}>
              Append-only log — Every action recorded for AG review
            </p>
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            {["all", "tender", "bid", "system"].map((f) => (
              <button
                key={f}
                className={`bt-btn bt-btn-sm ${filter === f ? "bt-btn-primary" : "bt-btn-secondary"}`}
                onClick={() => setFilter(f)}
              >
                {f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Security notice */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          padding: "12px 16px",
          background: "rgba(139,92,246,0.06)",
          border: "1px solid rgba(139,92,246,0.15)",
          borderRadius: "var(--bt-radius-md)",
          marginBottom: "24px",
          fontSize: "13px",
          fontFamily: "var(--bt-font-mono)",
          color: "var(--bt-accent-tertiary)",
        }}>
          🛡️ This log is cryptographically signed and tamper-evident. Records cannot be edited or deleted.
        </div>

        {/* Log entries */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          {filteredLogs.map((entry, i) => (
            <div
              key={entry.id}
              className="bt-animate-in"
              style={{
                animationDelay: `${i * 60}ms`,
                display: "grid",
                gridTemplateColumns: "180px 120px 1fr auto",
                gap: "16px",
                alignItems: "center",
                padding: "16px 20px",
                background: i % 2 === 0 ? "var(--bt-bg-secondary)" : "transparent",
                borderRadius: "var(--bt-radius-sm)",
                fontSize: "13px",
              }}
            >
              <div style={{ fontFamily: "var(--bt-font-mono)", color: "var(--bt-text-muted)", fontSize: "12px" }}>
                {new Date(entry.timestamp).toLocaleString("en-ZA")}
              </div>
              <div>{getActionBadge(entry.action)}</div>
              <div>
                <span style={{ color: "var(--bt-text-primary)", fontWeight: 500 }}>{entry.details}</span>
              </div>
              <div style={{ fontFamily: "var(--bt-font-mono)", fontSize: "11px", color: "var(--bt-text-muted)" }}>
                {entry.userRole}
              </div>
            </div>
          ))}
        </div>

        {/* Export */}
        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <button className="bt-btn bt-btn-secondary">
            📥 Export Full Audit Trail (CSV)
          </button>
        </div>
      </div>
    </div>
  );
}
