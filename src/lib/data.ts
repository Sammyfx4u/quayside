/**
 * Quayside — shared mock data layer.
 *
 * One golden path, everywhere:
 *   Container  CMAU-9920147 · CMA CGM Jacques · Busan → Rotterdam (RWG)
 *   Dispute    DIS-00848 · Weight Mismatch · $18,400 · 87% confidence
 *   Operator   Elon Musk · Operations Lead · e.musk@quayside.io
 *
 * Swap this file for real API calls when the backend lands.
 */

export type ContainerStatus =
  | "In Transit"
  | "At Port"
  | "Cleared"
  | "Delayed"
  | "Exception";

export interface Container {
  id: string;
  vessel: string;
  origin: string;
  destination: string;
  carrier: string;
  status: ContainerStatus;
  eta: string;
  dwell: string;
}

export const GOLDEN_CONTAINER_ID = "CMAU-9920147";
export const GOLDEN_DISPUTE_ID = "DIS-00848";

export const currentUser = {
  name: "Elon Musk",
  initials: "EM",
  role: "Operations Lead",
  email: "e.musk@quayside.io",
  timezone: "GMT-6 — Austin",
};

export const containers: Container[] = [
  { id: "MSCU-7741203", vessel: "MSC Ambition", origin: "Shanghai", destination: "Rotterdam", carrier: "MSC", status: "In Transit", eta: "12 Jun", dwell: "2d 4h" },
  { id: "HLCU-3382911", vessel: "Madrid Express", origin: "Singapore", destination: "Hamburg", carrier: "Hapag-Lloyd", status: "At Port", eta: "09 Jun", dwell: "0d 6h" },
  { id: "CMAU-9920147", vessel: "CMA CGM Jacques", origin: "Busan", destination: "Rotterdam", carrier: "CMA CGM", status: "Delayed", eta: "15 Jun", dwell: "4d 1h" },
  { id: "OOLU-1145820", vessel: "OOCL Hong Kong", origin: "Ningbo", destination: "Antwerp", carrier: "OOCL", status: "In Transit", eta: "18 Jun", dwell: "1d 9h" },
  { id: "MAEU-5567290", vessel: "Maersk Sealand", origin: "Qingdao", destination: "Felixstowe", carrier: "Maersk", status: "Cleared", eta: "05 Jun", dwell: "0d 2h" },
  { id: "EISU-8830471", vessel: "Ever Given", origin: "Yantian", destination: "Le Havre", carrier: "Evergreen", status: "Exception", eta: "22 Jun", dwell: "6d 3h" },
  { id: "YMLU-2204918", vessel: "YM Wisdom", origin: "Kaohsiung", destination: "Rotterdam", carrier: "Yang Ming", status: "In Transit", eta: "19 Jun", dwell: "3d 7h" },
  { id: "COSU-6618305", vessel: "COSCO Universe", origin: "Tianjin", destination: "Hamburg", carrier: "COSCO", status: "At Port", eta: "11 Jun", dwell: "0d 9h" },
  { id: "HMMU-4471098", vessel: "HMM Algeciras", origin: "Busan", destination: "Rotterdam", carrier: "HMM", status: "In Transit", eta: "21 Jun", dwell: "2d 1h" },
  { id: "ONEU-7752340", vessel: "ONE Stork", origin: "Laem Chabang", destination: "Antwerp", carrier: "ONE", status: "Cleared", eta: "07 Jun", dwell: "0d 4h" },
  { id: "ZIMU-3309876", vessel: "ZIM Integrated", origin: "Xiamen", destination: "Felixstowe", carrier: "ZIM", status: "Delayed", eta: "24 Jun", dwell: "5d 2h" },
  { id: "MSCU-3320877", vessel: "MSC Aurora", origin: "Singapore", destination: "Los Angeles", carrier: "MSC", status: "Delayed", eta: "21 Jun", dwell: "3d 2h" },
];

export const dashboardStats = {
  activeContainers: 1284,
  activeContainersDelta: "+3.2%",
  openDisputes: 17,
  openDisputesDelta: "-2 today",
  onTimeDelivery: 94.7,
  avgDwellDays: 2.4,
};

/* ---------------------------------- Disputes --------------------------------- */

export type DisputeSeverity = "Critical" | "High" | "Medium" | "Low";
export type DisputeStatus = "New" | "Under Review" | "Filed" | "Resolved";

