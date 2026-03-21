import Link from "next/link";
import { Nav } from "@/components/nav";

const TIERS = [
  {
    name: "Free Analysis",
    price: "$0",
    description: "Understand your bill in minutes.",
    features: [
      "Medicare rate comparison for 30+ CPT codes",
      "Red flag detection (overcharges, NSA violations)",
      "State-specific legal protections lookup",
      "50-state law database",
      "Estimated overbilling amount",
    ],
    cta: "Analyze My Bill",
    ctaHref: "/analyze",
    ctaStyle: "border border-slate-300 text-slate-800 hover:bg-slate-50",
    highlight: false,
  },
  {
    name: "Letter Pack",
    price: "$14.99",
    period: "one-time",
    description: "Everything you need to dispute your bill today.",
    features: [
      "Everything in Free Analysis",
      "Itemization Demand Letter",
      "Formal Dispute Letter with legal citations",
      "Insurance Appeal Letter",
      "No Surprises Act violation language",
      "State law citations specific to your state",
      "CMS complaint instructions",
      "Instant delivery · PDF + text",
    ],
    cta: "Get Your Letters",
    ctaHref: "/analyze",
    ctaStyle: "bg-blue-600 text-white hover:bg-blue-700",
    highlight: true,
    badge: "Most Popular",
  },
  {
    name: "Premium",
    price: "$49.99",
    period: "/ month",
    description: "For ongoing medical billing disputes.",
    features: [
      "Everything in Letter Pack",
      "Unlimited bill analyses",
      "Unlimited dispute letters",
      "Priority email support",
      "Dispute tracking dashboard",
      "Follow-up letter templates",
      "State AG complaint filing guide",
      "Cancel anytime",
    ],
    cta: "Start Free Trial",
    ctaHref: "/analyze",
    ctaStyle: "border border-slate-300 text-slate-800 hover:bg-slate-50",
    highlight: false,
    badge: "Coming Soon",
  },
];

const FAQ = [
  {
    q: "Is the $14.99 one-time or recurring?",
    a: "One-time. You pay once and get all 3 letters immediately. No subscription, no hidden fees.",
  },
  {
    q: "What if the letters don't work?",
    a: "We offer a 30-day money-back guarantee. If your provider doesn't respond or you're unsatisfied, we'll refund you.",
  },
  {
    q: "Are these letters legally valid?",
    a: "Yes. The letters cite applicable federal law (No Surprises Act) and your state's specific statutes. They're designed to compel a legal response from providers.",
  },
  {
    q: "What if I don't know my CPT code?",
    a: "You can search by procedure name (e.g., 'ER visit', 'MRI', 'blood test'). Our analyzer will suggest the correct CPT code.",
  },
  {
    q: "What is the No Surprises Act?",
    a: "Federal law (effective Jan 1, 2022) that bans surprise medical bills for emergency services and out-of-network care at in-network facilities. It also requires Good Faith Estimates for uninsured patients.",
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Nav />

      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-3">
            Simple, Transparent Pricing
          </h1>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            The average successful medical bill dispute saves $1,200. Our letter pack costs $14.99.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-14">
          {TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`relative bg-white rounded-2xl border p-6 flex flex-col ${
                tier.highlight
                  ? "border-blue-500 shadow-lg shadow-blue-100"
                  : "border-slate-200 shadow-sm"
              }`}
            >
              {tier.badge && (
                <div
                  className={`absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-semibold px-3 py-1 rounded-full ${
                    tier.badge === "Most Popular"
                      ? "bg-blue-600 text-white"
                      : "bg-slate-200 text-slate-600"
                  }`}
                >
                  {tier.badge}
                </div>
              )}

              <div className="mb-5">
                <h2 className="text-lg font-bold text-slate-900">{tier.name}</h2>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-3xl font-black text-slate-900">{tier.price}</span>
                  {tier.period && (
                    <span className="text-slate-400 text-sm">{tier.period}</span>
                  )}
                </div>
                <p className="text-slate-500 text-sm mt-1">{tier.description}</p>
              </div>

              <ul className="space-y-2.5 flex-1 mb-6">
                {tier.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span className="text-green-500 mt-0.5 flex-shrink-0">✓</span>
                    <span className="text-slate-700">{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={tier.ctaHref}
                className={`w-full text-center py-3 rounded-xl font-semibold text-sm transition ${tier.ctaStyle}`}
              >
                {tier.cta}
              </Link>
            </div>
          ))}
        </div>

        {/* Social proof */}
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 mb-12 text-center">
          <div className="flex justify-center gap-8 flex-wrap">
            {[
              { stat: "80%", label: "of hospital bills contain errors" },
              { stat: "3–5x", label: "average markup over Medicare" },
              { stat: "$1,200+", label: "average dispute savings" },
              { stat: "30 days", label: "providers must respond" },
            ].map(({ stat, label }) => (
              <div key={label}>
                <div className="text-2xl font-black text-blue-700">{stat}</div>
                <div className="text-xs text-blue-600">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {FAQ.map(({ q, a }) => (
              <div key={q} className="bg-white rounded-xl border border-slate-200 p-5">
                <h3 className="font-semibold text-slate-900 mb-1.5 text-sm">{q}</h3>
                <p className="text-slate-600 text-sm">{a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-10">
          <Link
            href="/analyze"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition"
          >
            Start Free Analysis →
          </Link>
          <p className="text-xs text-slate-400 mt-2">No credit card required for the free analysis</p>
        </div>
      </div>
    </div>
  );
}
