import Link from "next/link";
import { Nav } from "@/components/nav";

const FEATURES = [
  {
    icon: "📊",
    title: "Medicare Rate Comparison",
    description:
      "Compare your charges to the 2024 Medicare reimbursement rate — the most reliable benchmark for what procedures actually cost. If Medicare pays $45 for a chest X-ray and you were charged $800, you have clear grounds for dispute.",
    detail:
      "Covers 30+ common CPT codes including ER visits (levels 1–5), imaging (MRI, CT, X-ray), lab work, surgeries, and office visits.",
    badge: "Free",
    badgeColor: "bg-green-100 text-green-700",
  },
  {
    icon: "⚖️",
    title: "No Surprises Act Compliance Check",
    description:
      "The No Surprises Act (2022) is one of the most powerful consumer protection laws in healthcare. We automatically detect potential violations including surprise out-of-network bills, balance billing at in-network facilities, and violations of Good Faith Estimate requirements.",
    detail:
      "Applicable to all emergency services nationwide and non-emergency services at in-network facilities. Effective January 1, 2022.",
    badge: "Free",
    badgeColor: "bg-green-100 text-green-700",
  },
  {
    icon: "🗺️",
    title: "50-State Law Database",
    description:
      "Many states have stronger protections than federal law. New York, California, Texas, Georgia, and Washington have landmark surprise billing laws. We identify which laws apply to your specific situation and state.",
    detail:
      "Includes state statute citations, penalty amounts, dispute processes, state AG complaint URLs, and medical debt statutes of limitations.",
    badge: "Free",
    badgeColor: "bg-green-100 text-green-700",
  },
  {
    icon: "✉️",
    title: "Dispute Letter Generation",
    description:
      "Professional dispute letters written with the specific legal citations that matter for your bill: the right CPT code, Medicare rate, applicable state and federal laws, and the correct escalation path if the provider doesn't respond.",
    detail:
      "3 letters: Itemization Demand, Formal Dispute (with NSA/state law citations), and Insurance Appeal.",
    badge: "$14.99",
    badgeColor: "bg-blue-100 text-blue-700",
  },
  {
    icon: "🔍",
    title: "Red Flag Detection",
    description:
      "Our analyzer automatically identifies the most common types of billing violations: charges exceeding 150% of Medicare, potential No Surprises Act violations, illegal balance billing, duplicate charges, and missing Good Faith Estimates.",
    detail:
      "Severity-coded (warning vs. critical) so you know which issues to prioritize.",
    badge: "Free",
    badgeColor: "bg-green-100 text-green-700",
  },
  {
    icon: "📋",
    title: "Itemization Request",
    description:
      "You have a legal right to an itemized bill. Studies show that itemized bills frequently reveal charges for services never received, duplicate line items, and inflated unit costs. Our letter demands full itemization within 30 days.",
    detail:
      "Includes all required legal language to compel a response under applicable law.",
    badge: "$14.99",
    badgeColor: "bg-blue-100 text-blue-700",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Enter Your Bill",
    desc: "Search for your procedure by name or CPT code. Enter the amount billed, your state, and your insurance status.",
  },
  {
    step: "02",
    title: "See the Red Flags",
    desc: "Our analyzer instantly identifies overcharges, No Surprises Act violations, and state law violations.",
  },
  {
    step: "03",
    title: "Know Your Rights",
    desc: "See exactly which federal and state laws protect you, with citations you can reference in your dispute.",
  },
  {
    step: "04",
    title: "Send the Letters",
    desc: "Get 3 professionally written dispute letters. Fill in your details and send via certified mail.",
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Nav />

      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-900 to-indigo-900 text-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">
            Everything You Need to Fight an Inflated Medical Bill
          </h1>
          <p className="text-blue-200 text-lg mb-6">
            80% of hospital bills contain errors. The average overcharge is $1,300.
            MedBill Shield gives you the tools the hospitals don't want you to have.
          </p>
          <Link
            href="/analyze"
            className="inline-block bg-white text-blue-800 px-8 py-3 rounded-xl font-bold hover:bg-blue-50 transition"
          >
            Analyze My Bill Free
          </Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12 space-y-12">
        {/* Features */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">Features</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {FEATURES.map((f) => (
              <div key={f.title} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{f.icon}</span>
                    <h3 className="font-bold text-slate-900">{f.title}</h3>
                  </div>
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full whitespace-nowrap ${f.badgeColor}`}>
                    {f.badge}
                  </span>
                </div>
                <p className="text-sm text-slate-600 mb-2">{f.description}</p>
                <p className="text-xs text-slate-400 italic">{f.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* How it works */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">How It Works</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {PROCESS_STEPS.map((s) => (
              <div key={s.step} className="flex items-start gap-4 bg-white rounded-2xl border border-slate-200 p-5">
                <div className="text-3xl font-black text-blue-100 flex-shrink-0">{s.step}</div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">{s.title}</h3>
                  <p className="text-sm text-slate-600">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stat bar */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 text-white">
          <h2 className="text-lg font-bold text-center mb-5">The Medical Billing Crisis</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { stat: "80%", label: "of bills have errors" },
              { stat: "3–5x", label: "average Medicare markup" },
              { stat: "$1,300", label: "average overcharge" },
              { stat: "72%", label: "dispute success rate" },
            ].map(({ stat, label }) => (
              <div key={label}>
                <div className="text-2xl font-black">{stat}</div>
                <div className="text-xs text-blue-200 mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-3">
            Ready to Dispute Your Bill?
          </h2>
          <p className="text-slate-500 mb-6 max-w-md mx-auto">
            Start with a free analysis. No account required. Get results in under 2 minutes.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link
              href="/analyze"
              className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition"
            >
              Analyze My Bill Free →
            </Link>
            <Link
              href="/pricing"
              className="border border-slate-300 text-slate-700 px-8 py-3 rounded-xl font-semibold hover:bg-slate-50 transition"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