export interface Dispute {
  id: string;
  containerId: string;
  carrier: string;
  issue: string;
  severity: DisputeSeverity;
  status: DisputeStatus;
  amountAtStake: number;
  age: string;
  port: string;
  etaDeviation: string;
}

export const disputes: Dispute[] = [
  { id: "DIS-00848", containerId: "CMAU-9920147", carrier: "CMA CGM", issue: "Weight Mismatch", severity: "Critical", status: "Under Review", amountAtStake: 18400, age: "2h ago", port: "Rotterdam (NLRTM)", etaDeviation: "+4h 12m" },
  { id: "DIS-00849", containerId: "HLCU-3382911", carrier: "Hapag-Lloyd", issue: "Missing BOL", severity: "High", status: "Under Review", amountAtStake: 8950, age: "4h ago", port: "Hamburg (DEHAM)", etaDeviation: "+1h 05m" },
  { id: "DIS-00845", containerId: "ZIMU-3309876", carrier: "ZIM", issue: "Late Arrival Claim", severity: "High", status: "New", amountAtStake: 21300, age: "Yesterday", port: "Felixstowe (GBFXT)", etaDeviation: "+2d 6h" },
  { id: "DIS-00843", containerId: "ONEU-7752340", carrier: "ONE", issue: "BOL Amendment", severity: "Medium", status: "Filed", amountAtStake: 9200, age: "Yesterday", port: "Antwerp (BEANR)", etaDeviation: "+0h 40m" },
  { id: "DIS-00840", containerId: "EISU-8830471", carrier: "Evergreen", issue: "Customs Hold", severity: "Medium", status: "Under Review", amountAtStake: 14800, age: "2d ago", port: "Le Havre (FRLEH)", etaDeviation: "+3d 1h" },
  { id: "DIS-00837", containerId: "COSU-6618305", carrier: "COSCO", issue: "Port Congestion Fee", severity: "Medium", status: "New", amountAtStake: 6750, age: "3d ago", port: "Hamburg (DEHAM)", etaDeviation: "+0h 55m" },
  { id: "DIS-00834", containerId: "YMLU-2204918", carrier: "Yang Ming", issue: "VGM Mismatch", severity: "Low", status: "Filed", amountAtStake: 4100, age: "4d ago", port: "Rotterdam (NLRTM)", etaDeviation: "+0h 20m" },
];

export const disputeCounts = { all: 24, new: 7, inReview: 11, filed: 4, resolved: 2 };

export interface TimelineEvent {
  actor: string;
  kind: "agent" | "carrier" | "operator";
  time: string;
  text: string;
  highlight?: boolean;
}

export const goldenDisputeTimeline: TimelineEvent[] = [
  { actor: "Agent · PortScanner", kind: "agent", time: "09:14 · Jun 11", text: "Container flagged from ledger reconciliation — dwell anomaly at Rotterdam World Gateway." },
  { actor: "Agent · DocExtractor", kind: "agent", time: "09:15 · Jun 11", text: "Discrepancy detected: BOL weight mismatch — 2,400kg amended vs 2,100kg declared.", highlight: true },
  { actor: "Carrier · CMA CGM", kind: "carrier", time: "11:42 · Jun 11", text: "Submitted amended Bill of Lading with corrected gross weight." },
  { actor: "Operator · E. Musk", kind: "operator", time: "14:08 · Jun 11", text: "Assigned for review. Requested AI resolution recommendation." },
  { actor: "Agent · ResolutionEngine", kind: "agent", time: "14:11 · Jun 11", text: "Resolution recommendation generated with 87% confidence." },
];

export const goldenRecommendation = {
  action: "Accept Carrier Amendment",
  confidence: 87,
  rationale: [
    "Amended BOL weight aligns with verified VGM certificate (2,400kg).",
    "Carrier submission within 6-hour SLA window for amendments (4h 51m).",
    "Discrepancy magnitude (300kg) below escalation threshold of 500kg.",
    "CMA CGM holds a 97.6% amendment accuracy record.",
  ],
};

export const goldenDocuments = [
  { name: "Amended_BOL_CMAU9920147.pdf", meta: "PDF · 248 KB · CMA CGM" },
  { name: "Weight_Certificate_VGM.pdf", meta: "PDF · 132 KB · Verified VGM" },
  { name: "GPS_Gate_Receipt_RWG.pdf", meta: "PDF · 96 KB · RWG Terminal" },
  { name: "SLA_Compliance_Report.pdf", meta: "PDF · 74 KB · Quayside AI" },
];

