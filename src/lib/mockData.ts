/* ============================================
   BetterTender — Mock Data Store
   Simulates Supabase data for the demo
   ============================================ */

import {
  Tender,
  Bidder,
  Bid,
  AuditLogEntry,
  RiskFlag,
} from "./types";

// ── Tenders ──────────────────────────────────

export const mockTenders: Tender[] = [
  {
    id: "t-001",
    reference: "SCM/2026/JHB/0042",
    title: "Refurbishment of Wastewater Treatment Plant — Phase 2",
    description:
      "Complete mechanical and electrical refurbishment of the secondary clarifiers, including replacement of all rotating equipment, SCADA integration, and commissioning.",
    department: "Water & Sanitation",
    municipality: "City of Johannesburg",
    budgetAmount: 45000000,
    fairMarketValue: 42500000,
    fmvLow: 34000000,
    fmvHigh: 51000000,
    closingDate: "2026-05-15",
    status: "evaluating",
    preferenceSystem: "90/10",
    createdAt: "2026-04-01",
    category: "Infrastructure",
  },
  {
    id: "t-002",
    reference: "SCM/2026/CPT/0117",
    title: "Supply of IT Hardware for Municipal Offices",
    description:
      "Procurement of 850 desktop workstations, 120 laptops, networking equipment, and 3-year maintenance contracts for the City of Cape Town municipal offices.",
    department: "ICT Services",
    municipality: "City of Cape Town",
    budgetAmount: 12000000,
    fairMarketValue: 11200000,
    fmvLow: 8960000,
    fmvHigh: 13440000,
    closingDate: "2026-05-20",
    status: "evaluating",
    preferenceSystem: "80/20",
    createdAt: "2026-04-05",
    category: "Technology",
  },
  {
    id: "t-003",
    reference: "SCM/2026/ETH/0089",
    title: "Construction of Community Library — Ward 34",
    description:
      "Design and construction of a 1,200m² community library including furniture, ICT infrastructure, solar PV installation, and landscaping.",
    department: "Community Services",
    municipality: "eThekwini Metropolitan",
    budgetAmount: 28000000,
    fairMarketValue: 26000000,
    fmvLow: 20800000,
    fmvHigh: 31200000,
    closingDate: "2026-06-01",
    status: "open",
    preferenceSystem: "90/10",
    createdAt: "2026-04-10",
    category: "Construction",
  },
];

// ── Bidders (Vault — identity hidden until award) ──

