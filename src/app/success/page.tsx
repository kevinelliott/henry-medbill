"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Nav } from "@/components/nav";
import type { StoredAnalysis } from "@/app/analyze/page";
import { generateDisputeLetter, DisputeLetterData } from "@/lib/dispute-letter";

interface LetterSet {
  itemization: string;
  dispute: string;
  appeal: string;
}

function generateItemizationLetter(analysis: StoredAnalysis | null): string {
  const date = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  const provider = analysis?.billInfo?.providerName || "[Provider Name]";
  const proc = analysis?.billInfo?.procedure?.name || "[Procedure]";
  const billed = analysis ? `$${parseFloat(String(analysis.billInfo.billedAmount)).toLocaleString()}` : "$[Amount]";

  return `${date}

Billing Department
${provider}
[Provider Address]

RE: Request for Itemized Bill — [Account/Claim Number]

To Whom It May Concern:

I am writing to formally request a complete itemized bill for medical services rendered on [Date of Service] for the procedure described as ${proc}, for which I was billed ${billed}.

Pursuant to the federal No Surprises Act (Public Law 116-260) and applicable state law, I have the right to receive an itemized statement of all charges. Please provide, within 30 days of this request, an itemized bill that includes:

1. Description of each service provided, including CPT codes
2. Date of each service
3. Unit price for each service
4. Name of the provider who performed each service
5. Facility fees, if any, with justification
6. All adjustments and credits applied
7. Any duplicate charges or administrative fees

I have reviewed the bill in light of the Medicare reimbursement rate for this procedure, which is $${analysis?.billInfo?.procedure?.medicareRate || "[Rate]"}, and have significant concerns about the charges billed. An itemized bill is necessary to verify the accuracy of all charges.

Please send the itemized bill to:
[Your Name]
[Your Address]
[City, State ZIP]

If I do not receive a response within 30 days, I will file a complaint with the Centers for Medicare & Medicaid Services (CMS) and the appropriate state authorities.

Sincerely,

[Your Name]
[Your Phone Number]
[Your Email]

---
This letter was prepared with MedBill Shield (medbillshield.com)
DISCLAIMER: This letter is for informational purposes and does not constitute legal advice.`;
}

function generateAppealLetter(analysis: StoredAnalysis | null): string {
  const date = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  const billed = analysis ? `$${parseFloat(String(analysis.billInfo.billedAmount)).toLocaleString()}` : "$[Amount]";

  return `${date}

Appeals Department
[Insurance Company Name]
[Insurance Company Address]

RE: Formal Appeal — Claim #[Claim Number]
    Provider: ${analysis?.billInfo?.providerName || "[Provider Name]"}
    Date of Service: ${analysis?.billInfo?.dateOfService || "[Date]"}
    Amount Disputed: ${billed}

Dear Appeals Department:

I am formally appealing your payment decision regarding the above-referenced claim. I believe the claim was improperly processed and that I have been incorrectly billed.

BASIS FOR APPEAL:

1. Out-of-Network Billing Protections
${analysis?.billInfo?.wasOutOfNetwork ? `This service was provided by an out-of-network provider. Under the No Surprises Act (Pub. L. 116-260, effective January 1, 2022), I am only responsible for my in-network cost-sharing amount. Any balance billing beyond that amount is prohibited by federal law.` : `I request that this claim be re-reviewed for proper in-network processing.`}

2. Unreasonable Charges
The billed amount of ${billed} for ${analysis?.billInfo?.procedure?.name || "this procedure"} is ${analysis ? `${analysis.overchargeMultiple.toFixed(1)}x` : "significantly above"} the Medicare reimbursement rate of $${analysis?.billInfo?.procedure?.medicareRate || "[rate]"}. This is not consistent with reasonable and customary rates in my geographic area.

3. Right to External Review
If this internal appeal is denied, I hereby request information about my right to external review pursuant to the Affordable Care Act and applicable state law.

I request that you:
1. Re-adjudicate this claim applying in-network cost-sharing rates
2. Provide a written explanation of benefits if any portion is denied
3. Inform me of my external review rights if the appeal is denied

Please respond within 30 days of receipt of this letter.

Sincerely,

[Your Name]
[Member ID]
[Address]
[Phone]
[Email]

ENCLOSURES:
- Copy of explanation of benefits (EOB)
- Copy of itemized bill
- Applicable law citations

---
This letter was prepared with MedBill Shield (medbillshield.com)
DISCLAIMER: This letter is for informational purposes and does not constitute legal advice.`;
}