export const comparableCases = [
  { id: "DIS-00712", issue: "Weight mismatch", outcome: "Resolved", match: "94%" },
  { id: "DIS-00689", issue: "BOL amendment", outcome: "Resolved", match: "91%" },
  { id: "DIS-00604", issue: "VGM discrepancy", outcome: "Resolved", match: "88%" },
];

export interface EvidenceStep {
  step: number;
  title: string;
  file?: string;
  fileMeta?: string;
  detail?: string;
  badge?: string;
  mono?: string;
  table?: { clause: string; required: string; actual: string; status: string }[];
}

export const evidenceSteps: EvidenceStep[] = [
  {
    step: 1,
    title: "BOL Document Extraction",
    file: "Amended_BOL_CMAU9920147.pdf",
    fileMeta: "248 KB · CMA CGM",
    detail: "Extracted weight: 2,400kg — Declared weight on original BOL: 2,100kg. Variance: +300kg.",
  },
  {
    step: 2,
    title: "VGM Weight Certificate Cross-Reference",
    file: "Weight_Certificate_VGM.pdf",
    fileMeta: "132 KB · Verified VGM",
    badge: "Verified Match",
  },
  {
    step: 3,
    title: "GPS Gate Receipt Timestamp",
    file: "GPS_Gate_Receipt_RWG.pdf",
    fileMeta: "96 KB · RWG Terminal",
    mono: "Gate-In: 14:09 UTC · Terminal: Rotterdam World Gateway\nCarrier ETA: 09:57 UTC · Deviation: +4h 12m",
  },
  {
    step: 4,
    title: "Carrier SLA Compliance Check",
    table: [
      { clause: "Amendment Window", required: "6h", actual: "4h 51m", status: "Met" },
      { clause: "Weight Tolerance", required: "±500kg", actual: "300kg", status: "Within Threshold" },
    ],
  },
];

/* ------------------------------- Agent activity ------------------------------ */

export interface AgentLogLine {
  agent: string;
  text: string;
  ok?: boolean;
  highlight?: boolean;
}

export const agentLogScript: AgentLogLine[] = [
  { agent: "PortScanner", text: "Scanning Rotterdam World Gateway… 847 containers indexed." },
  { agent: "DocExtractor", text: "Extracting contract clauses from BOL CMAU9920147.pdf…" },
  { agent: "DocExtractor", text: "Weight discrepancy detected: 2,400kg amended vs 2,100kg declared.", ok: true },
  { agent: "DisputeEngine", text: "Auto-initiating dispute DIS-00848 for container CMAU-9920147." },
  { agent: "GPSVerifier", text: "Cross-referencing gate receipt timestamp vs carrier ETA log…" },
  { agent: "GPSVerifier", text: "Gate-in confirmed 14:09 UTC. Carrier ETA deviation: +4h 12m.", ok: true },
  { agent: "CarrierComms", text: "Drafting amendment request to CMA CGM SLA portal…" },
  { agent: "ResolutionEngine", text: "Confidence score computed: 87%. Recommendation: Accept Carrier Amendment.", highlight: true },
  { agent: "LedgerSync", text: "Updating container ledger status → Exception Pending." },
  { agent: "RouteOptimizer", text: "Recalculating downstream berth allocation for CMA CGM Jacques." },
  { agent: "DocExtractor", text: "Cross-check complete: BOL amendment matches carrier submission." },
  { agent: "DisputeEngine", text: "Preparing evidence bundle for human review queue." },
  { agent: "ChargeClock", text: "Free-time monitor armed · CMAU-9920147 · 45h remaining before per-diem." },
  { agent: "RouteOptimizer", text: "Empty-return appointment held: RWG Gate B · 16 Jun 09:00." },
  { agent: "GPSVerifier", text: "Gate-out window remains within SLA tolerance." },
  { agent: "CarrierComms", text: "Awaiting carrier acknowledgment on amendment request." },
];

