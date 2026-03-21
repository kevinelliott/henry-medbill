import { Procedure, StateProtection, FEDERAL_PROTECTIONS, getOverchargeMultiple, getOverchargePercent } from "./medical-data";

export interface DisputeLetterData {
  patientName: string;
  patientAddress: string;
  providerName: string;
  providerAddress: string;
  dateOfService: string;
  accountNumber: string;
  procedure: Procedure;
  billedAmount: number;
  stateProtection: StateProtection | null;
  stateAbbr: string;
  isInsured: boolean;
  insuranceName?: string;
  isEmergency: boolean;
  wasOutOfNetwork: boolean;
  additionalNotes?: string;
}

export function generateDisputeLetter(data: DisputeLetterData): string {
  const multiple = getOverchargeMultiple(data.billedAmount, data.procedure.medicareRate);
  const pctOver = getOverchargePercent(data.billedAmount, data.procedure.medicareRate);
  const today = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  const fairPrice = Math.round(data.procedure.medicareRate * 2.5); // 250% of Medicare is considered "fair"
  const savings = data.billedAmount - fairPrice;

  let letter = `${today}

${data.patientName}
${data.patientAddress}

${data.providerName}
${data.providerAddress}

Re: Formal Dispute of Medical Bill
    Patient: ${data.patientName}
    Date of Service: ${data.dateOfService}
    Account/Reference #: ${data.accountNumber}
    Amount Billed: $${data.billedAmount.toLocaleString()}
    Procedure: ${data.procedure.name} (CPT ${data.procedure.cpt})

Dear Billing Department,

I am writing to formally dispute the charges on the above-referenced account. After reviewing the bill against publicly available Medicare reimbursement data and standard market rates, I believe the charges are excessive and request an immediate review and adjustment.

BILLING ANALYSIS
═══════════════
The billed amount of $${data.billedAmount.toLocaleString()} for ${data.procedure.name} (CPT Code ${data.procedure.cpt}) is ${multiple}x the Medicare reimbursement rate of $${data.procedure.medicareRate.toLocaleString()} — a ${pctOver}% markup. According to CMS data, the typical billed range for this procedure is $${data.procedure.typicalChargedRange[0].toLocaleString()}–$${data.procedure.typicalChargedRange[1].toLocaleString()}.`;

  if (data.billedAmount > data.procedure.typicalChargedRange[1]) {
    letter += `\n\nNotably, the amount billed EXCEEDS even the high end of the typical charged range, which suggests a billing error or unreasonable charge.`;
  }

  letter += `

I am requesting an adjustment to a fair and reasonable amount. A rate of approximately $${fairPrice.toLocaleString()} (250% of the Medicare rate) is consistent with industry benchmarks for commercially-insured patients, which would represent a reduction of $${savings > 0 ? savings.toLocaleString() : "0"}.

LEGAL BASIS FOR THIS DISPUTE
═════════════════════════════

1. Federal No Surprises Act (Public Law 116-260, Division BB, Title I)
   Effective January 1, 2022, this law:`;

  if (data.isEmergency) {
    letter += `
   • PROHIBITS surprise billing for emergency services at ALL facilities
   • Requires that I am only responsible for my in-network cost-sharing amount`;
  }

  if (data.wasOutOfNetwork) {
    letter += `
   • PROHIBITS balance billing by out-of-network providers at in-network facilities
   • Establishes Independent Dispute Resolution (IDR) for payment disputes between providers and insurers`;
  }

  if (!data.isInsured) {
    letter += `
   • Requires providers to give uninsured/self-pay patients a Good Faith Estimate BEFORE services
   • If actual charges exceed the Good Faith Estimate by $400 or more, I have the right to dispute through the Patient-Provider Dispute Resolution (PPDR) process
   • I ${data.billedAmount > 400 ? "intend to exercise" : "reserve"} this right if this matter is not resolved`;
  }

  letter += `
   • Patients have the right to an itemized bill in plain language`;

  // State-specific protections
  if (data.stateProtection && data.stateProtection.surpriseBillingLaw) {
    letter += `

2. ${data.stateProtection.stateLawName} (${data.stateProtection.stateLawCitation})
   Under ${data.stateProtection.state} law:`;
    for (const protection of data.stateProtection.keyProtections) {
      if (!protection.includes("federal")) {
        letter += `\n   • ${protection}`;
      }
    }
    if (data.stateProtection.penaltyForViolation) {
      letter += `\n   • Violation penalty: ${data.stateProtection.penaltyForViolation}`;
    }
  }

  letter += `

3. Hospital Price Transparency Rule (45 CFR Parts 180)
   Since January 1, 2021, all hospitals are required to publicly disclose standard charges for all services in a machine-readable format. I have reviewed available pricing data in preparing this dispute.

REQUESTED ACTIONS
═════════════════
I respectfully request the following within 30 days of this letter:

1. A detailed, itemized bill listing every charge with CPT/HCPCS codes, units, and amounts
2. The hospital's chargemaster rate for CPT ${data.procedure.cpt}
3. An explanation of how the billed amount was determined
4. Adjustment of the bill to a fair and reasonable amount (I propose $${fairPrice.toLocaleString()} based on 250% of the Medicare rate)`;

  if (!data.isInsured) {
    letter += `
5. Information about your facility's financial assistance/charity care program and application
6. A copy of the Good Faith Estimate provided before services (if applicable)`;
  }

  letter += `

NOTICE
══════
If this matter is not resolved within 30 days, I intend to:
• File a complaint with the Centers for Medicare & Medicaid Services (CMS) at ${FEDERAL_PROTECTIONS.noSurprisesAct.complaintUrl}`;

  if (data.stateProtection?.surpriseBillingLaw) {
    letter += `\n• File a complaint with the ${data.stateProtection.state} Department of Insurance`;
  }

  letter += `
• File a complaint with the Consumer Financial Protection Bureau (CFPB) if this debt is reported to credit agencies
• Pursue dispute resolution through the federal Patient-Provider Dispute Resolution process
• Consult with a patient advocate or attorney regarding further remedies

I am acting in good faith to resolve this matter and request the same in return. Please direct all future communication regarding this account to my address listed above.

Sincerely,

____________________________
${data.patientName}

---
This letter was generated by MedBill Shield (medbillshield.com) using publicly available Medicare reimbursement data from the Centers for Medicare & Medicaid Services (CMS). Legal citations are provided for informational purposes and do not constitute legal advice.`;

  return letter;
}
