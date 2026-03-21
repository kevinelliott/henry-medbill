// Medicare reimbursement rates for common CPT codes (2024 national averages)
// Sources: CMS Physician Fee Schedule, Hospital Outpatient PPS

export interface MedicareRate {
  cpt: string;
  description: string;
  category: string;
  medicareRate: number;
  typicalBilledRange: [number, number];
  notes?: string;
}

export const MEDICARE_RATES: Record<string, MedicareRate> = {
  // Office Visits
  "99213": {
    cpt: "99213",
    description: "Office visit, established patient (low-moderate complexity)",
    category: "Office Visits",
    medicareRate: 75,
    typicalBilledRange: [150, 400],
  },
  "99214": {
    cpt: "99214",
    description: "Office visit, established patient (moderate-high complexity)",
    category: "Office Visits",
    medicareRate: 110,
    typicalBilledRange: [200, 600],
  },
  "99215": {
    cpt: "99215",
    description: "Office visit, established patient (high complexity)",
    category: "Office Visits",
    medicareRate: 148,
    typicalBilledRange: [280, 750],
  },
  "99203": {
    cpt: "99203",
    description: "Office visit, new patient (low complexity)",
    category: "Office Visits",
    medicareRate: 93,
    typicalBilledRange: [180, 450],
  },
  "99204": {
    cpt: "99204",
    description: "Office visit, new patient (moderate complexity)",
    category: "Office Visits",
    medicareRate: 133,
    typicalBilledRange: [250, 600],
  },

  // Emergency Department
  "99283": {
    cpt: "99283",
    description: "Emergency department visit (moderate severity)",
    category: "Emergency",
    medicareRate: 280,
    typicalBilledRange: [600, 2000],
    notes: "No Surprises Act applies to all ER visits",
  },
  "99284": {
    cpt: "99284",
    description: "Emergency department visit (high severity)",
    category: "Emergency",
    medicareRate: 420,
    typicalBilledRange: [900, 3500],
    notes: "No Surprises Act applies to all ER visits",
  },
  "99285": {
    cpt: "99285",
    description: "Emergency department visit (high severity, complex)",
    category: "Emergency",
    medicareRate: 525,
    typicalBilledRange: [1200, 5000],
    notes: "No Surprises Act applies to all ER visits",
  },
  "99291": {
    cpt: "99291",
    description: "Critical care, first hour",
    category: "Emergency",
    medicareRate: 375,
    typicalBilledRange: [800, 3000],
  },

  // Cardiac
  "93000": {
    cpt: "93000",
    description: "Electrocardiogram (EKG/ECG)",
    category: "Cardiac",
    medicareRate: 19,
    typicalBilledRange: [50, 300],
  },
  "93306": {
    cpt: "93306",
    description: "Echocardiogram with Doppler",
    category: "Cardiac",
    medicareRate: 245,
    typicalBilledRange: [800, 3500],
  },

  // Imaging
  "71046": {
    cpt: "71046",
    description: "Chest X-ray, 2 views",
    category: "Imaging",
    medicareRate: 45,
    typicalBilledRange: [200, 900],
  },
  "72148": {
    cpt: "72148",
    description: "MRI lumbar spine without contrast",
    category: "Imaging",
    medicareRate: 248,
    typicalBilledRange: [1000, 6000],
  },
  "73721": {
    cpt: "73721",
    description: "MRI, lower extremity joint",
    category: "Imaging",
    medicareRate: 320,
    typicalBilledRange: [1200, 5000],
  },
  "74177": {
    cpt: "74177",
    description: "CT scan, abdomen and pelvis with contrast",
    category: "Imaging",
    medicareRate: 265,
    typicalBilledRange: [900, 4500],
  },
  "70553": {
    cpt: "70553",
    description: "MRI brain with and without contrast",
    category: "Imaging",
    medicareRate: 390,
    typicalBilledRange: [1500, 6500],
  },

  // Laboratory
  "80053": {
    cpt: "80053",
    description: "Comprehensive metabolic panel (blood test)",
    category: "Laboratory",
    medicareRate: 14,
    typicalBilledRange: [50, 400],
  },
  "85025": {
    cpt: "85025",
    description: "Complete blood count (CBC)",
    category: "Laboratory",
    medicareRate: 11,
    typicalBilledRange: [40, 300],
  },
  "36415": {
    cpt: "36415",
    description: "Blood draw (venipuncture)",
    category: "Laboratory",
    medicareRate: 3,
    typicalBilledRange: [15, 150],
  },
  "80061": {
    cpt: "80061",
    description: "Lipid panel (cholesterol, triglycerides, HDL, LDL)",
    category: "Laboratory",
    medicareRate: 22,
    typicalBilledRange: [60, 400],
  },
  "84443": {
    cpt: "84443",
    description: "Thyroid stimulating hormone (TSH)",
    category: "Laboratory",
    medicareRate: 28,
    typicalBilledRange: [80, 500],
  },

  // Surgery
  "27447": {
    cpt: "27447",
    description: "Total knee replacement",
    category: "Surgery",
    medicareRate: 1800,
    typicalBilledRange: [15000, 50000],
  },
  "43239": {
    cpt: "43239",
    description: "Upper GI endoscopy with biopsy",
    category: "Surgery",
    medicareRate: 385,
    typicalBilledRange: [1500, 8000],
  },
  "45378": {
    cpt: "45378",
    description: "Colonoscopy, diagnostic",
    category: "Surgery",
    medicareRate: 255,
    typicalBilledRange: [1200, 6000],
  },
  "29881": {
    cpt: "29881",
    description: "Knee arthroscopy with meniscectomy",
    category: "Surgery",
    medicareRate: 690,
    typicalBilledRange: [4000, 15000],
  },
  "47562": {
    cpt: "47562",
    description: "Laparoscopic cholecystectomy (gallbladder removal)",
    category: "Surgery",
    medicareRate: 890,
    typicalBilledRange: [5000, 35000],
  },
};

export function getMedicareRate(cpt: string): MedicareRate | undefined {
  return MEDICARE_RATES[cpt];
}

export function searchMedicareRates(query: string): MedicareRate[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return Object.values(MEDICARE_RATES)
    .filter(
      (r) =>
        r.cpt.includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q)
    )
    .slice(0, 8);
}
