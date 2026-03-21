"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Nav } from "@/components/nav";
import {
  PROCEDURES,
  STATE_PROTECTIONS,
  FEDERAL_PROTECTIONS,
  ALL_STATES,
  searchProcedures,
  getOverchargeMultiple,
  getOverchargeSeverity,
  Procedure,
  StateProtection,
} from "@/lib/medical-data";

type InsuranceStatus = "uninsured" | "in-network" | "out-of-network" | "medicare";

interface BillInfo {
  providerName: string;
  procedure: Procedure | null;
  billedAmount: string;
  dateOfService: string;
  state: string;
  insuranceStatus: InsuranceStatus;
  isEmergency: boolean;
  wasOutOfNetwork: boolean;
}

interface RedFlag {
  id: string;
  title: string;
  description: string;
  severity: "warning" | "critical";
  law: string | null;
}

export interface StoredAnalysis {
  billInfo: BillInfo;
  overchargeMultiple: number;
  overchargeAmount: number;
  severity: { level: string; color: string; message: string };
  redFlags: RedFlag[];
  stateProtection: StateProtection | null;
  federalProtections: typeof FEDERAL_PROTECTIONS;
  timestamp: string;
}

type Step = 1 | 2 | 3 | 4;

const STEP_LABELS = [
  "Bill Info",
  "Red Flags",
  "Your Rights",
  "Next Steps",
];