export const recentAgentActions = [
  { time: "14:22:16", agent: "ResolutionEngine", action: "Computed confidence and recommendation", containerId: "CMAU-9920147", outcome: "Completed" },
  { time: "14:22:14", agent: "CarrierComms", action: "Drafted amendment request", containerId: "CMAU-9920147", outcome: "In Progress" },
  { time: "14:22:11", agent: "GPSVerifier", action: "Confirmed gate-in timestamp", containerId: "CMAU-9920147", outcome: "Completed" },
  { time: "14:22:07", agent: "DisputeEngine", action: "Auto-initiated dispute DIS-00848", containerId: "CMAU-9920147", outcome: "Flagged" },
  { time: "14:22:03", agent: "DocExtractor", action: "Extracted contract clauses", containerId: "CMAU-9920147", outcome: "In Progress" },
];

export interface LedgerEntry {
  timestamp: string;
  agentId: string;
  actionType: string;
  containerId: string;
  confidence: number;
  outcome: "Success" | "Pending" | "Failed";
}

export const auditLedger: LedgerEntry[] = [
  { timestamp: "2026-06-12 14:09:12 UTC", agentId: "PortScanner-07", actionType: "Port Status Poll", containerId: "CMAU-9920147", confidence: 98, outcome: "Success" },
  { timestamp: "2026-06-12 14:08:41 UTC", agentId: "DocExtractor-12", actionType: "BOL Clause Parse", containerId: "HLCU-3382911", confidence: 91, outcome: "Success" },
  { timestamp: "2026-06-12 14:07:55 UTC", agentId: "DisputeEngine-03", actionType: "Claim Draft", containerId: "ZIMU-3309876", confidence: 84, outcome: "Pending" },
  { timestamp: "2026-06-12 14:06:18 UTC", agentId: "GPSVerifier-05", actionType: "Gate Receipt Match", containerId: "ONEU-7752340", confidence: 62, outcome: "Failed" },
  { timestamp: "2026-06-12 14:05:02 UTC", agentId: "CarrierComms-09", actionType: "Amendment Request", containerId: "CMAU-9920147", confidence: 95, outcome: "Success" },
  { timestamp: "2026-06-12 14:03:47 UTC", agentId: "ResolutionEngine-01", actionType: "Settlement Recommendation", containerId: "CMAU-9920147", confidence: 88, outcome: "Pending" },
  { timestamp: "2026-06-12 14:02:30 UTC", agentId: "DocExtractor-12", actionType: "PDF Parsing", containerId: "EISU-8830471", confidence: 77, outcome: "Success" },
];

export const failedEntryDetail = {
  payload: `{
  "endpoint": "/api/v2/gate-receipts/verify",
  "method": "POST",
  "container_id": "ONEU-7752340",
  "timestamp": "2026-06-12T14:06:18Z",
  "response_code": 422
}`,
  portalUrl: "portauthority.rotterdam.gov/gate-receipts",
  portalRows: [
    { container: "MSCU-7741203", gateIn: "09:14 UTC", gateOut: "11:32 UTC", status: "Cleared" },
    { container: "ONEU-7752340", gateIn: "—", gateOut: "—", status: "NOT FOUND" },
    { container: "HLCU-3382911", gateIn: "10:05 UTC", gateOut: "13:47 UTC", status: "Cleared" },
  ],
};

/* ----------------------------- Golden container detail ------------------------ */

export const chargeClock = {
  /** Live offset from "now" so the clock always ticks when the demo runs. */
  freeTimeRemainingMs: (45 * 60 + 14) * 60 * 1000, // 45h 14m
  freeTimeEndsLabel: "Free time ends Sun 14 Jun · 23:59",
  tiers: [
    { range: "Day 1–4", rate: "Free", state: "current" },
    { range: "Day 5–7", rate: "$185 / day", state: "next" },
    { range: "Day 8–10", rate: "$310 / day", state: "later" },
    { range: "Day 11+", rate: "$520 / day", state: "later" },
  ],
  idleProjection: { days: 7, amount: 1795, by: "23 Jun" },
};

export const preventiveActions = [
  { agent: "RouteOptimizer", text: "Empty-return appointment held — RWG Gate B, 16 Jun 09:00.", status: "Booked" },
  { agent: "CarrierComms", text: "Amendment request submitted to CMA CGM. Awaiting acknowledgment.", status: "Pending" },
  { agent: "DisputeEngine", text: "Evidence bundle prepared for DIS-00848 — ready for review.", status: "Ready" },
  { agent: "ChargeClock", text: "Per-diem alert armed at T-24h and T-6h before free time expiry.", status: "Armed" },
];