export default function SuccessPage() {
  const [analysis, setAnalysis] = useState<StoredAnalysis | null>(null);
  const [disputeLetter, setDisputeLetter] = useState("");
  const [activeTab, setActiveTab] = useState<"itemization" | "dispute" | "appeal">("dispute");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = sessionStorage.getItem("billAnalysis");
      if (stored) {
        try {
          const data: StoredAnalysis = JSON.parse(stored);
          setAnalysis(data);

          if (data.billInfo.procedure) {
            const letterData: DisputeLetterData = {
              patientName: "[Your Name]",
              patientAddress: "[Your Address]",
              providerName: data.billInfo.providerName || "[Provider Name]",
              providerAddress: "[Provider Address]",
              dateOfService: data.billInfo.dateOfService || "[Date]",
              accountNumber: "[Account Number]",
              procedure: data.billInfo.procedure,
              billedAmount: parseFloat(String(data.billInfo.billedAmount)) || 0,
              stateProtection: data.stateProtection || null,
              stateAbbr: data.billInfo.state,
              isInsured: data.billInfo.insuranceStatus !== "uninsured",
              isEmergency: data.billInfo.isEmergency,
              wasOutOfNetwork: data.billInfo.wasOutOfNetwork,
            };
            setDisputeLetter(generateDisputeLetter(letterData));
          }
        } catch {
          // ignore
        }
      }
    }
  }, []);

  const letters = {
    itemization: generateItemizationLetter(analysis),
    dispute: disputeLetter,
    appeal: generateAppealLetter(analysis),
  };

  const currentLetter = letters[activeTab];

  function copyLetter() {
    navigator.clipboard.writeText(currentLetter).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function downloadLetter() {
    const blob = new Blob([currentLetter], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `medbill-${activeTab}-letter.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const tabLabels = {
    itemization: { label: "📄 Itemization Request", desc: "Request an itemized bill" },
    dispute: { label: "✉️ Dispute Letter", desc: "Formal bill dispute" },
    appeal: { label: "📋 Insurance Appeal", desc: "Appeal to your insurer" },
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Nav />

      <div className="max-w-2xl mx-auto px-4 py-8 space-y-5">
        {/* Success banner */}
        <div className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-2xl p-6 text-white text-center">
          <div className="text-4xl mb-3">🎉</div>
          <h1 className="text-2xl font-bold mb-1">Your Letters Are Ready!</h1>
          <p className="text-green-100 text-sm">
            3 personalized dispute letters with legal citations, ready to send.
          </p>
          {analysis && (
            <div className="mt-3 bg-white/10 rounded-xl px-4 py-2 inline-block">
              <span className="text-sm">
                Bill: <strong>${parseFloat(String(analysis.billInfo.billedAmount)).toLocaleString()}</strong>
                {" → "}
                <span className="text-green-200">{analysis.severity.level} overcharge detected</span>
              </span>
            </div>
          )}
        </div>

        {/* How to use */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5">
          <h2 className="font-semibold text-blue-900 mb-3">How to Use These Letters</h2>
          <ol className="space-y-2">
            {[
              "Start with the Itemization Request to get a detailed bill",
              "Once you have the itemized bill, send the Dispute Letter",
              "If your insurer isn't cooperating, send the Insurance Appeal",
              "Fill in all [bracketed] fields with your specific information",
              "Send via certified mail with return receipt requested",
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-blue-800">
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs flex-shrink-0 mt-0.5">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>

        {/* Letters */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          {/* Tab nav */}
          <div className="border-b border-slate-200 flex">
            {(Object.entries(tabLabels) as [keyof typeof tabLabels, typeof tabLabels[keyof typeof tabLabels]][]).map(([key, val]) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`flex-1 px-3 py-3.5 text-xs font-medium transition ${
                  activeTab === key
                    ? "border-b-2 border-blue-600 text-blue-700 bg-blue-50"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                {val.label}
              </button>
            ))}
          </div>

          <div className="p-5">
            <p className="text-xs text-slate-500 mb-3">{tabLabels[activeTab].desc}</p>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 font-mono text-xs text-slate-700 max-h-72 overflow-y-auto whitespace-pre-wrap leading-relaxed">
              {currentLetter || (
                <span className="text-slate-400 italic">
                  Start by analyzing your bill to generate personalized letters.
                </span>
              )}
            </div>

            <div className="flex gap-2 mt-4">
              <button
                onClick={copyLetter}
                className="flex-1 border border-slate-300 text-slate-700 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-50 transition"
              >
                {copied ? "✓ Copied!" : "Copy Letter"}
              </button>
              <button
                onClick={downloadLetter}
                className="flex-1 bg-blue-600 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
              >
                Download .txt
              </button>
            </div>
          </div>
        </div>

        {/* Important notes */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
          <h3 className="font-semibold text-amber-900 mb-2">📌 Important Notes</h3>
          <ul className="space-y-1.5 text-sm text-amber-800">
            <li>• Replace all <strong>[bracketed text]</strong> with your actual information</li>
            <li>• Keep copies of all correspondence</li>
            <li>• Send letters via certified mail for legal proof of delivery</li>
            <li>• Providers must respond within 30 days in most states</li>
            <li>• These letters are templates — they do not constitute legal advice</li>
          </ul>
        </div>

        {/* Next steps */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
          <h3 className="font-semibold text-slate-900 mb-3">If the Provider Doesn't Respond</h3>
          <div className="space-y-2 text-sm text-slate-600">
            <p>
              <strong>File with CMS:</strong>{" "}
              <a href="https://www.cms.gov/medical-bill-rights/help" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                cms.gov/medical-bill-rights/help
              </a>
            </p>
            <p>
              <strong>File with CFPB:</strong>{" "}
              <a href="https://www.consumerfinance.gov/complaint" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                consumerfinance.gov/complaint
              </a>
            </p>
            <p>
              <strong>State AG:</strong> Search "[Your State] Attorney General consumer complaint"
            </p>
            <p>
              <strong>Federal IDR:</strong> For No Surprises Act violations, use the{" "}
              <a href="https://www.cms.gov/medical-bill-rights/help/dispute-a-bill" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                CMS dispute portal
              </a>
            </p>
          </div>
        </div>

        <div className="text-center text-sm space-x-4 text-slate-500 pb-4">
          <Link href="/analyze" className="hover:text-blue-600">Analyze Another Bill</Link>
          <Link href="/docs" className="hover:text-blue-600">Full Guide</Link>
          <Link href="/dashboard" className="hover:text-blue-600">My Disputes</Link>
        </div>
      </div>
    </div>
  );
}
