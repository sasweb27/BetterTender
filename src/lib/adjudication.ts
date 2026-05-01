/* ============================================
   BetterTender — Adjudication Engine
   Implements 80/20 and 90/10 preference point
   systems per the 2026 Procurement Regulations
   ============================================ */

import { Bid, RiskFlag, ShouldCostResult, Tender } from "./types";

/**
 * Calculate price score using the statutory formula:
 * Ps = X × (1 - (Pt - Pmin) / Pmin)
 * Where X = 80 (for 80/20) or 90 (for 90/10)
 */
export function calculatePriceScore(
  bidPrice: number,
  minPrice: number,
  preferenceSystem: "80/20" | "90/10"
): number {
  const X = preferenceSystem === "80/20" ? 80 : 90;
  if (minPrice <= 0) return 0;
  const score = X * (1 - (bidPrice - minPrice) / minPrice);
  return Math.max(0, Math.min(X, Math.round(score * 100) / 100));
}

/**
 * Calculate B-BBEE preference points based on level
 * 80/20: max 20 points | 90/10: max 10 points
 */
export function calculateBBBEEScore(
  level: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8,
  preferenceSystem: "80/20" | "90/10"
): number {
  const tables: Record<string, Record<number, number>> = {
    "80/20": { 1: 20, 2: 18, 3: 14, 4: 12, 5: 8, 6: 6, 7: 4, 8: 2 },
    "90/10": { 1: 10, 2: 9, 3: 7, 4: 6, 5: 4, 6: 3, 7: 2, 8: 1 },
  };
  return tables[preferenceSystem][level] ?? 0;
}

/**
 * Evaluate should-cost deviation and generate risk flags
 */
export function evaluateShouldCost(
  bidPrice: number,
  shouldCost: ShouldCostResult
): RiskFlag[] {
  const flags: RiskFlag[] = [];
  const deviationPercent =
    ((bidPrice - shouldCost.estimatedCost) / shouldCost.estimatedCost) * 100;

  if (bidPrice > shouldCost.upperBound) {
    const overPercent = (
      ((bidPrice - shouldCost.upperBound) / shouldCost.upperBound) *
      100
    ).toFixed(1);
    flags.push({
      type: "fiscal_leakage_high",
      severity: deviationPercent > 30 ? "critical" : "high",
      message: `Bid exceeds Should-Cost upper bound by ${overPercent}%. High Risk: Fiscal Leakage.`,
    });
  }

  if (bidPrice < shouldCost.lowerBound) {
    const underPercent = (
      ((shouldCost.lowerBound - bidPrice) / shouldCost.lowerBound) *
      100
    ).toFixed(1);
    flags.push({
      type: "fiscal_leakage_low",
      severity: "high",
      message: `Bid is ${underPercent}% below Should-Cost lower bound. Risk: Predatory pricing / inability to deliver.`,
    });
  }

  return flags;
}

/**
 * Run full adjudication on a set of bids for a tender
 */
export function runAdjudication(
  tender: Tender,
  bids: Bid[]
): Bid[] {
  // Only score compliant bids
  const eligibleBids = bids.filter(
    (b) => b.status !== "disqualified"
  );

  if (eligibleBids.length === 0) return bids;

  // Find minimum price among eligible bids
  const minPrice = Math.min(...eligibleBids.map((b) => b.priceAmount));

  // Score each eligible bid
  const scoredBids = eligibleBids.map((bid) => {
    const priceScore = calculatePriceScore(
      bid.priceAmount,
      minPrice,
      tender.preferenceSystem
    );

    // Should-cost evaluation
    const shouldCostFlags = evaluateShouldCost(bid.priceAmount, {
      estimatedCost: tender.fairMarketValue,
      lowerBound: tender.fmvLow,
      upperBound: tender.fmvHigh,
      confidence: 0.85,
      methodology: "Historical municipal spend + PPI adjustment",
      dataPoints: 47,
      ppiIndex: 108.3,
    });

    const existingFlags = bid.riskFlags.filter(
      (f) =>
        f.type !== "fiscal_leakage_high" && f.type !== "fiscal_leakage_low"
    );

    return {
      ...bid,
      priceScore,
      totalScore: priceScore + bid.bbbeeScore,
      riskFlags: [...existingFlags, ...shouldCostFlags],
      status: bid.status as Bid["status"],
    };
  });

  // Sort by total score descending
  scoredBids.sort((a, b) => b.totalScore - a.totalScore);

  // Merge back disqualified bids at the bottom
  const disqualified = bids.filter((b) => b.status === "disqualified");
  return [...scoredBids, ...disqualified];
}

/**
 * Generate anonymous ID for a bidder
 */
export function generateAnonymousId(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const nums = "0123456789";
  const letter = chars[Math.floor(Math.random() * chars.length)];
  const digit1 = nums[Math.floor(Math.random() * nums.length)];
  const digit2 = nums[Math.floor(Math.random() * nums.length)];
  return `Bidder #${digit1}${letter}${digit2}`;
}

/**
 * Generate submission hash (SHA-256 simulation for demo)
 */
export function generateSubmissionHash(input: string): string {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    const char = input.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  const hex = Math.abs(hash).toString(16).padStart(8, "0");
  return `${hex.slice(0, 4)}${hex.slice(4, 8)}...`;
}
