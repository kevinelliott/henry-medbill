"use client";

import { useState, useMemo } from "react";
import {
  PROCEDURES,
  STATE_PROTECTIONS,
  FEDERAL_PROTECTIONS,
  ALL_STATES,
  searchProcedures,
  getOverchargeMultiple,
  getOverchargePercent,
  getOverchargeSeverity,
  Procedure,
} from "@/lib/medical-data";
import { generateDisputeLetter, DisputeLetterData } from "@/lib/dispute-letter";

type Step = "landing" | "analyze" | "results" | "letter";

export default function Home() {
  const [step, setStep] = useState<Step>("landing");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProcedure, setSelectedProcedure] = useState<Procedure | null>(null);
  const [billedAmount, setBilledAmount] = useState("");
  const [stateAbbr, setStateAbbr] = useState("");
  const [isInsured, setIsInsured] = useState(true);
  const [isEmergency, setIsEmergency] = useState(false);
  const [wasOutOfNetwork, setWasOutOfNetwork] = useState(false);

  // Letter form
  const [patientName, setPatientName] = useState("");
  const [patientAddress, setPatientAddress] = useState("");
  const [providerName, setProviderName] = useState("");
  const [providerAddress, setProviderAddress] = useState("");
  const [dateOfService, setDateOfService] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [letterGenerated, setLetterGenerated] = useState("");
  const [showLetterPreview, setShowLetterPreview] = useState(false);

  const searchResults = useMemo(() => searchProcedures(searchQuery), [searchQuery]);
  const billed = parseFloat(billedAmount) || 0;
  const stateProtection = STATE_PROTECTIONS[stateAbbr] || null;
  const multiple = selectedProcedure ? getOverchargeMultiple(billed, selectedProcedure.medicareRate) : 0;
  const pctOver = selectedProcedure ? getOverchargePercent(billed, selectedProcedure.medicareRate) : 0;
  const severity = getOverchargeSeverity(multiple);
  const fairPrice = selectedProcedure ? Math.round(selectedProcedure.medicareRate * 2.5) : 0;
  const potentialSavings = billed - fairPrice;

  function handleAnalyze() {
    if (!selectedProcedure || !billed || !stateAbbr) return;
    setStep("results");
  }

  function handleGenerateLetter() {
    if (!selectedProcedure || !patientName) return;
    const data: DisputeLetterData = {
      patientName,
      patientAddress,
      providerName,
      providerAddress,
      dateOfService,
      accountNumber,
      procedure: selectedProcedure,
      billedAmount: billed,
      stateProtection,
      stateAbbr,
      isInsured,
      isEmergency,
      wasOutOfNetwork,
    };
    const letter = generateDisputeLetter(data);
    setLetterGenerated(letter);
    setShowLetterPreview(true);
  }

  function downloadLetter() {
    const blob = new Blob([letterGenerated], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `dispute-letter-${accountNumber || "medbill"}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  // ═══ LANDING PAGE ═══
  if (step === "landing") {
    return (
      <div className="min-h-screen">
        {/* Hero */}
        <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white">
          <div className="max-w-5xl mx-auto px-6 py-20">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 bg-red-500/20 border border-red-400/30 rounded-full px-4 py-1.5 text-sm font-medium text-red-200 mb-6">
                🚨 80% of hospital bills contain errors
              </div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                Your Hospital Charged You<br />
                <span className="text-red-400">5x More</span> Than Medicare Pays
              </h1>
              <p className="text-xl text-blue-200 max-w-2xl mx-auto mb-8">
                Compare your medical bill against Medicare rates. Get state-specific legal protections.
                Generate a professional dispute letter in minutes — not hours with a lawyer.
              </p>
              <button
                onClick={() => setStep("analyze")}
                className="bg-white text-blue-900 font-bold text-lg px-8 py-4 rounded-xl hover:bg-blue-50 transition shadow-xl"
              >
                Analyze My Bill — Free →
              </button>
              <p className="text-blue-300 text-sm mt-3">Free analysis. Dispute letter included.</p>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="bg-white border-b">
          <div className="max-w-5xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-900">$2,300</div>
              <div className="text-sm text-slate-500">Avg savings per dispute</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-900">80%</div>
              <div className="text-sm text-slate-500">Bills with errors</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-900">57%</div>
              <div className="text-sm text-slate-500">Disputes result in reduction</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-900">50</div>
              <div className="text-sm text-slate-500">States covered</div>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="max-w-5xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: "🔍", title: "1. Enter Your Bill", desc: "Select the procedure and enter what you were charged. We compare against Medicare reimbursement rates." },
              { icon: "⚖️", title: "2. See Your Rights", desc: "Get state-specific legal protections, including the No Surprises Act, balance billing bans, and dispute processes." },
              { icon: "📄", title: "3. Get Your Dispute Letter", desc: "Generate a professional dispute letter with legal citations, overcharge analysis, and specific demands." },
            ].map((s) => (
              <div key={s.title} className="bg-white rounded-xl p-6 shadow-sm border">
                <div className="text-4xl mb-4">{s.icon}</div>
                <h3 className="font-bold text-lg mb-2">{s.title}</h3>
                <p className="text-slate-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* The Problem */}
        <div className="bg-red-50 border-y border-red-100">
          <div className="max-w-4xl mx-auto px-6 py-16">
            <h2 className="text-3xl font-bold text-center mb-8 text-red-900">The Hospital Pricing Crisis</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { stat: "3x–10x", desc: "How much hospitals typically charge above Medicare rates" },
                { stat: "$400B", desc: "Annual medical debt in the United States" },
                { stat: "100M+", desc: "Americans carrying medical debt" },
                { stat: "66.5%", desc: "Bankruptcies related to medical bills" },
              ].map((s) => (
                <div key={s.stat} className="bg-white rounded-lg p-5 border border-red-200">
                  <div className="text-2xl font-bold text-red-700">{s.stat}</div>
                  <div className="text-slate-600 text-sm mt-1">{s.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Legal Protections */}
        <div className="max-w-4xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold text-center mb-4">You Have More Rights Than You Think</h2>
          <p className="text-center text-slate-500 mb-10">Federal and state laws protect you from surprise and unfair medical bills</p>
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h3 className="font-bold text-blue-900 text-lg">🏛️ No Surprises Act (Federal)</h3>
              <p className="text-slate-600 mt-2">Since January 2022, you cannot be surprise-billed for emergency services or by out-of-network providers at in-network facilities. Uninsured patients have the right to a Good Faith Estimate — if the bill exceeds it by $400+, you can dispute.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-xl p-6">
              <h3 className="font-bold text-green-900 text-lg">📋 Hospital Price Transparency Rule</h3>
              <p className="text-slate-600 mt-2">All hospitals MUST publish their prices online in machine-readable format. If they don&apos;t, they face up to $2M/year in penalties. Use this data to verify your charges.</p>
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-6">
              <h3 className="font-bold text-purple-900 text-lg">🗺️ State Surprise Billing Laws</h3>
              <p className="text-slate-600 mt-2">20+ states have their own surprise billing protections — many stronger than federal law. States like NY, CA, TX, and GA have mandatory arbitration, balance billing bans, and penalties up to $25,000 per violation.</p>
            </div>
          </div>
        </div>

        {/* Common Overcharges */}
        <div className="bg-slate-100 border-y">
          <div className="max-w-4xl mx-auto px-6 py-16">
            <h2 className="text-3xl font-bold text-center mb-8">Common Overcharges</h2>
            <div className="space-y-3">
              {[
                { name: "ER Visit (Level 3)", medicare: "$233", typical: "$800–$3,000", markup: "3x–13x" },
                { name: "Chest X-Ray", medicare: "$28", typical: "$150–$1,000", markup: "5x–36x" },
                { name: "Blood Draw", medicare: "$3", typical: "$15–$100", markup: "5x–33x" },
                { name: "CBC Blood Test", medicare: "$8", typical: "$30–$250", markup: "4x–31x" },
                { name: "MRI (Lumbar)", medicare: "$248", typical: "$1,000–$6,000", markup: "4x–24x" },
                { name: "CT Scan (Abdomen)", medicare: "$225", typical: "$800–$5,000", markup: "4x–22x" },
              ].map((r) => (
                <div key={r.name} className="bg-white rounded-lg p-4 flex items-center justify-between border">
                  <div>
                    <span className="font-medium">{r.name}</span>
                    <span className="text-slate-400 text-sm ml-2">Medicare: {r.medicare}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-600 text-sm">{r.typical}</span>
                    <span className="text-red-600 font-bold ml-3">{r.markup}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-blue-900 text-white">
          <div className="max-w-3xl mx-auto px-6 py-16 text-center">
            <h2 className="text-3xl font-bold mb-4">Stop Overpaying for Healthcare</h2>
            <p className="text-blue-200 mb-8">Lawyers charge $300–$500 for a dispute letter. We generate one for free using real Medicare data and your state&apos;s laws.</p>
            <button
              onClick={() => setStep("analyze")}
              className="bg-white text-blue-900 font-bold text-lg px-8 py-4 rounded-xl hover:bg-blue-50 transition"
            >
              Analyze My Bill — Free →
            </button>
          </div>
        </div>

        <footer className="bg-slate-900 text-slate-400 text-center py-6 text-sm">
          MedBill Shield is for informational purposes only and does not constitute legal advice.
          Consult a healthcare attorney for specific legal guidance.
        </footer>
      </div>
    );
  }

  // ═══ ANALYZE STEP ═══
  if (step === "analyze") {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="bg-blue-900 text-white py-4 px-6">
          <div className="max-w-3xl mx-auto flex items-center justify-between">
            <button onClick={() => setStep("landing")} className="text-blue-200 hover:text-white">← Back</button>
            <h1 className="font-bold text-lg">MedBill Shield</h1>
            <div />
          </div>
        </div>

        <div className="max-w-2xl mx-auto px-6 py-10">
          <h2 className="text-2xl font-bold mb-2">Analyze Your Medical Bill</h2>
          <p className="text-slate-500 mb-8">We&apos;ll compare your charges against Medicare rates and show your legal options.</p>

          {/* Procedure Search */}
          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2">What procedure were you billed for?</label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setSelectedProcedure(null); }}
              placeholder="Search by name or CPT code (e.g., 'ER visit', 'MRI', '99283')"
              className="w-full border rounded-lg px-4 py-3 text-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
            {searchQuery && !selectedProcedure && searchResults.length > 0 && (
              <div className="mt-2 bg-white border rounded-lg shadow-lg max-h-64 overflow-y-auto">
                {searchResults.map((p) => (
                  <button
                    key={p.cpt}
                    onClick={() => { setSelectedProcedure(p); setSearchQuery(p.name); }}
                    className="w-full text-left px-4 py-3 hover:bg-blue-50 border-b last:border-0"
                  >
                    <div className="font-medium">{p.name}</div>
                    <div className="text-sm text-slate-500">CPT {p.cpt} · Medicare: ${p.medicareRate} · {p.description}</div>
                  </button>
                ))}
              </div>
            )}
            {selectedProcedure && (
              <div className="mt-2 bg-blue-50 border border-blue-200 rounded-lg px-4 py-3">
                <div className="font-medium text-blue-900">{selectedProcedure.name} (CPT {selectedProcedure.cpt})</div>
                <div className="text-sm text-blue-700">Medicare rate: ${selectedProcedure.medicareRate} · Typical: ${selectedProcedure.typicalChargedRange[0]}–${selectedProcedure.typicalChargedRange[1]}</div>
              </div>
            )}
          </div>

          {/* Billed Amount */}
          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2">How much were you billed?</label>
            <div className="relative">
              <span className="absolute left-4 top-3.5 text-slate-400 text-lg">$</span>
              <input
                type="number"
                value={billedAmount}
                onChange={(e) => setBilledAmount(e.target.value)}
                placeholder="0.00"
                className="w-full border rounded-lg pl-8 pr-4 py-3 text-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
          </div>

          {/* State */}
          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2">Your state</label>
            <select
              value={stateAbbr}
              onChange={(e) => setStateAbbr(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 text-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            >
              <option value="">Select state...</option>
              {ALL_STATES.map((s) => (
                <option key={s} value={s}>{STATE_PROTECTIONS[s]?.state || s}</option>
              ))}
            </select>
          </div>

          {/* Context */}
          <div className="mb-6 space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={isEmergency} onChange={(e) => setIsEmergency(e.target.checked)} className="w-5 h-5 rounded" />
              <span>This was an emergency visit</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={wasOutOfNetwork} onChange={(e) => setWasOutOfNetwork(e.target.checked)} className="w-5 h-5 rounded" />
              <span>Provider was out-of-network</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={!isInsured} onChange={(e) => setIsInsured(!e.target.checked)} className="w-5 h-5 rounded" />
              <span>I am uninsured / self-pay</span>
            </label>
          </div>

          <button
            onClick={handleAnalyze}
            disabled={!selectedProcedure || !billed || !stateAbbr}
            className="w-full bg-blue-700 text-white font-bold text-lg py-4 rounded-xl hover:bg-blue-800 transition disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Analyze My Bill →
          </button>
        </div>
      </div>
    );
  }

  // ═══ RESULTS ═══
  if (step === "results" && selectedProcedure) {
    const severityColors: Record<string, string> = {
      green: "bg-green-100 border-green-300 text-green-800",
      yellow: "bg-yellow-100 border-yellow-300 text-yellow-800",
      orange: "bg-orange-100 border-orange-300 text-orange-800",
      red: "bg-red-100 border-red-300 text-red-800",
    };
    const meterPct = Math.min((multiple / 10) * 100, 100);
    const meterColor = severity.color === "green" ? "bg-green-500" : severity.color === "yellow" ? "bg-yellow-500" : severity.color === "orange" ? "bg-orange-500" : "bg-red-500";

    return (
      <div className="min-h-screen bg-slate-50">
        <div className="bg-blue-900 text-white py-4 px-6">
          <div className="max-w-3xl mx-auto flex items-center justify-between">
            <button onClick={() => setStep("analyze")} className="text-blue-200 hover:text-white">← Edit</button>
            <h1 className="font-bold text-lg">MedBill Shield</h1>
            <div />
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-6 py-10">
          {/* Overcharge Card */}
          <div className={`rounded-xl border-2 p-6 mb-8 ${severityColors[severity.color]}`}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold">{severity.level} Overcharge Detected</h2>
                <p className="mt-1">{severity.message}</p>
              </div>
              <div className="text-right">
                <div className="text-4xl font-black">{multiple}x</div>
                <div className="text-sm opacity-75">Medicare rate</div>
              </div>
            </div>
            <div className="w-full bg-white/50 rounded-full h-4 mt-2">
              <div className={`h-4 rounded-full ${meterColor} transition-all`} style={{ width: `${meterPct}%` }} />
            </div>
            <div className="flex justify-between text-xs mt-1 opacity-60">
              <span>1x (Medicare)</span>
              <span>2.5x (Fair)</span>
              <span>5x</span>
              <span>10x+</span>
            </div>
          </div>

          {/* Breakdown */}
          <div className="bg-white rounded-xl border p-6 mb-6">
            <h3 className="font-bold text-lg mb-4">Bill Breakdown</h3>
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b">
                <span className="text-slate-600">Procedure</span>
                <span className="font-medium">{selectedProcedure.name} (CPT {selectedProcedure.cpt})</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-slate-600">You Were Charged</span>
                <span className="font-bold text-red-600 text-lg">${billed.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-slate-600">Medicare Pays</span>
                <span className="font-medium">${selectedProcedure.medicareRate.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-slate-600">Typical Range</span>
                <span className="font-medium">${selectedProcedure.typicalChargedRange[0].toLocaleString()}–${selectedProcedure.typicalChargedRange[1].toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-slate-600">Fair Price (250% Medicare)</span>
                <span className="font-bold text-green-700">${fairPrice.toLocaleString()}</span>
              </div>
              {potentialSavings > 0 && (
                <div className="flex justify-between py-2 bg-green-50 rounded px-3">
                  <span className="font-semibold text-green-800">Potential Savings</span>
                  <span className="font-black text-green-700 text-xl">${potentialSavings.toLocaleString()}</span>
                </div>
              )}
            </div>
          </div>

          {/* Legal Protections */}
          <div className="bg-white rounded-xl border p-6 mb-6">
            <h3 className="font-bold text-lg mb-4">⚖️ Your Legal Protections</h3>
            <div className="space-y-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <h4 className="font-bold text-blue-900">Federal: No Surprises Act</h4>
                <ul className="mt-2 space-y-1 text-sm text-blue-800">
                  {FEDERAL_PROTECTIONS.noSurprisesAct.keyProvisions.slice(0, 4).map((p, i) => (
                    <li key={i}>• {p}</li>
                  ))}
                </ul>
              </div>

              {stateProtection?.surpriseBillingLaw && (
                <div className="bg-green-50 rounded-lg p-4">
                  <h4 className="font-bold text-green-900">
                    {stateProtection.state}: {stateProtection.stateLawName}
                  </h4>
                  <p className="text-xs text-green-700 mb-2">{stateProtection.stateLawCitation}</p>
                  <ul className="space-y-1 text-sm text-green-800">
                    {stateProtection.keyProtections.map((p, i) => (
                      <li key={i}>• {p}</li>
                    ))}
                  </ul>
                  {stateProtection.penaltyForViolation && (
                    <div className="mt-2 text-sm font-semibold text-red-700">
                      ⚠️ Violation penalty: {stateProtection.penaltyForViolation}
                    </div>
                  )}
                </div>
              )}

              {!stateProtection?.surpriseBillingLaw && stateAbbr && (
                <div className="bg-yellow-50 rounded-lg p-4">
                  <h4 className="font-bold text-yellow-900">{stateAbbr}: No Additional State Protections</h4>
                  <p className="text-sm text-yellow-800 mt-1">
                    Your state does not have a specific surprise billing law beyond the federal No Surprises Act.
                    Federal protections still apply to emergency services and out-of-network billing at in-network facilities.
                  </p>
                </div>
              )}

              {isEmergency && (
                <div className="bg-red-50 rounded-lg p-4">
                  <h4 className="font-bold text-red-900">🚨 Emergency Visit Protection</h4>
                  <p className="text-sm text-red-800 mt-1">
                    The No Surprises Act <strong>prohibits surprise billing for ALL emergency services</strong> regardless of network status.
                    You are only responsible for your in-network cost-sharing amount (copay/coinsurance).
                  </p>
                </div>
              )}

              {!isInsured && (
                <div className="bg-purple-50 rounded-lg p-4">
                  <h4 className="font-bold text-purple-900">💡 Uninsured / Self-Pay Rights</h4>
                  <p className="text-sm text-purple-800 mt-1">
                    You have the right to a <strong>Good Faith Estimate</strong> before scheduled services.
                    If your bill exceeds the estimate by $400+, you can dispute through the PPDR process.
                    Also ask about the hospital&apos;s <strong>charity care / financial assistance program</strong> — most nonprofit hospitals are required to offer one.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Dispute Actions */}
          <div className="bg-white rounded-xl border p-6 mb-6">
            <h3 className="font-bold text-lg mb-4">📋 Recommended Actions</h3>
            <div className="space-y-3">
              {[
                { num: "1", action: "Request an itemized bill", desc: "Ask for every charge broken down by CPT code. This often reveals duplicate charges, unbundled codes, and errors." },
                { num: "2", action: "Compare against published prices", desc: `Search "${providerName || "your hospital"} standard charges" for their required price transparency file.` },
                { num: "3", action: "Send a formal dispute letter", desc: "A written dispute creates a legal record and often triggers an internal review process." },
                { num: "4", action: "File complaints if unresolved", desc: `CMS (federal), ${stateProtection?.state || "your state"} Dept of Insurance, and CFPB (if sent to collections).` },
                { num: "5", action: "Request financial assistance", desc: "Most nonprofit hospitals must offer charity care. Ask for an application regardless of income." },
              ].map((a) => (
                <div key={a.num} className="flex gap-4 items-start">
                  <div className="bg-blue-100 text-blue-800 font-bold rounded-full w-8 h-8 flex items-center justify-center shrink-0">{a.num}</div>
                  <div>
                    <div className="font-semibold">{a.action}</div>
                    <div className="text-sm text-slate-500">{a.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Generate Letter CTA */}
          <button
            onClick={() => setStep("letter")}
            className="w-full bg-blue-700 text-white font-bold text-lg py-4 rounded-xl hover:bg-blue-800 transition shadow-lg"
          >
            Generate My Dispute Letter — Free →
          </button>
          <p className="text-center text-slate-400 text-sm mt-2">Includes legal citations and overcharge analysis</p>
        </div>
      </div>
    );
  }

  // ═══ LETTER GENERATION ═══
  if (step === "letter" && selectedProcedure) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="bg-blue-900 text-white py-4 px-6">
          <div className="max-w-3xl mx-auto flex items-center justify-between">
            <button onClick={() => setStep("results")} className="text-blue-200 hover:text-white">← Results</button>
            <h1 className="font-bold text-lg">MedBill Shield</h1>
            <div />
          </div>
        </div>

        <div className="max-w-2xl mx-auto px-6 py-10">
          {!showLetterPreview ? (
            <>
              <h2 className="text-2xl font-bold mb-2">Generate Your Dispute Letter</h2>
              <p className="text-slate-500 mb-8">Fill in your details. We&apos;ll generate a professional letter with legal citations.</p>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold mb-1">Your Full Name *</label>
                  <input type="text" value={patientName} onChange={(e) => setPatientName(e.target.value)} className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Jane Smith" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Your Address</label>
                  <input type="text" value={patientAddress} onChange={(e) => setPatientAddress(e.target.value)} className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="123 Main St, City, ST 12345" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Provider / Hospital Name</label>
                  <input type="text" value={providerName} onChange={(e) => setProviderName(e.target.value)} className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="General Hospital Billing Dept" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Provider Address</label>
                  <input type="text" value={providerAddress} onChange={(e) => setProviderAddress(e.target.value)} className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="456 Hospital Blvd, City, ST 12345" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1">Date of Service</label>
                    <input type="date" value={dateOfService} onChange={(e) => setDateOfService(e.target.value)} className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">Account / Reference #</label>
                    <input type="text" value={accountNumber} onChange={(e) => setAccountNumber(e.target.value)} className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="ACC-12345" />
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm">
                  <strong>Your letter will include:</strong>
                  <ul className="mt-2 space-y-1 text-blue-800">
                    <li>✓ Overcharge analysis ({multiple}x Medicare rate, {pctOver}% markup)</li>
                    <li>✓ No Surprises Act citations (Public Law 116-260)</li>
                    {stateProtection?.surpriseBillingLaw && <li>✓ {stateProtection.stateLawName} ({stateProtection.stateLawCitation})</li>}
                    <li>✓ Specific demand for adjustment to ${fairPrice.toLocaleString()}</li>
                    <li>✓ Request for itemized bill and chargemaster rates</li>
                    <li>✓ Escalation path (CMS, state insurance dept, CFPB)</li>
                  </ul>
                </div>

                <button
                  onClick={handleGenerateLetter}
                  disabled={!patientName}
                  className="w-full bg-blue-700 text-white font-bold text-lg py-4 rounded-xl hover:bg-blue-800 transition disabled:opacity-40"
                >
                  Generate Letter →
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Your Dispute Letter</h2>
                <button
                  onClick={downloadLetter}
                  className="bg-green-600 text-white font-semibold px-6 py-2.5 rounded-lg hover:bg-green-700 transition"
                >
                  ⬇ Download .txt
                </button>
              </div>

              <div className="bg-white border rounded-xl p-6 shadow-sm">
                <pre className="whitespace-pre-wrap text-sm font-mono leading-relaxed text-slate-800">{letterGenerated}</pre>
              </div>

              <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm">
                <strong>📋 Next Steps:</strong>
                <ol className="mt-2 space-y-1 text-yellow-800 list-decimal ml-4">
                  <li>Download and review the letter. Customize any details.</li>
                  <li>Send via <strong>certified mail with return receipt</strong> (creates legal proof of delivery).</li>
                  <li>Keep a copy for your records with the certified mail tracking number.</li>
                  <li>If no response in 30 days, file complaints with CMS and your state insurance dept.</li>
                  <li>Do NOT pay the disputed amount while the dispute is active.</li>
                </ol>
              </div>

              <div className="mt-4 bg-slate-100 border rounded-lg p-4 text-xs text-slate-500">
                <strong>Disclaimer:</strong> This letter is generated for informational purposes only and does not constitute legal advice.
                For complex cases or amounts over $10,000, consider consulting a healthcare attorney or patient advocate.
                Medicare rates used as benchmarks are national averages and may vary by locality.
              </div>

              <button
                onClick={() => setStep("landing")}
                className="mt-6 w-full border-2 border-blue-700 text-blue-700 font-bold text-lg py-3 rounded-xl hover:bg-blue-50 transition"
              >
                Analyze Another Bill
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  return null;
}