export const containerEvents = [
  { time: "11 Jun · 06:40", text: "Discharged from CMA CGM Jacques — Rotterdam World Gateway, Berth 4." },
  { time: "11 Jun · 09:14", text: "Flagged by PortScanner — dwell anomaly against carrier ETA log." },
  { time: "11 Jun · 09:15", text: "Dispute DIS-00848 auto-initiated — BOL weight mismatch." },
  { time: "11 Jun · 14:09", text: "Gate-in confirmed at RWG Terminal B (GPS receipt verified)." },
  { time: "12 Jun · 08:00", text: "Free-time monitor armed — per-diem begins Day 5." },
];

/* --------------------------------- Analytics --------------------------------- */

export const volumeSeries = [
  { day: "May 14", volume: 1240 }, { day: "May 17", volume: 1395 }, { day: "May 20", volume: 1612 },
  { day: "May 23", volume: 1580 }, { day: "May 26", volume: 1742 }, { day: "May 29", volume: 1690 },
  { day: "Jun 01", volume: 2105 }, { day: "Jun 03", volume: 2380 }, { day: "Jun 05", volume: 2290 },
  { day: "Jun 07", volume: 2610 }, { day: "Jun 09", volume: 2855 }, { day: "Jun 11", volume: 3120 },
];

export const outcomeSeries = [
  { name: "Resolved by AI", value: 72 },
  { name: "Escalated", value: 18 },
  { name: "Pending", value: 10 },
];

export const exceptionTypes = [
  { name: "Customs Hold", count: 342 },
  { name: "Missing Docs", count: 268 },
  { name: "Weight Mismatch", count: 191 },
  { name: "Late Arrival", count: 124 },
];

export const carrierPerformance = [
  { carrier: "Maersk", onTime: 96.4 },
  { carrier: "MSC", onTime: 93.1 },
  { carrier: "CMA CGM", onTime: 89.7 },
  { carrier: "Hapag-Lloyd", onTime: 85.2 },
  { carrier: "ONE", onTime: 81.8 },
];

export const dwellHeatmap = {
  ports: ["RTM", "LAX", "SHA", "HAM"],
  days: ["M", "T", "W", "T", "F", "S", "S"],
  values: [
    [1, 2, 3, 2, 1, 0, 0],
    [0, 1, 2, 3, 2, 1, 0],
    [2, 1, 2, 3, 2, 1, 1],
    [1, 2, 3, 1, 2, 0, 1],
  ],
};

export const savedReports = [
  { name: "Q2 Dispute Summary", created: "Jun 08, 2026", by: "Anya Reyes" },
  { name: "Monthly Carrier Scorecard", created: "Jun 05, 2026", by: "Priya Nair" },
  { name: "Port Dwell Analysis", created: "May 30, 2026", by: "Daniel Khan" },
  { name: "Exception Trend Report", created: "May 26, 2026", by: "Elon Musk" },
];

/* ---------------------------------- Billing ---------------------------------- */

export const billing = {
  period: "Jun 2026",
  totalFeesAvoided: 284710,
  delta: 41200,
  platformFeeRate: 0.12,
  platformFee: 34165,
  netSavings: 250545,
  roi: 8.3,
  trend: [
    { month: "Jan", avoided: 122000, fee: 14640 },
    { month: "Feb", avoided: 156000, fee: 18720 },
    { month: "Mar", avoided: 141000, fee: 16920 },
    { month: "Apr", avoided: 189000, fee: 22680 },
    { month: "May", avoided: 228000, fee: 27360 },
    { month: "Jun", avoided: 284710, fee: 34165 },
  ],
  rows: [
    { id: "DIS-00712", container: "MAEU-5567290", issue: "Weight Mismatch", recovered: 12400, fee: 1488, date: "Jun 08, 2026" },
    { id: "DIS-00708", container: "HLCU-3382911", issue: "Missing Docs", recovered: 8950, fee: 1074, date: "Jun 06, 2026" },
    { id: "DIS-00691", container: "COSU-6618305", issue: "Late Arrival", recovered: 21300, fee: 2556, date: "Jun 04, 2026" },
    { id: "DIS-00674", container: "ONEU-7752340", issue: "BOL Amendment", recovered: 17600, fee: 2112, date: "Jun 02, 2026" },
    { id: "DIS-00658", container: "ZIMU-3309876", issue: "Customs Hold", recovered: 14800, fee: 1776, date: "May 29, 2026" },
  ],
};

