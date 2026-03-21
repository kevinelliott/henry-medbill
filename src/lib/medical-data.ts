// Common medical procedures with CPT codes and national Medicare reimbursement rates (2024)
// Sources: CMS Physician Fee Schedule, Hospital Outpatient PPS
export interface Procedure {
  cpt: string;
  name: string;
  category: string;
  medicareRate: number; // National average Medicare reimbursement
  typicalChargedRange: [number, number]; // What hospitals typically charge
  description: string;
}

export const PROCEDURES: Procedure[] = [
  // Emergency Room
  { cpt: "99281", name: "ER Visit — Level 1 (Minor)", category: "Emergency", medicareRate: 73, typicalChargedRange: [250, 800], description: "Minor problem, self-limited" },
  { cpt: "99282", name: "ER Visit — Level 2 (Low)", category: "Emergency", medicareRate: 144, typicalChargedRange: [500, 1500], description: "Low complexity problem" },
  { cpt: "99283", name: "ER Visit — Level 3 (Moderate)", category: "Emergency", medicareRate: 233, typicalChargedRange: [800, 3000], description: "Moderate complexity" },
  { cpt: "99284", name: "ER Visit — Level 4 (High)", category: "Emergency", medicareRate: 391, typicalChargedRange: [1500, 5000], description: "High complexity, urgent" },
  { cpt: "99285", name: "ER Visit — Level 5 (Critical)", category: "Emergency", medicareRate: 579, typicalChargedRange: [3000, 12000], description: "Life-threatening condition" },
  
  // Lab Work
  { cpt: "80053", name: "Comprehensive Metabolic Panel", category: "Lab", medicareRate: 11, typicalChargedRange: [50, 400], description: "14-test blood chemistry panel" },
  { cpt: "85025", name: "Complete Blood Count (CBC)", category: "Lab", medicareRate: 8, typicalChargedRange: [30, 250], description: "Standard blood cell count" },
  { cpt: "81001", name: "Urinalysis with Microscopy", category: "Lab", medicareRate: 4, typicalChargedRange: [20, 150], description: "Urine test with microscopic exam" },
  { cpt: "87880", name: "Strep Test (Rapid)", category: "Lab", medicareRate: 17, typicalChargedRange: [50, 250], description: "Rapid streptococcus detection" },
  { cpt: "87804", name: "Flu Test (Rapid)", category: "Lab", medicareRate: 17, typicalChargedRange: [50, 300], description: "Influenza virus detection" },
  { cpt: "86900", name: "Blood Type (ABO)", category: "Lab", medicareRate: 5, typicalChargedRange: [30, 200], description: "Blood typing" },
  { cpt: "84443", name: "TSH (Thyroid)", category: "Lab", medicareRate: 18, typicalChargedRange: [50, 350], description: "Thyroid stimulating hormone" },
  { cpt: "80061", name: "Lipid Panel", category: "Lab", medicareRate: 14, typicalChargedRange: [50, 400], description: "Cholesterol, triglycerides, HDL, LDL" },
  
  // Imaging
  { cpt: "71046", name: "Chest X-Ray (2 views)", category: "Imaging", medicareRate: 28, typicalChargedRange: [150, 1000], description: "Standard chest radiograph" },
  { cpt: "73030", name: "Shoulder X-Ray", category: "Imaging", medicareRate: 26, typicalChargedRange: [100, 600], description: "Shoulder radiograph" },
  { cpt: "73610", name: "Ankle X-Ray", category: "Imaging", medicareRate: 24, typicalChargedRange: [100, 600], description: "Ankle radiograph" },
  { cpt: "72148", name: "MRI Lumbar Spine", category: "Imaging", medicareRate: 248, typicalChargedRange: [1000, 6000], description: "MRI of lower back without contrast" },
  { cpt: "70553", name: "MRI Brain with/without Contrast", category: "Imaging", medicareRate: 396, typicalChargedRange: [1500, 8000], description: "Brain MRI with and without contrast" },
  { cpt: "74177", name: "CT Abdomen/Pelvis with Contrast", category: "Imaging", medicareRate: 225, typicalChargedRange: [800, 5000], description: "CT scan of abdomen and pelvis" },
  { cpt: "76856", name: "Pelvic Ultrasound", category: "Imaging", medicareRate: 93, typicalChargedRange: [200, 1500], description: "Non-obstetric pelvic ultrasound" },
  
  // Surgery/Procedures
  { cpt: "47562", name: "Laparoscopic Cholecystectomy", category: "Surgery", medicareRate: 890, typicalChargedRange: [5000, 35000], description: "Gallbladder removal (laparoscopic)" },
  { cpt: "27447", name: "Total Knee Replacement", category: "Surgery", medicareRate: 1430, typicalChargedRange: [15000, 70000], description: "Total knee arthroplasty" },
  { cpt: "29881", name: "Knee Arthroscopy", category: "Surgery", medicareRate: 530, typicalChargedRange: [3000, 15000], description: "Arthroscopic knee surgery" },
  { cpt: "59400", name: "Vaginal Delivery", category: "Surgery", medicareRate: 2083, typicalChargedRange: [5000, 25000], description: "Routine vaginal delivery" },
  { cpt: "59510", name: "Cesarean Delivery", category: "Surgery", medicareRate: 2540, typicalChargedRange: [8000, 45000], description: "Cesarean section delivery" },
  { cpt: "43239", name: "Upper Endoscopy with Biopsy", category: "Surgery", medicareRate: 310, typicalChargedRange: [1500, 8000], description: "EGD with tissue biopsy" },
  { cpt: "45380", name: "Colonoscopy with Biopsy", category: "Surgery", medicareRate: 370, typicalChargedRange: [2000, 10000], description: "Colonoscopy with tissue removal" },
  
  // Office Visits
  { cpt: "99213", name: "Office Visit — Level 3 (Established)", category: "Office", medicareRate: 98, typicalChargedRange: [150, 400], description: "Low-moderate complexity, established patient" },
  { cpt: "99214", name: "Office Visit — Level 4 (Established)", category: "Office", medicareRate: 145, typicalChargedRange: [200, 600], description: "Moderate-high complexity, established patient" },
  { cpt: "99215", name: "Office Visit — Level 5 (Established)", category: "Office", medicareRate: 204, typicalChargedRange: [300, 900], description: "High complexity, established patient" },
  { cpt: "99203", name: "Office Visit — Level 3 (New Patient)", category: "Office", medicareRate: 133, typicalChargedRange: [200, 500], description: "Low complexity, new patient" },
  { cpt: "99204", name: "Office Visit — Level 4 (New Patient)", category: "Office", medicareRate: 202, typicalChargedRange: [300, 800], description: "Moderate complexity, new patient" },
  
  // Other Common
  { cpt: "99291", name: "Critical Care (first 30-74 min)", category: "Emergency", medicareRate: 305, typicalChargedRange: [2000, 12000], description: "Critical care, first 30-74 minutes" },
  { cpt: "36415", name: "Blood Draw (Venipuncture)", category: "Lab", medicareRate: 3, typicalChargedRange: [15, 100], description: "Routine blood draw" },
  { cpt: "96372", name: "Injection (Therapeutic/Prophylactic)", category: "Office", medicareRate: 26, typicalChargedRange: [50, 400], description: "Therapeutic injection, subcutaneous or intramuscular" },
  { cpt: "10060", name: "Abscess Drainage (Simple)", category: "Surgery", medicareRate: 157, typicalChargedRange: [500, 3000], description: "Incision and drainage of abscess" },
  { cpt: "12001", name: "Wound Repair (Simple, ≤2.5cm)", category: "Surgery", medicareRate: 133, typicalChargedRange: [300, 2000], description: "Simple wound closure" },
];