export const mockBidders: Bidder[] = [
  {
    id: "b-001",
    submissionHash: "a7f3e2d1c9b8...",
    anonymousId: "Bidder #7A2",
    companyName: "Umkhonto Engineering (Pty) Ltd",
    registrationNumber: "2018/045231/07",
    taxPin: "9847352618",
    bbbeeLevelContributor: 1,
    bbbeeVerified: true,
    taxCompliant: true,
    cipcVerified: true,
    pepFlagged: false,
    directors: [
      { name: "Thabo Molefe", idNumber: "850612****087", isPep: false },
      { name: "Lindiwe Dlamini", idNumber: "880304****082", isPep: false },
    ],
  },
  {
    id: "b-002",
    submissionHash: "c4d5e6f7a8b9...",
    anonymousId: "Bidder #3F9",
    companyName: "Cape Meridian Solutions CC",
    registrationNumber: "2020/118742/23",
    taxPin: "7621849305",
    bbbeeLevelContributor: 3,
    bbbeeVerified: true,
    taxCompliant: true,
    cipcVerified: true,
    pepFlagged: false,
    directors: [
      { name: "Johan van der Merwe", idNumber: "790215****089", isPep: false },
    ],
  },
  {
    id: "b-003",
    submissionHash: "e8f9a0b1c2d3...",
    anonymousId: "Bidder #1K6",
    companyName: "Vukani Construction Group",
    registrationNumber: "2015/097654/07",
    taxPin: "3158274960",
    bbbeeLevelContributor: 2,
    bbbeeVerified: true,
    taxCompliant: false,
    cipcVerified: true,
    pepFlagged: true,
    directors: [
      { name: "Sipho Ndaba", idNumber: "770908****085", isPep: true },
      { name: "Grace Mokoena", idNumber: "820117****086", isPep: false },
    ],
  },
  {
    id: "b-004",
    submissionHash: "f1a2b3c4d5e6...",
    anonymousId: "Bidder #9D4",
    companyName: "Pinnacle IT Services",
    registrationNumber: "2019/203847/07",
    taxPin: "5839172640",
    bbbeeLevelContributor: 4,
    bbbeeVerified: true,
    taxCompliant: true,
    cipcVerified: true,
    pepFlagged: false,
    directors: [
      { name: "Priya Naidoo", idNumber: "900523****080", isPep: false },
    ],
  },
  {
    id: "b-005",
    submissionHash: "g7h8i9j0k1l2...",
    anonymousId: "Bidder #5B8",
    companyName: "Tshwane Civils Engineering",
    registrationNumber: "2017/156789/07",
    taxPin: "4172058391",
    bbbeeLevelContributor: 1,
    bbbeeVerified: true,
    taxCompliant: true,
    cipcVerified: true,
    pepFlagged: false,
    directors: [
      { name: "Mpho Khumalo", idNumber: "830716****083", isPep: false },
      { name: "David Botha", idNumber: "810205****088", isPep: false },
    ],
  },
];

// ── Bids (linked to tender t-001) ──

export const mockBids: Bid[] = [
  {
    id: "bid-001",
    tenderId: "t-001",
    bidderId: "b-001",
    anonymousId: "Bidder #7A2",
    priceAmount: 41200000,
    priceScore: 77.6,
    bbbeeScore: 10,
    totalScore: 87.6,
    technicalProposalUrl: "/proposals/bid-001.pdf",
    riskFlags: [],
    complianceStatus: {
      sarsTcs: "verified",
      cipcBo: "verified",
      pepScreen: "clear",
      bbbee: "verified",
    },
    submittedAt: "2026-04-28T10:32:00Z",
    status: "compliant",
  },
  {
    id: "bid-002",
    tenderId: "t-001",
    bidderId: "b-003",
    anonymousId: "Bidder #1K6",
    priceAmount: 38500000,
    priceScore: 90.0,
    bbbeeScore: 9,
    totalScore: 99.0,
    technicalProposalUrl: "/proposals/bid-002.pdf",
    riskFlags: [
      {
        type: "pep_exposure",
        severity: "high",
        message: "Director Sipho Ndaba flagged as Politically Exposed Person",
      },
      {
        type: "tax_noncompliant",
        severity: "critical",
        message: "SARS Tax Compliance Status: Non-Compliant",
      },
    ],
    complianceStatus: {
      sarsTcs: "non_compliant",
      cipcBo: "verified",
      pepScreen: "flagged",
      bbbee: "verified",
    },
    submittedAt: "2026-04-28T14:18:00Z",
    status: "disqualified",
  },
  {
    id: "bid-003",
    tenderId: "t-001",
    bidderId: "b-005",
    anonymousId: "Bidder #5B8",
    priceAmount: 39800000,
    priceScore: 84.4,
    bbbeeScore: 10,
    totalScore: 94.4,
    technicalProposalUrl: "/proposals/bid-003.pdf",
    riskFlags: [],
    complianceStatus: {
      sarsTcs: "verified",
      cipcBo: "verified",
      pepScreen: "clear",
      bbbee: "verified",
    },
    submittedAt: "2026-04-29T08:05:00Z",
    status: "compliant",
  },
  {
    id: "bid-004",
    tenderId: "t-001",
    bidderId: "b-002",
    anonymousId: "Bidder #3F9",
    priceAmount: 58000000,
    priceScore: 45.2,
    bbbeeScore: 7,
    totalScore: 52.2,
    technicalProposalUrl: "/proposals/bid-004.pdf",
    riskFlags: [
      {
        type: "fiscal_leakage_high",
        severity: "high",
        message:
          "Bid exceeds Should-Cost upper bound by 36.5%. High Risk: Fiscal Leakage.",
      },
    ],
    complianceStatus: {
      sarsTcs: "verified",
      cipcBo: "verified",
      pepScreen: "clear",
      bbbee: "verified",
    },
    submittedAt: "2026-04-27T16:42:00Z",
    status: "compliant",
  },
  {
    id: "bid-005",
    tenderId: "t-002",
    bidderId: "b-004",
    anonymousId: "Bidder #9D4",
    priceAmount: 11500000,
    priceScore: 82.0,
    bbbeeScore: 14,
    totalScore: 96.0,
    technicalProposalUrl: "/proposals/bid-005.pdf",
    riskFlags: [],
    complianceStatus: {
      sarsTcs: "verified",
      cipcBo: "verified",
      pepScreen: "clear",
      bbbee: "verified",
    },
    submittedAt: "2026-04-29T11:20:00Z",
    status: "compliant",
  },
];

