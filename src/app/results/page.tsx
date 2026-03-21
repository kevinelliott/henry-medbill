"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Nav } from "@/components/nav";
import type { StoredAnalysis } from "@/app/analyze/page";

export default function ResultsPage() {
  const router = useRouter();
  const [analysis, setAnalysis] = useState<StoredAnalysis | null>(null);
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = sessionStorage.getItem("billAnalysis");
      if (stored) {
        try {
          setAnalysis(JSON.parse(stored));
        } catch {
          // ignore parse error
        }
      }
    }
    setLoading(false);
  }, []);

  function handleCheckout() {
    setCheckoutLoading(true);
    fetch("/api/checkout", { method: "POST" })
      .then((r) => r.json())
      .then((data) => {
        if (data.url) window.location.href = data.url;
        else {
          alert("Payment system not configured. This is a demo.");
          setCheckoutLoading(false);
        }
      })
      .catch(() => {
        alert("Payment system not configured. This is a demo.");
        setCheckoutLoading(false);
      });
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Nav />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-slate-400">Loading…</div>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Nav />
        <div className="max-w-lg mx-auto px-4 py-20 text-center">
          <div className="text-5xl mb-4">🔍</div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">No Analysis Found</h1>
          <p className="text-slate-500 mb-6">
            Start by analyzing your bill to see your results here.
          </p>
          <Link
            href="/analyze"
            className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            Analyze My Bill
          </Link>
        </div>
      </div>
    );
  }

  const { billInfo, overchargeMultiple, overchargeAmount, severity, redFlags, stateProtection } = analysis;
  const billed = parseFloat(String(billInfo.billedAmount)) || 0;
  const proc = billInfo.procedure!;

  const severityBg =
    severity.color === "red"
      ? "from-red-600 to-red-700"
      : severity.color === "orange"
      ? "from-orange-500 to-orange-600"
      : severity.color === "yellow"
      ? "from-yellow-500 to-yellow-600"
      : "from-green-500 to-green-600";

  return (
    <div className="min-h-screen bg-slate-50">
      <Nav />

      <div className="max-w-2xl mx-auto px-4 py-8 space-y-5">
        {/* Header card */}
        <div className={`bg-gradient-to-br ${severityBg} rounded-2xl p-6 text-white`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold">{severity.level} Overcharge</h1>
              <p className="text-white/80 text-sm mt-0.5">{proc.name} (CPT {proc.cpt})</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-black">{overchargeMultiple.toFixed(1)}x</div>
              <div className="text-white/80 text-xs">Medicare rate</div>
            </div>
          </div>
          <p className="text-sm text-white/90">{severity.message}</p>
        </div>

        {/* Bill breakdown */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <h2 className="font-semibold text-slate-900 mb-4">Bill Breakdown</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-slate-100">
              <span className="text-sm text-slate-600">Procedure</span>
              <span className="text-sm font-medium text-slate-900">{proc.name}</span>
            </div>
            {billInfo.providerName && (
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-sm text-slate-600">Provider</span>
                <span className="text-sm font-medium text-slate-900">{billInfo.providerName}</span>
              </div>
            )}
            {billInfo.dateOfService && (
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-sm text-slate-600">Date of Service</span>
                <span className="text-sm font-medium text-slate-900">{billInfo.dateOfService}</span>
              </div>
            )}
            <div className="flex justify-between items-center py-2 border-b border-slate-100">
              <span className="text-sm text-slate-600">Amount Billed</span>
              <span className="text-sm font-bold text-red-600">${billed.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-slate-100">
              <span className="text-sm text-slate-600">Medicare Rate</span>
              <span className="text-sm font-medium text-green-600">${proc.medicareRate.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-slate-100">
              <span className="text-sm text-slate-600">Markup Multiple</span>
              <span className={`text-sm font-bold ${severity.color === "green" ? "text-green-600" : severity.color === "yellow" ? "text-yellow-600" : "text-red-600"}`}>
                {overchargeMultiple.toFixed(1)}x Medicare
              </span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-slate-600">Potential Savings</span>
              <span className="text-sm font-bold text-blue-600">
                Up to ${overchargeAmount > 0 ? overchargeAmount.toLocaleString(undefined, { maximumFractionDigits: 0 }) : Math.round(billed * 0.6).toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Red flags */}
        {redFlags.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <h2 className="font-semibold text-slate-900 mb-4">
              {redFlags.length} Violation{redFlags.length > 1 ? "s" : ""} / Issue{redFlags.length > 1 ? "s" : ""} Found
            </h2>
            <div className="space-y-3">
              {redFlags.map((flag) => (
                <div
                  key={flag.id}
                  className={`rounded-xl p-4 border ${
                    flag.severity === "critical"
                      ? "bg-red-50 border-red-200"
                      : "bg-yellow-50 border-yellow-200"
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <span className="text-base">{flag.severity === "critical" ? "🚨" : "⚠️"}</span>
                    <div>
                      <h3 className={`font-semibold text-sm ${flag.severity === "critical" ? "text-red-800" : "text-yellow-800"}`}>
                        {flag.title}
                      </h3>
                      <p className={`text-xs mt-1 ${flag.severity === "critical" ? "text-red-700" : "text-yellow-700"}`}>
                        {flag.description}
                      </p>
                      {flag.law && (
                        <p className="text-xs mt-1 text-slate-500 font-medium">
                          Applicable law: {flag.law}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* State protections */}
        {stateProtection && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <h2 className="font-semibold text-slate-900 mb-4">
              {stateProtection.state} State Protections
            </h2>
            <div className={`rounded-xl p-4 border ${stateProtection.surpriseBillingLaw ? "bg-green-50 border-green-200" : "bg-slate-50 border-slate-200"}`}>
              {stateProtection.stateLawName && (
                <p className="text-sm font-semibold text-slate-900 mb-2">{stateProtection.stateLawName}</p>
              )}
              <ul className="space-y-1.5">
                {stateProtection.keyProtections.map((p, i) => (
                  <li key={i} className="text-xs text-slate-700 flex items-start gap-1.5">
                    <span className="text-green-500 mt-0.5">✓</span>
                    {p}
                  </li>
                ))}
              </ul>
              {stateProtection.penaltyForViolation && (
                <p className="text-xs text-orange-600 mt-2 font-medium">
                  Penalty for violation: {stateProtection.penaltyForViolation}
                </p>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-2">
              <strong>Dispute process:</strong> {stateProtection.disputeProcess}
            </p>
          </div>
        )}

        {/* CTA */}
        <div className="bg-gradient-to-br from-blue-700 to-indigo-800 rounded-2xl p-6 text-white text-center">
          <h2 className="text-xl font-bold mb-1">Ready to Fight Back?</h2>
          <p className="text-blue-200 text-sm mb-4">
            Get 3 professionally written dispute letters with your specific legal citations — ready to send.
          </p>
          <div className="grid grid-cols-3 gap-2 mb-5 text-xs">
            {["📄 Itemization\nDemand", "✉️ Formal\nDispute Letter", "📋 Insurance\nAppeal"].map((item, i) => (
              <div key={i} className="bg-white/10 rounded-lg p-2.5 whitespace-pre-line leading-tight">
                {item}
              </div>
            ))}
          </div>
          <button
            onClick={handleCheckout}
            disabled={checkoutLoading}
            className="w-full bg-white text-blue-700 py-3 rounded-xl font-bold hover:bg-blue-50 transition disabled:opacity-60"
          >
            {checkoutLoading ? "Redirecting…" : "Get Your Dispute Letters — $14.99"}
          </button>
          <p className="text-blue-300 text-xs mt-2">One-time payment · Instant delivery · 30-day guarantee</p>
        </div>

        <div className="text-center text-sm space-x-4 text-slate-500">
          <Link href="/analyze" className="hover:text-blue-600">Analyze Another Bill</Link>
          <Link href="/docs" className="hover:text-blue-600">DIY Guide</Link>
          <Link href="/pricing" className="hover:text-blue-600">Pricing</Link>
        </div>
      </div>
    </div>
  );
}