/* ----------------------------------- Team ------------------------------------ */

export interface TeamMember {
  name: string;
  email: string;
  role: "Admin" | "Operator" | "Viewer";
  status: "Active" | "Pending";
  added: string;
}

export const team: TeamMember[] = [
  { name: "Elon Musk", email: "e.musk@quayside.io", role: "Admin", status: "Active", added: "Jan 04, 2026" },
  { name: "Anya Reyes", email: "a.reyes@quayside.io", role: "Operator", status: "Active", added: "Jan 12, 2026" },
  { name: "Daniel Khan", email: "d.khan@quayside.io", role: "Operator", status: "Active", added: "Feb 02, 2026" },
  { name: "Lena Osei", email: "l.osei@quayside.io", role: "Viewer", status: "Pending", added: "Feb 18, 2026" },
  { name: "Pieter Vos", email: "p.vos@quayside.io", role: "Operator", status: "Active", added: "Mar 01, 2026" },
  { name: "Sofia Costa", email: "s.costa@quayside.io", role: "Viewer", status: "Pending", added: "Mar 09, 2026" },
  { name: "Priya Nair", email: "p.nair@quayside.io", role: "Operator", status: "Active", added: "Mar 22, 2026" },
  { name: "Marco Silva", email: "m.silva@quayside.io", role: "Viewer", status: "Active", added: "Apr 03, 2026" },
];

export const rolePermissions = [
  { permission: "View Container Ledger", admin: true, operator: true, viewer: true },
  { permission: "Initiate Dispute", admin: true, operator: true, viewer: false },
  { permission: "Accept AI Resolution", admin: true, operator: true, viewer: false },
  { permission: "Manage Integrations", admin: true, operator: false, viewer: false },
  { permission: "Manage Billing", admin: true, operator: false, viewer: false },
  { permission: "Invite Team Members", admin: true, operator: false, viewer: false },
];

/* ------------------------------- Knowledge base ------------------------------ */

export const kbCategories = [
  { title: "Demurrage Defense Basics", count: 8, blurb: "Understand free time windows, per-diem escalation, and how to build a defensible demurrage dispute." },
  { title: "OSRA Regulatory Compliance", count: 12, blurb: "Navigate the Ocean Shipping Reform Act — shipper rights, carrier obligations, and detention/demurrage rules." },
  { title: "Agent Troubleshooting", count: 6, blurb: "Diagnose stalled agents, re-trigger document extraction, and interpret confidence score anomalies." },
];

export const kbArticles = [
  { title: "How Free Time Is Calculated at Major EU Ports", category: "Demurrage", minutes: 5 },
  { title: "Filing a Detention Dispute Under OSRA 2022", category: "Compliance", minutes: 8 },
  { title: "Why Is My DocExtractor Agent Stalled?", category: "Troubleshooting", minutes: 4 },
  { title: "Carrier SLA Clauses: What to Look For", category: "Compliance", minutes: 6 },
  { title: "Understanding the 87% Confidence Score", category: "Troubleshooting", minutes: 3 },
  { title: "Per-Diem Escalation Thresholds by Carrier", category: "Demurrage", minutes: 7 },
];

/* -------------------------------- Integrations ------------------------------- */

export const integrations = [
  { name: "SAP S/4HANA", kind: "Enterprise ERP", auth: "OAuth 2.0", connected: true, meta: "Synced 4 min ago · 847 records" },
  { name: "Oracle TMS", kind: "Transport Management", auth: "API Key", connected: false },
  { name: "CargoWise One", kind: "Freight Forwarding", auth: "API Key", connected: false },
];

/* --------------------------------- Security ---------------------------------- */

export const sessions = [
  { device: "Chrome · macOS", location: "Austin, TX", lastActive: "Current session", current: true },
  { device: "Safari · iPhone 15", location: "Austin, TX", lastActive: "2 days ago", current: false },
  { device: "Edge · Windows", location: "Rotterdam, NL", lastActive: "Mar 30, 2026", current: false },
];

/* --------------------------------- Helpers ----------------------------------- */

export const usd = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function getContainer(id: string): Container {
  return containers.find((c) => c.id === id) ?? containers[2];
}

export function getDispute(id: string): Dispute {
  return disputes.find((d) => d.id === id) ?? disputes[0];
}
