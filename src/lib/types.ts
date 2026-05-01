/* ============================================
   BetterTender — Core Type Definitions
   ============================================ */

export interface Tender {
  id: string;
  reference: string;
  title: string;
  description: string;
  department: string;
  municipality: string;
  budgetAmount: number;
  fairMarketValue: number;
  fmvLow: number;
  fmvHigh: number;
  closingDate: string;
  status: "open" | "closed" | "evaluating" | "awarded" | "cancelled";
  preferenceSystem: "80/20" | "90/10";
  createdAt: string;
  category: string;
}

export interface Bidder {
  id: string;
  submissionHash: string;
  anonymousId: string; // e.g., "Bidder #7A2"
  companyName: string; // Hidden until award
  registrationNumber: string;
  taxPin: string;
  bbbeeLevelContributor: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  bbbeeVerified: boolean;
  taxCompliant: boolean;
  cipcVerified: boolean;
  pepFlagged: boolean;
  directors: Director[];
}

export interface Director {
  name: string;
  idNumber: string;
  isPep: boolean;
}

export interface Bid {
  id: string;
  tenderId: string;
  bidderId: string;
  anonymousId: string;
  priceAmount: number;
  priceScore: number;
  bbbeeScore: number;
  totalScore: number;
  technicalProposalUrl: string;
  riskFlags: RiskFlag[];
  complianceStatus: ComplianceStatus;
  submittedAt: string;
  status: "submitted" | "evaluating" | "compliant" | "disqualified" | "awarded";
}

export interface RiskFlag {
  type: "fiscal_leakage_high" | "fiscal_leakage_low" | "pep_exposure" | "fronting_risk" | "tax_noncompliant";
  severity: "low" | "medium" | "high" | "critical";
  message: string;
}

export interface ComplianceStatus {
  sarsTcs: "verified" | "pending" | "non_compliant";
  cipcBo: "verified" | "pending" | "flagged";
  pepScreen: "clear" | "flagged";
  bbbee: "verified" | "pending" | "invalid";
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  action: string;
  userId: string;
  userRole: string;
  details: string;
  ipAddress: string;
  entityType: "tender" | "bid" | "bidder" | "system";
  entityId: string;
}

export interface ShouldCostResult {
  estimatedCost: number;
  lowerBound: number;
  upperBound: number;
  confidence: number;
  methodology: string;
  dataPoints: number;
  ppiIndex: number;
}

export interface AdjudicationResult {
  tenderId: string;
  rankedBids: RankedBid[];
  adjudicatedAt: string;
  methodology: string;
}

export interface RankedBid {
  rank: number;
  bidId: string;
  anonymousId: string;
  priceScore: number;
  bbbeeScore: number;
  totalScore: number;
  riskFlags: RiskFlag[];
  recommended: boolean;
}
