"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { generateSubmissionHash, generateAnonymousId } from "@/lib/adjudication";

type SubmitStep = "upload" | "verify" | "complete";

export default function SubmitPage() {
  const [step, setStep] = useState<SubmitStep>("upload");
  const [formData, setFormData] = useState({
    tenderRef: "",
    sarsPin: "",
    companyReg: "",
    bbbeeLevel: "",
    proposalFile: null as File | null,
  });
  const [submissionHash, setSubmissionHash] = useState("");
  const [anonymousId, setAnonymousId] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [verificationLogs, setVerificationLogs] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, proposalFile: e.target.files[0] });
    }
  };

  const simulateVerification = async () => {
    setIsProcessing(true);
    setStep("verify");
    const logs = [
      "⏳ Encrypting bidder identity...",
      "✓ Identity hash generated (SHA-256)",
      "⏳ Verifying SARS Tax Compliance Status...",
      "✓ SARS TCS: Compliant",
      "⏳ Querying CIPC Beneficial Ownership Register...",
      "✓ CIPC: No fronting indicators detected",
      "⏳ Running PEP screening on directors...",
      "✓ PEP Screen: Clear",
      "⏳ Validating B-BBEE certificate metadata...",
      "✓ B-BBEE Level verified",
      "⏳ Generating submission hash...",
      "✓ Bid sealed in anonymous vault",
      "✓ Audit log entry created",
      "══════════════════════════════════",
      "✓ SUBMISSION COMPLETE — ALL GATES PASSED",
    ];

    for (let i = 0; i < logs.length; i++) {
      await new Promise((r) => setTimeout(r, 400 + Math.random() * 300));
      setVerificationLogs((prev) => [...prev, logs[i]]);
    }

    const hash = generateSubmissionHash(
      formData.sarsPin + formData.companyReg + Date.now()
    );
    const anonId = generateAnonymousId();
    setSubmissionHash(hash);
    setAnonymousId(anonId);
    setIsProcessing(false);
    setStep("complete");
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
            <li><Link href="/submit" className="bt-nav-link active">Submit Bid</Link></li>
            <li><Link href="/dashboard" className="bt-nav-link">Dashboard</Link></li>
            <li><Link href="/audit" className="bt-nav-link">Audit Log</Link></li>
          </ul>
        </div>
      </nav>

      <div className="bt-container" style={{ maxWidth: "700px", padding: "48px 24px" }}>
        {/* Security banner */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          padding: "12px 16px",
          background: "rgba(0,212,170,0.06)",
          border: "1px solid rgba(0,212,170,0.15)",
          borderRadius: "var(--bt-radius-md)",
          marginBottom: "32px",
          fontSize: "13px",
          fontFamily: "var(--bt-font-mono)",
          color: "var(--bt-accent-primary)",
        }}>
          🔒 Secure Submission Portal — All data encrypted in transit and at rest
        </div>

        <h1 style={{ fontSize: "28px", fontWeight: 800, marginBottom: "8px" }}>
          Anonymous Bid Submission
        </h1>
        <p style={{ color: "var(--bt-text-secondary)", marginBottom: "32px", fontSize: "14px" }}>
          Your identity remains sealed until the adjudication is finalized. You will receive a Submission Hash as proof of submission.
        </p>

        {/* Progress indicator */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "40px" }}>
          {["Upload", "Verify", "Complete"].map((label, i) => {
            const steps: SubmitStep[] = ["upload", "verify", "complete"];
            const isActive = steps.indexOf(step) >= i;
            return (
              <div key={label} style={{ flex: 1 }}>
                <div style={{
                  height: "3px",
                  borderRadius: "2px",
                  background: isActive ? "var(--bt-accent-primary)" : "var(--bt-bg-tertiary)",
                  transition: "background 0.5s ease",
                  marginBottom: "8px",
                }} />
                <span style={{
                  fontSize: "11px",
                  fontFamily: "var(--bt-font-mono)",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  color: isActive ? "var(--bt-accent-primary)" : "var(--bt-text-muted)",
                }}>
                  {label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Step 1: Upload */}
        {step === "upload" && (
          <div className="bt-animate-in">
            <div className="bt-card" style={{ marginBottom: "20px" }}>
              <div className="bt-input-group" style={{ marginBottom: "20px" }}>
                <label className="bt-label">Tender Reference</label>
                <select
                  className="bt-input bt-select"
                  value={formData.tenderRef}
                  onChange={(e) => setFormData({ ...formData, tenderRef: e.target.value })}
                >
                  <option value="">Select tender...</option>
                  <option value="SCM/2026/JHB/0042">SCM/2026/JHB/0042 — Wastewater Treatment Plant</option>
                  <option value="SCM/2026/CPT/0117">SCM/2026/CPT/0117 — IT Hardware Supply</option>
                  <option value="SCM/2026/ETH/0089">SCM/2026/ETH/0089 — Community Library</option>
                </select>
              </div>

              <div className="bt-input-group" style={{ marginBottom: "20px" }}>
                <label className="bt-label">SARS Tax PIN</label>
                <input
                  type="password"
                  className="bt-input"
                  placeholder="Enter your 10-digit SARS PIN"
                  value={formData.sarsPin}
                  onChange={(e) => setFormData({ ...formData, sarsPin: e.target.value })}
                  maxLength={10}
                />
              </div>

              <div className="bt-input-group" style={{ marginBottom: "20px" }}>
                <label className="bt-label">Company Registration Number</label>
                <input
                  type="text"
                  className="bt-input"
                  placeholder="e.g., 2018/045231/07"
                  value={formData.companyReg}
                  onChange={(e) => setFormData({ ...formData, companyReg: e.target.value })}
                />
              </div>

              <div className="bt-input-group" style={{ marginBottom: "20px" }}>
                <label className="bt-label">B-BBEE Level Contributor</label>
                <select
                  className="bt-input bt-select"
                  value={formData.bbbeeLevel}
                  onChange={(e) => setFormData({ ...formData, bbbeeLevel: e.target.value })}
                >
                  <option value="">Select level...</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((l) => (
                    <option key={l} value={l}>Level {l}</option>
                  ))}
                </select>
              </div>

              <div className="bt-input-group">
                <label className="bt-label">Technical Proposal (PDF)</label>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    border: "2px dashed var(--bt-border)",
                    borderRadius: "var(--bt-radius-md)",
                    padding: "32px 20px",
                    textAlign: "center",
                    cursor: "pointer",
                    transition: "var(--bt-transition)",
                    background: formData.proposalFile ? "rgba(0,212,170,0.05)" : "transparent",
                  }}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf"
                    onChange={handleFileChange}
                    style={{ display: "none" }}
                  />
                  {formData.proposalFile ? (
                    <div>
                      <div style={{ fontSize: "24px", marginBottom: "8px" }}>📄</div>
                      <div style={{ fontSize: "14px", fontWeight: 600 }}>{formData.proposalFile.name}</div>
                      <div style={{ fontSize: "12px", color: "var(--bt-text-muted)", marginTop: "4px" }}>
                        {(formData.proposalFile.size / 1024 / 1024).toFixed(2)} MB
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div style={{ fontSize: "24px", marginBottom: "8px" }}>📁</div>
                      <div style={{ fontSize: "14px", color: "var(--bt-text-secondary)" }}>
                        Click to upload or drag & drop
                      </div>
                      <div style={{ fontSize: "12px", color: "var(--bt-text-muted)", marginTop: "4px" }}>
                        PDF only, max 50 MB
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <button
              className="bt-btn bt-btn-primary bt-btn-lg bt-w-full"
              disabled={!formData.tenderRef || !formData.sarsPin || !formData.companyReg || !formData.bbbeeLevel}
              onClick={simulateVerification}
            >
              🔐 Encrypt & Submit Bid
            </button>
          </div>
        )}

        {/* Step 2: Verification */}
        {step === "verify" && (
          <div className="bt-animate-in">
            <div className="bt-card" style={{
              background: "var(--bt-bg-primary)",
              fontFamily: "var(--bt-font-mono)",
              fontSize: "13px",
              lineHeight: 2,
              minHeight: "300px",
            }}>
              <div style={{ color: "var(--bt-text-muted)", marginBottom: "16px" }}>
                {'>'} BetterTender Compliance Gateway v1.0
              </div>
              {verificationLogs.map((log, i) => (
                <div key={i} style={{
                  color: log.startsWith("✓")
                    ? "var(--bt-accent-success)"
                    : log.startsWith("⏳")
                    ? "var(--bt-accent-warning)"
                    : log.startsWith("═")
                    ? "var(--bt-text-muted)"
                    : "var(--bt-text-primary)",
                  fontWeight: log.includes("COMPLETE") ? 700 : 400,
                }}>
                  {log}
                </div>
              ))}
              {isProcessing && (
                <span style={{ color: "var(--bt-accent-primary)", animation: "glow 1s ease infinite" }}>▊</span>
              )}
            </div>
          </div>
        )}

        {/* Step 3: Complete */}
        {step === "complete" && (
          <div className="bt-animate-in">
            <div className="bt-card" style={{ textAlign: "center", padding: "48px 28px" }}>
              <div style={{
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                background: "rgba(16,185,129,0.15)",
                border: "2px solid rgba(16,185,129,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                margin: "0 auto 20px",
              }}>
                ✓
              </div>

              <h2 style={{ fontSize: "22px", fontWeight: 800, marginBottom: "8px" }}>
                Bid Successfully Sealed
              </h2>
              <p style={{ color: "var(--bt-text-secondary)", fontSize: "14px", marginBottom: "28px" }}>
                Your identity has been encrypted and your bid is now in the anonymous vault.
              </p>

              <div style={{
                background: "var(--bt-bg-primary)",
                borderRadius: "var(--bt-radius-md)",
                padding: "20px",
                marginBottom: "20px",
                border: "1px solid var(--bt-border)",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                  <span className="bt-label">Anonymous ID</span>
                  <span style={{ fontFamily: "var(--bt-font-mono)", fontWeight: 700, color: "var(--bt-accent-primary)" }}>
                    {anonymousId}
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                  <span className="bt-label">Submission Hash</span>
                  <span style={{ fontFamily: "var(--bt-font-mono)", fontWeight: 600, color: "var(--bt-text-secondary)" }}>
                    {submissionHash}
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span className="bt-label">Timestamp</span>
                  <span style={{ fontFamily: "var(--bt-font-mono)", fontSize: "12px", color: "var(--bt-text-secondary)" }}>
                    {new Date().toISOString()}
                  </span>
                </div>
              </div>

              <div style={{
                padding: "12px 16px",
                background: "rgba(245,158,11,0.08)",
                border: "1px solid rgba(245,158,11,0.2)",
                borderRadius: "var(--bt-radius-md)",
                fontSize: "12px",
                color: "var(--bt-accent-warning)",
                fontFamily: "var(--bt-font-mono)",
                marginBottom: "24px",
              }}>
                ⚠️ Save your Submission Hash — this is your only proof of submission.
              </div>

              <Link href="/dashboard" className="bt-btn bt-btn-secondary">
                View Adjudication Dashboard →
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