export default function AnalyzePage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [billInfo, setBillInfo] = useState<BillInfo>({
    providerName: "",
    procedure: null,
    billedAmount: "",
    dateOfService: "",
    state: "",
    insuranceStatus: "insured" as InsuranceStatus,
    isEmergency: false,
    wasOutOfNetwork: false,
  });
  const [analysis, setAnalysis] = useState<StoredAnalysis | null>(null);

  const searchResults = useMemo(
    () => searchProcedures(searchQuery),
    [searchQuery]
  );

  function selectProcedure(proc: Procedure) {
    setBillInfo((b) => ({ ...b, procedure: proc }));
    setSearchQuery(proc.name);
    setShowDropdown(false);
  }

  function computeAnalysis(): StoredAnalysis {
    const proc = billInfo.procedure!;
    const billed = parseFloat(billInfo.billedAmount);
    const multiple = getOverchargeMultiple(billed, proc.medicareRate);
    const severity = getOverchargeSeverity(multiple);
    const stateProtection = STATE_PROTECTIONS[billInfo.state] || null;

    const redFlags: RedFlag[] = [];

    if (multiple > 5) {
      redFlags.push({
        id: "extreme-overcharge",
        title: "Extreme Overcharge Detected",
        description: `You were billed ${multiple.toFixed(1)}x the Medicare reimbursement rate. This is ${((multiple - 1) * 100).toFixed(0)}% above what Medicare pays for the same procedure.`,
        severity: "critical",
        law: "Hospital Price Transparency Rule (45 CFR 180)",
      });
    } else if (multiple > 3) {
      redFlags.push({
        id: "excessive-overcharge",
        title: "Excessive Overcharge",
        description: `You were billed ${multiple.toFixed(1)}x the Medicare rate. Charges above 3x Medicare are considered excessive and are strong grounds for dispute.`,
        severity: "critical",
        law: "No Surprises Act / Hospital Price Transparency Rule",
      });
    } else if (multiple > 1.5) {
      redFlags.push({
        id: "high-charge",
        title: "Charge Significantly Above Medicare Rate",
        description: `You were billed ${multiple.toFixed(1)}x the Medicare reimbursement rate. This is ${((multiple - 1) * 100).toFixed(0)}% above the Medicare benchmark.`,
        severity: "warning",
        law: null,
      });
    }

    if (billInfo.isEmergency && billInfo.wasOutOfNetwork) {
      redFlags.push({
        id: "nsa-violation",
        title: "Potential No Surprises Act Violation",
        description: "Emergency services are protected from surprise out-of-network billing by the No Surprises Act (2022). You should only be responsible for your in-network cost-sharing amount.",
        severity: "critical",
        law: "No Surprises Act — Public Law 116-260, Div. BB, Title I",
      });
    }

    if (billInfo.wasOutOfNetwork && billInfo.insuranceStatus === "in-network") {
      redFlags.push({
        id: "balance-billing",
        title: "Possible Illegal Balance Billing",
        description: "If you received care at an in-network facility, out-of-network providers (like anesthesiologists or radiologists) cannot balance bill you beyond your in-network cost-sharing.",
        severity: "critical",
        law: "No Surprises Act — 42 U.S.C. §300gg-111",
      });
    }

    if (stateProtection?.surpriseBillingLaw) {
      redFlags.push({
        id: "state-protection",
        title: `${stateProtection.state} State Law Protections Apply`,
        description: `${stateProtection.state} has a state-level surprise billing law (${stateProtection.stateLawName || "state law"}) that provides additional protections beyond federal law.`,
        severity: "warning",
        law: stateProtection.stateLawCitation ?? null,
      });
    }

    if (billInfo.insuranceStatus === "uninsured") {
      redFlags.push({
        id: "good-faith-estimate",
        title: "Right to Good Faith Estimate",
        description: "As an uninsured patient, you have the right to a Good Faith Estimate before receiving care. If the final bill exceeds the estimate by $400 or more, you can dispute it through CMS.",
        severity: "warning",
        law: "No Surprises Act — Good Faith Estimate requirement",
      });
    }

    const overchargeAmount = billed - proc.medicareRate * 2.5;

    return {
      billInfo,
      overchargeMultiple: multiple,
      overchargeAmount: Math.max(0, overchargeAmount),
      severity,
      redFlags,
      stateProtection,
      federalProtections: FEDERAL_PROTECTIONS,
      timestamp: new Date().toISOString(),
    };
  }

  function handleStep1Next() {
    if (!billInfo.procedure || !billInfo.billedAmount || !billInfo.state) return;
    const result = computeAnalysis();
    setAnalysis(result);
    if (typeof window !== "undefined") {
      sessionStorage.setItem("billAnalysis", JSON.stringify(result));
    }
    setStep(2);
  }

  function handleCheckout() {
    fetch("/api/checkout", { method: "POST" })
      .then((r) => r.json())
      .then((data) => {
        if (data.url) window.location.href = data.url;
        else alert("Payment system not configured. This is a demo.");
      })
      .catch(() => alert("Payment system not configured. This is a demo."));
  }

  const billed = parseFloat(billInfo.billedAmount) || 0;
  const isStep1Valid = billInfo.procedure && billed > 0 && billInfo.state;

  return (
    <div className="min-h-screen bg-slate-50">
      <Nav />

      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Step indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            {STEP_LABELS.map((label, i) => {
              const s = (i + 1) as Step;
              const isActive = step === s;
              const isDone = step > s;
              return (
                <div key={s} className="flex flex-col items-center flex-1">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mb-1 ${
                      isDone
                        ? "bg-green-500 text-white"
                        : isActive
                        ? "bg-blue-600 text-white"
                        : "bg-slate-200 text-slate-500"
                    }`}
                  >
                    {isDone ? "✓" : s}
                  </div>
                  <span
                    className={`text-xs text-center ${
                      isActive ? "text-blue-600 font-medium" : "text-slate-400"
                    }`}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="relative h-1 bg-slate-200 rounded-full mx-4">
            <div
              className="absolute top-0 left-0 h-1 bg-blue-600 rounded-full transition-all duration-300"
              style={{ width: `${((step - 1) / 3) * 100}%` }}
            />
          </div>
        </div>

        {/* Step 1: Bill Information */}
        {step === 1 && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <h1 className="text-2xl font-bold text-slate-900 mb-1">Analyze Your Bill</h1>
            <p className="text-slate-500 mb-6 text-sm">
              Enter your bill details to identify overcharges and legal violations.
            </p>

            <div className="space-y-5">
              {/* Provider */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Hospital / Provider Name <span className="text-slate-400">(optional)</span>
                </label>
                <input
                  type="text"
                  value={billInfo.providerName}
                  onChange={(e) => setBillInfo((b) => ({ ...b, providerName: e.target.value }))}
                  placeholder="e.g. General Hospital"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Procedure search */}
              <div className="relative">
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Procedure / CPT Code <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowDropdown(true);
                    if (!e.target.value) setBillInfo((b) => ({ ...b, procedure: null }));
                  }}
                  onFocus={() => setShowDropdown(true)}
                  placeholder="Search by name or CPT code (e.g. ER visit, 99285)"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {showDropdown && searchResults.length > 0 && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-lg max-h-60 overflow-auto">
                    {searchResults.map((proc) => (
                      <button
                        key={proc.cpt}
                        className="w-full text-left px-3 py-2.5 hover:bg-blue-50 border-b border-slate-100 last:border-0"
                        onClick={() => selectProcedure(proc)}
                      >
                        <div className="flex justify-between items-start gap-2">
                          <div>
                            <span className="text-sm font-medium text-slate-900">{proc.name}</span>
                            <span className="text-xs text-slate-500 ml-2">CPT {proc.cpt}</span>
                          </div>
                          <span className="text-xs text-green-600 font-medium whitespace-nowrap">
                            Medicare: ${proc.medicareRate}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">{proc.description}</p>
                      </button>
                    ))}
                  </div>
                )}
                {billInfo.procedure && (
                  <div className="mt-2 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex justify-between">
                      <span className="text-xs font-medium text-blue-800">{billInfo.procedure.name}</span>
                      <span className="text-xs text-blue-600">Medicare rate: <strong>${billInfo.procedure.medicareRate}</strong></span>
                    </div>
                  </div>
                )}
              </div>

              {/* Billed Amount */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Amount Billed <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-slate-400 text-sm">$</span>
                  <input
                    type="number"
                    value={billInfo.billedAmount}
                    onChange={(e) => setBillInfo((b) => ({ ...b, billedAmount: e.target.value }))}
                    placeholder="0.00"
                    min="0"
                    className="w-full border border-slate-300 rounded-lg pl-7 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                {billInfo.procedure && billed > 0 && (
                  <p className="text-xs mt-1 text-slate-500">
                    Typical range: ${billInfo.procedure.typicalChargedRange[0].toLocaleString()} –{" "}
                    ${billInfo.procedure.typicalChargedRange[1].toLocaleString()}
                  </p>
                )}
              </div>

              {/* Date of service */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Date of Service <span className="text-slate-400">(optional)</span>
                </label>
                <input
                  type="date"
                  value={billInfo.dateOfService}
                  onChange={(e) => setBillInfo((b) => ({ ...b, dateOfService: e.target.value }))}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* State */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Your State <span className="text-red-500">*</span>
                </label>
                <select
                  value={billInfo.state}
                  onChange={(e) => setBillInfo((b) => ({ ...b, state: e.target.value }))}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="">Select state…</option>
                  {ALL_STATES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              {/* Insurance status */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Insurance Status
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      ["uninsured", "Uninsured / Self-Pay"],
                      ["in-network", "Insured (In-Network)"],
                      ["out-of-network", "Insured (Out-of-Network)"],
                      ["medicare", "Medicare / Medicaid"],
                    ] as [InsuranceStatus, string][]
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => {
                        setBillInfo((b) => ({
                          ...b,
                          insuranceStatus: val,
                          wasOutOfNetwork: val === "out-of-network",
                        }));
                      }}
                      className={`text-left px-3 py-2.5 rounded-lg border text-sm transition ${
                        billInfo.insuranceStatus === val
                          ? "border-blue-500 bg-blue-50 text-blue-800 font-medium"
                          : "border-slate-200 hover:border-slate-300 text-slate-700"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Checkboxes */}
              <div className="space-y-3">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={billInfo.isEmergency}
                    onChange={(e) => setBillInfo((b) => ({ ...b, isEmergency: e.target.checked }))}
                    className="mt-0.5 w-4 h-4 text-blue-600"
                  />
                  <span className="text-sm text-slate-700">
                    This was an <strong>emergency</strong> visit or service
                  </span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={billInfo.wasOutOfNetwork}
                    onChange={(e) => setBillInfo((b) => ({ ...b, wasOutOfNetwork: e.target.checked }))}
                    className="mt-0.5 w-4 h-4 text-blue-600"
                  />
                  <span className="text-sm text-slate-700">
                    The provider was <strong>out-of-network</strong> (or I'm unsure)
                  </span>
                </label>
              </div>

              <button
                onClick={handleStep1Next}
                disabled={!isStep1Valid}
                className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold text-sm hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition mt-2"
              >
                Analyze My Bill →
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Red Flags */}
        {step === 2 && analysis && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold ${
                    analysis.severity.color === "red"
                      ? "bg-red-100 text-red-600"
                      : analysis.severity.color === "orange"
                      ? "bg-orange-100 text-orange-600"
                      : analysis.severity.color === "yellow"
                      ? "bg-yellow-100 text-yellow-600"
                      : "bg-green-100 text-green-600"
                  }`}
                >
                  {analysis.overchargeMultiple.toFixed(1)}x
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    {analysis.severity.level} Overcharge
                  </h2>
                  <p className="text-sm text-slate-500">{analysis.severity.message}</p>
                </div>
              </div>

              <div className="bg-slate-50 rounded-xl p-4 mb-4">
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div>
                    <div className="text-xs text-slate-500 mb-1">You Were Charged</div>
                    <div className="text-lg font-bold text-red-600">
                      ${parseFloat(billInfo.billedAmount).toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 mb-1">Medicare Pays</div>
                    <div className="text-lg font-bold text-green-600">
                      ${analysis.billInfo.procedure!.medicareRate.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 mb-1">Possible Savings</div>
                    <div className="text-lg font-bold text-blue-600">
                      ${analysis.overchargeAmount > 0 ? analysis.overchargeAmount.toLocaleString(undefined, { maximumFractionDigits: 0 }) : "TBD"}
                    </div>
                  </div>
                </div>
              </div>

              <h3 className="font-semibold text-slate-900 mb-3">
                {analysis.redFlags.length > 0 ? `${analysis.redFlags.length} Issue${analysis.redFlags.length > 1 ? "s" : ""} Found` : "No Violations Detected"}
              </h3>

              {analysis.redFlags.length === 0 && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-sm text-green-800">
                  Your bill appears to be within a reasonable range. You may still want to request an itemized bill to verify all charges.
                </div>
              )}

              <div className="space-y-3">
                {analysis.redFlags.map((flag) => (
                  <div
                    key={flag.id}
                    className={`rounded-xl p-4 border ${
                      flag.severity === "critical"
                        ? "bg-red-50 border-red-200"
                        : "bg-yellow-50 border-yellow-200"
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <span className="text-lg">{flag.severity === "critical" ? "🚨" : "⚠️"}</span>
                      <div>
                        <h4 className={`font-semibold text-sm ${flag.severity === "critical" ? "text-red-800" : "text-yellow-800"}`}>
                          {flag.title}
                        </h4>
                        <p className={`text-xs mt-1 ${flag.severity === "critical" ? "text-red-700" : "text-yellow-700"}`}>
                          {flag.description}
                        </p>
                        {flag.law && (
                          <p className="text-xs mt-1 font-medium text-slate-500">
                            Law: {flag.law}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="flex-1 border border-slate-300 text-slate-700 py-3 rounded-xl font-medium text-sm hover:bg-slate-50 transition"
              >
                ← Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-semibold text-sm hover:bg-blue-700 transition"
              >
                See Your Rights →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Your Legal Protections */}
        {step === 3 && analysis && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-1">Your Legal Protections</h2>
              <p className="text-sm text-slate-500 mb-5">
                These federal and state laws protect you from this exact type of overcharging.
              </p>

              {/* Federal protections */}
              <div className="mb-5">
                <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wider mb-3">
                  Federal Law
                </h3>
                <div className="space-y-3">
                  <div className="border border-blue-200 rounded-xl p-4 bg-blue-50">
                    <div className="flex items-start gap-3">
                      <span className="text-blue-600 text-xl">⚖️</span>
                      <div>
                        <h4 className="font-semibold text-blue-900 text-sm">
                          {FEDERAL_PROTECTIONS.noSurprisesAct.name}
                        </h4>
                        <p className="text-xs text-blue-700 mt-1">
                          {FEDERAL_PROTECTIONS.noSurprisesAct.citation} — effective {FEDERAL_PROTECTIONS.noSurprisesAct.effectiveDate}
                        </p>
                        <ul className="mt-2 space-y-1">
                          {FEDERAL_PROTECTIONS.noSurprisesAct.keyProvisions.slice(0, 3).map((p, i) => (
                            <li key={i} className="text-xs text-blue-800 flex items-start gap-1.5">
                              <span className="text-blue-400 mt-0.5">•</span>
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="border border-slate-200 rounded-xl p-4">
                    <div className="flex items-start gap-3">
                      <span className="text-slate-500 text-xl">🏥</span>
                      <div>
                        <h4 className="font-semibold text-slate-800 text-sm">
                          {FEDERAL_PROTECTIONS.hospitalPriceTransparency.name}
                        </h4>
                        <p className="text-xs text-slate-600 mt-1">
                          {FEDERAL_PROTECTIONS.hospitalPriceTransparency.requirement}
                        </p>
                        <p className="text-xs text-orange-600 mt-1 font-medium">
                          Penalty: {FEDERAL_PROTECTIONS.hospitalPriceTransparency.penalty}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* State protections */}
              {analysis.stateProtection && (
                <div>
                  <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wider mb-3">
                    {analysis.stateProtection.state} State Law
                  </h3>
                  <div className={`border rounded-xl p-4 ${analysis.stateProtection.surpriseBillingLaw ? "bg-green-50 border-green-200" : "bg-slate-50 border-slate-200"}`}>
                    <div className="flex items-start gap-3">
                      <span className="text-xl">
                        {analysis.stateProtection.surpriseBillingLaw ? "🛡️" : "📋"}
                      </span>
                      <div>
                        {analysis.stateProtection.stateLawName ? (
                          <>
                            <h4 className="font-semibold text-slate-900 text-sm">
                              {analysis.stateProtection.stateLawName}
                            </h4>
                            {analysis.stateProtection.stateLawCitation && (
                              <p className="text-xs text-slate-500 mt-0.5">
                                {analysis.stateProtection.stateLawCitation}
                              </p>
                            )}
                          </>
                        ) : (
                          <h4 className="font-semibold text-slate-900 text-sm">
                            Federal protections apply
                          </h4>
                        )}
                        <ul className="mt-2 space-y-1">
                          {analysis.stateProtection.keyProtections.map((p, i) => (
                            <li key={i} className="text-xs text-slate-700 flex items-start gap-1.5">
                              <span className="text-slate-400 mt-0.5">•</span>
                              {p}
                            </li>
                          ))}
                        </ul>
                        {analysis.stateProtection.penaltyForViolation && (
                          <p className="text-xs text-orange-600 mt-2 font-medium">
                            Penalty: {analysis.stateProtection.penaltyForViolation}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 mt-2">
                    Dispute process: {analysis.stateProtection.disputeProcess}
                  </p>
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(2)}
                className="flex-1 border border-slate-300 text-slate-700 py-3 rounded-xl font-medium text-sm hover:bg-slate-50 transition"
              >
                ← Back
              </button>
              <button
                onClick={() => setStep(4)}
                className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-semibold text-sm hover:bg-blue-700 transition"
              >
                See Next Steps →
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Next Steps / CTA */}
        {step === 4 && analysis && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-1">Your Action Plan</h2>
              <p className="text-sm text-slate-500 mb-5">
                Here's exactly what to do to dispute this bill and potentially save{" "}
                {analysis.overchargeAmount > 0
                  ? `$${analysis.overchargeAmount.toLocaleString(undefined, { maximumFractionDigits: 0 })}`
                  : "hundreds or thousands"}.
              </p>

              <div className="space-y-3 mb-6">
                {[
                  {
                    step: "1",
                    title: "Request an Itemized Bill",
                    desc: "You have a legal right to an itemized bill. This often reveals charges for services never received.",
                    icon: "📄",
                  },
                  {
                    step: "2",
                    title: "Compare to Medicare Rates",
                    desc: `Medicare pays $${analysis.billInfo.procedure!.medicareRate} for this procedure. Use this as your benchmark.`,
                    icon: "📊",
                  },
                  {
                    step: "3",
                    title: "Send a Formal Dispute Letter",
                    desc: "A written dispute with legal citations forces the provider to respond within 30 days.",
                    icon: "✉️",
                  },
                  {
                    step: "4",
                    title: "File a Complaint if Ignored",
                    desc: `Report to CMS${analysis.stateProtection?.surpriseBillingLaw ? `, the ${analysis.stateProtection.state} Insurance Department,` : ""} and your state AG if the provider doesn't respond.`,
                    icon: "📢",
                  },
                  {
                    step: "5",
                    title: "Use Independent Dispute Resolution",
                    desc: "For No Surprises Act violations, federal IDR is available at no cost to you.",
                    icon: "⚖️",
                  },
                ].map((item) => (
                  <div key={item.step} className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      {item.step}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span>{item.icon}</span>
                        <h4 className="text-sm font-semibold text-slate-900">{item.title}</h4>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-5 text-white text-center">
                <div className="text-2xl mb-2">✉️</div>
                <h3 className="text-lg font-bold mb-1">Get Your Dispute Letter Package</h3>
                <p className="text-blue-200 text-sm mb-1">
                  3 professionally written letters with legal citations specific to your bill:
                </p>
                <ul className="text-blue-100 text-sm mb-4 space-y-0.5">
                  <li>• Itemization Demand Letter</li>
                  <li>• Formal Dispute Letter (with No Surprises Act citations)</li>
                  <li>• Insurance Appeal Letter</li>
                </ul>
                <button
                  onClick={handleCheckout}
                  className="bg-white text-blue-700 px-6 py-3 rounded-xl font-bold text-sm hover:bg-blue-50 transition w-full"
                >
                  Get Letters for $14.99
                </button>
                <p className="text-blue-300 text-xs mt-2">One-time payment · Instant delivery</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(3)}
                className="flex-1 border border-slate-300 text-slate-700 py-3 rounded-xl font-medium text-sm hover:bg-slate-50 transition"
              >
                ← Back
              </button>
              <Link
                href="/results"
                className="flex-1 border border-blue-300 text-blue-600 py-3 rounded-xl font-medium text-sm hover:bg-blue-50 transition text-center"
              >
                View Full Analysis
              </Link>
            </div>

            <p className="text-center text-xs text-slate-400">
              <Link href="/" className="hover:underline">Start over</Link> ·{" "}
              <Link href="/docs" className="hover:underline">Read the guide</Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