// State-specific patient protection laws
export interface StateProtection {
  state: string;
  abbr: string;
  balanceBillingBan: boolean;
  surpriseBillingLaw: boolean;
  stateLawName: string | null;
  stateLawCitation: string | null;
  priceTransparencyNotes: string;
  disputeProcess: string;
  keyProtections: string[];
  penaltyForViolation: string | null;
}

export const STATE_PROTECTIONS: Record<string, StateProtection> = {
  AL: { state: "Alabama", abbr: "AL", balanceBillingBan: false, surpriseBillingLaw: false, stateLawName: null, stateLawCitation: null, priceTransparencyNotes: "Federal No Surprises Act applies", disputeProcess: "Federal IDR process", keyProtections: ["No Surprises Act (federal)", "Good Faith Estimate right"], penaltyForViolation: null },
  AK: { state: "Alaska", abbr: "AK", balanceBillingBan: false, surpriseBillingLaw: false, stateLawName: null, stateLawCitation: null, priceTransparencyNotes: "Federal No Surprises Act applies", disputeProcess: "Federal IDR process", keyProtections: ["No Surprises Act (federal)"], penaltyForViolation: null },
  AZ: { state: "Arizona", abbr: "AZ", balanceBillingBan: true, surpriseBillingLaw: true, stateLawName: "Surprise Out-of-Network Bill Protection", stateLawCitation: "ARS §20-3102", priceTransparencyNotes: "Providers must disclose charges before non-emergency services", disputeProcess: "State arbitration + Federal IDR", keyProtections: ["No Surprises Act (federal)", "State surprise billing ban", "Required price disclosure before services"], penaltyForViolation: "Up to $25,000 per violation" },
  CA: { state: "California", abbr: "CA", balanceBillingBan: true, surpriseBillingLaw: true, stateLawName: "AB 72 — Out-of-Network Ban", stateLawCitation: "Health & Safety Code §1371.9", priceTransparencyNotes: "Hospitals must provide Chargemaster online. Patients can request itemized bill within 30 days.", disputeProcess: "Independent Dispute Resolution (IDRP) through DMHC + Federal IDR", keyProtections: ["No Surprises Act (federal)", "AB 72 — No balance billing for emergency or at in-network facility", "Right to itemized bill within 30 days", "Charity care required for patients <400% FPL", "DMHC complaint process (avg 30-day resolution)"], penaltyForViolation: "Up to $2,500/violation (DMHC)" },
  CO: { state: "Colorado", abbr: "CO", balanceBillingBan: true, surpriseBillingLaw: true, stateLawName: "Out-of-Network Billing Protections", stateLawCitation: "CRS §10-16-704.3", priceTransparencyNotes: "Colorado Hospital Price Finder tool available. Required Good Faith Estimates.", disputeProcess: "State arbitration + Federal IDR", keyProtections: ["No Surprises Act (federal)", "State balance billing ban (emergency + in-network facility)", "Hospital Price Finder tool", "Mandatory payment plans for qualifying patients"], penaltyForViolation: "Up to $10,000/violation" },
  CT: { state: "Connecticut", abbr: "CT", balanceBillingBan: true, surpriseBillingLaw: true, stateLawName: "PA 15-146 Surprise Billing Law", stateLawCitation: "CGS §38a-477aa", priceTransparencyNotes: "Providers must disclose facility fees", disputeProcess: "State arbitration + Federal IDR", keyProtections: ["No Surprises Act (federal)", "State surprise billing ban since 2016", "Facility fee disclosure requirement", "Right to negotiate payment plan"], penaltyForViolation: "Up to $1,000/violation" },
  FL: { state: "Florida", abbr: "FL", balanceBillingBan: true, surpriseBillingLaw: true, stateLawName: "HB 221 — Balance Billing Ban", stateLawCitation: "Fla. Stat. §627.64194", priceTransparencyNotes: "Hospitals must provide price estimates upon request", disputeProcess: "State dispute resolution + Federal IDR", keyProtections: ["No Surprises Act (federal)", "HB 221 — Balance billing ban for emergency services", "Right to price estimate before non-emergency services", "Financial assistance screening requirement"], penaltyForViolation: "Up to $10,000/violation" },
  GA: { state: "Georgia", abbr: "GA", balanceBillingBan: true, surpriseBillingLaw: true, stateLawName: "SB 359 — Surprise Billing Consumer Protection Act", stateLawCitation: "O.C.G.A. §33-20E-1", priceTransparencyNotes: "Providers must give cost estimates for scheduled services", disputeProcess: "State arbitration through Insurance Commissioner + Federal IDR", keyProtections: ["No Surprises Act (federal)", "SB 359 — One of strongest state surprise billing laws", "Mandatory arbitration for disputes >$750", "Cost estimate requirement for scheduled services"], penaltyForViolation: "Up to $10,000/violation" },
  IL: { state: "Illinois", abbr: "IL", balanceBillingBan: true, surpriseBillingLaw: true, stateLawName: "SB 1905 — Out-of-Network Protection", stateLawCitation: "215 ILCS 5/356z.3a", priceTransparencyNotes: "Network adequacy requirements. Itemized billing rights.", disputeProcess: "State external review + Federal IDR", keyProtections: ["No Surprises Act (federal)", "Balance billing ban for emergency services", "Right to request itemized bill", "Financial assistance requirements for nonprofit hospitals"], penaltyForViolation: "Up to $5,000/violation" },
  NY: { state: "New York", abbr: "NY", balanceBillingBan: true, surpriseBillingLaw: true, stateLawName: "Emergency Medical Services and Surprise Bills Law", stateLawCitation: "Financial Services Law §603", priceTransparencyNotes: "Strongest protections nationally. Must assign benefits to OON provider. Patient only pays in-network cost-sharing.", disputeProcess: "Independent Dispute Resolution Entity (IDRE) + Federal IDR", keyProtections: ["No Surprises Act (federal)", "Pioneer state surprise billing law (since 2015)", "Patient holds harmless — only pays in-network amount", "Mandatory IDRE arbitration for disputes", "Hospital Financial Assistance Law — must offer discounts to uninsured", "Right to itemized bill in plain language"], penaltyForViolation: "Up to $5,000/violation plus possible license action" },
  NJ: { state: "New Jersey", abbr: "NJ", balanceBillingBan: true, surpriseBillingLaw: true, stateLawName: "Out-of-Network Consumer Protection Act", stateLawCitation: "P.L. 2018, c.32 (N.J.S.A. 26:2SS-1)", priceTransparencyNotes: "Price comparison tool required. Must disclose OON status.", disputeProcess: "State arbitration + Federal IDR", keyProtections: ["No Surprises Act (federal)", "State OON protection since 2018", "Mandatory arbitration for balance bills >$400", "Out-of-network status disclosure requirement"], penaltyForViolation: "Up to $1,000 first offense, $5,000 subsequent" },
  TX: { state: "Texas", abbr: "TX", balanceBillingBan: true, surpriseBillingLaw: true, stateLawName: "SB 1264 — Out-of-Network Dispute Resolution", stateLawCitation: "Texas Insurance Code §1467", priceTransparencyNotes: "Price transparency requirements. Health care pricing tool.", disputeProcess: "State mediation/arbitration through TDI + Federal IDR", keyProtections: ["No Surprises Act (federal)", "SB 1264 — Balance billing ban (since 2020)", "Mandatory mediation for bills >$500", "State-run price comparison tool", "Right to request itemized bill"], penaltyForViolation: "Up to $10,000/violation" },
  WA: { state: "Washington", abbr: "WA", balanceBillingBan: true, surpriseBillingLaw: true, stateLawName: "Balance Billing Protection Act", stateLawCitation: "RCW 48.49", priceTransparencyNotes: "Comprehensive price transparency law. Provider must give cost estimate.", disputeProcess: "State arbitration through OIC + Federal IDR", keyProtections: ["No Surprises Act (federal)", "Balance Billing Protection Act (since 2020)", "Required Good Faith Estimate", "Arbitration through Insurance Commissioner", "Hospital charity care requirements"], penaltyForViolation: "Up to $10,000/violation" },
  MA: { state: "Massachusetts", abbr: "MA", balanceBillingBan: true, surpriseBillingLaw: true, stateLawName: "Surprise Bills Consumer Protection", stateLawCitation: "MGL c.176O §6", priceTransparencyNotes: "Health Policy Commission cost transparency tools", disputeProcess: "State external review + Federal IDR", keyProtections: ["No Surprises Act (federal)", "State balance billing protections", "Health Safety Net for uninsured/underinsured", "Right to free itemized bill"], penaltyForViolation: "Varies by insurer type" },
  OH: { state: "Ohio", abbr: "OH", balanceBillingBan: false, surpriseBillingLaw: false, stateLawName: null, stateLawCitation: null, priceTransparencyNotes: "Federal protections apply. Hospital price transparency rule.", disputeProcess: "Federal IDR process", keyProtections: ["No Surprises Act (federal)", "Good Faith Estimate right", "Hospital price transparency (federal rule)"], penaltyForViolation: null },
  PA: { state: "Pennsylvania", abbr: "PA", balanceBillingBan: false, surpriseBillingLaw: false, stateLawName: null, stateLawCitation: null, priceTransparencyNotes: "Federal protections apply", disputeProcess: "Federal IDR process", keyProtections: ["No Surprises Act (federal)", "Good Faith Estimate right", "Hospital Financial Assistance policies (if nonprofit)"], penaltyForViolation: null },
  MI: { state: "Michigan", abbr: "MI", balanceBillingBan: false, surpriseBillingLaw: false, stateLawName: null, stateLawCitation: null, priceTransparencyNotes: "Federal protections apply", disputeProcess: "Federal IDR process", keyProtections: ["No Surprises Act (federal)", "Good Faith Estimate right"], penaltyForViolation: null },
  VA: { state: "Virginia", abbr: "VA", balanceBillingBan: true, surpriseBillingLaw: true, stateLawName: "Balance Billing Restrictions", stateLawCitation: "Va. Code §38.2-3445.01", priceTransparencyNotes: "Price transparency requirements for hospitals", disputeProcess: "State arbitration + Federal IDR", keyProtections: ["No Surprises Act (federal)", "State balance billing restrictions", "Right to dispute and request arbitration"], penaltyForViolation: "Up to $5,000/violation" },
  NC: { state: "North Carolina", abbr: "NC", balanceBillingBan: false, surpriseBillingLaw: false, stateLawName: null, stateLawCitation: null, priceTransparencyNotes: "Federal protections apply", disputeProcess: "Federal IDR process", keyProtections: ["No Surprises Act (federal)", "Good Faith Estimate right"], penaltyForViolation: null },
  OR: { state: "Oregon", abbr: "OR", balanceBillingBan: true, surpriseBillingLaw: true, stateLawName: "HB 2209 — Surprise Billing Protection", stateLawCitation: "ORS 743B.287", priceTransparencyNotes: "Required cost estimates. All-payer claims database.", disputeProcess: "State dispute resolution + Federal IDR", keyProtections: ["No Surprises Act (federal)", "HB 2209 — Surprise billing protections", "All-payer claims database for price research", "Required cost estimates for scheduled services"], penaltyForViolation: "Up to $5,000/violation" },
  MN: { state: "Minnesota", abbr: "MN", balanceBillingBan: false, surpriseBillingLaw: false, stateLawName: null, stateLawCitation: null, priceTransparencyNotes: "Provider price transparency requirements", disputeProcess: "Federal IDR process", keyProtections: ["No Surprises Act (federal)", "Good Faith Estimate right", "MinnesotaCare eligibility for low-income"], penaltyForViolation: null },
};