// ── Audit Log ──

export const mockAuditLog: AuditLogEntry[] = [
  {
    id: "log-001",
    timestamp: "2026-04-29T15:30:00Z",
    action: "TENDER_CREATED",
    userId: "admin-001",
    userRole: "SCM Manager",
    details: "Created tender SCM/2026/JHB/0042",
    ipAddress: "102.134.xx.xx",
    entityType: "tender",
    entityId: "t-001",
  },
  {
    id: "log-002",
    timestamp: "2026-04-28T10:32:00Z",
    action: "BID_SUBMITTED",
    userId: "system",
    userRole: "System",
    details: "Anonymous bid received. Hash: a7f3e2d1c9b8...",
    ipAddress: "—",
    entityType: "bid",
    entityId: "bid-001",
  },
  {
    id: "log-003",
    timestamp: "2026-04-28T14:18:00Z",
    action: "COMPLIANCE_FAILED",
    userId: "system",
    userRole: "System",
    details:
      "Bidder #1K6 failed SARS TCS verification. Bid auto-disqualified.",
    ipAddress: "—",
    entityType: "bid",
    entityId: "bid-002",
  },
  {
    id: "log-004",
    timestamp: "2026-04-29T08:05:00Z",
    action: "BID_SUBMITTED",
    userId: "system",
    userRole: "System",
    details: "Anonymous bid received. Hash: g7h8i9j0k1l2...",
    ipAddress: "—",
    entityType: "bid",
    entityId: "bid-003",
  },
  {
    id: "log-005",
    timestamp: "2026-04-29T09:00:00Z",
    action: "ADJUDICATION_RUN",
    userId: "system",
    userRole: "System",
    details:
      "Algorithmic adjudication completed for SCM/2026/JHB/0042. 4 bids scored.",
    ipAddress: "—",
    entityType: "tender",
    entityId: "t-001",
  },
  {
    id: "log-006",
    timestamp: "2026-04-29T09:01:00Z",
    action: "RISK_FLAG_RAISED",
    userId: "system",
    userRole: "AI Engine",
    details:
      "Bidder #3F9 flagged for fiscal leakage — bid 36.5% above FMV upper bound.",
    ipAddress: "—",
    entityType: "bid",
    entityId: "bid-004",
  },
];

// ── Helper Functions ──

export function getTenderById(id: string): Tender | undefined {
  return mockTenders.find((t) => t.id === id);
}

export function getBidsForTender(tenderId: string): Bid[] {
  return mockBids.filter((b) => b.tenderId === tenderId);
}

export function getBidderById(id: string): Bidder | undefined {
  return mockBidders.find((b) => b.id === id);
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-ZA", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