// Federal protections that apply everywhere
export const FEDERAL_PROTECTIONS = {
  noSurprisesAct: {
    name: "No Surprises Act",
    effectiveDate: "January 1, 2022",
    citation: "Public Law 116-260, Division BB, Title I",
    keyProvisions: [
      "Bans surprise billing for emergency services at all facilities",
      "Bans surprise billing for non-emergency services at in-network facilities by OON providers",
      "Requires Good Faith Estimates for uninsured/self-pay patients",
      "If actual charges exceed GFE by $400+, patient can dispute through PPDR",
      "Patient only responsible for in-network cost-sharing amount",
      "Applies to air ambulance services from OON providers",
    ],
    disputeProcess: "Patient-Provider Dispute Resolution (PPDR) through CMS",
    disputeUrl: "https://www.cms.gov/medical-bill-rights/help/dispute-a-bill",
    complaintUrl: "https://www.cms.gov/medical-bill-rights/help",
    goodFaithEstimate: "Uninsured or self-pay patients have the right to a Good Faith Estimate before scheduled services. If the bill exceeds the estimate by $400 or more, you can dispute it.",
  },
  hospitalPriceTransparency: {
    name: "Hospital Price Transparency Rule",
    effectiveDate: "January 1, 2021",
    citation: "45 CFR Parts 180",
    requirement: "All hospitals must publish machine-readable files of standard charges AND a consumer-friendly list of 300 shoppable services",
    penalty: "Up to $2 million/year for noncompliance (as of 2022)",
    howToUse: "Search '[Hospital Name] standard charges' or check their website for pricing files",
  },
};

export function getOverchargeMultiple(billed: number, medicareRate: number): number {
  return Math.round((billed / medicareRate) * 10) / 10;
}

export function getOverchargePercent(billed: number, medicareRate: number): number {
  return Math.round(((billed - medicareRate) / medicareRate) * 100);
}

export function getOverchargeSeverity(multiple: number): { level: string; color: string; message: string } {
  if (multiple <= 1.5) return { level: "Fair", color: "green", message: "This charge is within a reasonable range of Medicare rates." };
  if (multiple <= 3) return { level: "High", color: "yellow", message: "This charge is significantly above Medicare reimbursement. You may have grounds to negotiate." };
  if (multiple <= 5) return { level: "Excessive", color: "orange", message: "This charge is far above Medicare rates. Strong grounds for dispute." };
  return { level: "Extreme", color: "red", message: "This charge is outrageously above Medicare rates. You should dispute this bill immediately." };
}

export function searchProcedures(query: string): Procedure[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return PROCEDURES.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.cpt.includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
  ).slice(0, 10);
}

export const ALL_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD",
  "MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC",
  "SD","TN","TX","UT","VT","VA","WA","WV","WI","WY","DC"
];
