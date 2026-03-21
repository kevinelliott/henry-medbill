import Link from "next/link";
import { Nav } from "@/components/nav";

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Nav />

      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-slate-900 mb-3">
            The Complete Guide to Disputing Medical Bills
          </h1>
          <p className="text-slate-500 text-lg">
            Everything you need to know to fight back against inflated hospital charges —
            step by step, with specific laws and tactics.
          </p>
        </div>

        {/* Table of contents */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 mb-8">
          <h2 className="font-bold text-blue-900 mb-3">Table of Contents</h2>
          <ol className="space-y-1.5 text-sm text-blue-800">
            {[
              "Why Hospital Bills Are Wrong 80% of the Time",
              "Your Legal Rights (No Surprises Act Explained)",
              "Step 1: Get an Itemized Bill",
              "Step 2: Compare to Medicare Rates",
              "Step 3: Identify Violations",
              "Step 4: Send a Dispute Letter",
              "Step 5: Escalate if Ignored",
              "State-Specific Resources",
              "Common Billing Mistakes to Look For",
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="text-blue-400">{i + 1}.</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="prose prose-slate max-w-none space-y-10">
          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">
              1. Why Hospital Bills Are Wrong 80% of the Time
            </h2>
            <div className="text-slate-600 space-y-3 text-sm leading-relaxed">
              <p>
                A 2022 analysis by the Medical Billing Advocates of America found that up to 80% of hospital
                bills contain at least one error. Common problems include charges for services not rendered,
                duplicate billing, upcoding (billing for a more expensive procedure than was performed), and
                charges that violate federal law.
              </p>
              <p>
                The core issue is that hospitals have something called a "chargemaster" — an internal price
                list that is often 300–500% higher than what Medicare actually pays. When you're billed at
                chargemaster rates, you're paying a price that no insurance company actually pays.
              </p>
              <p>
                Medicare rates are set annually by the Centers for Medicare & Medicaid Services (CMS) and
                represent what the federal government considers a reasonable payment for each procedure.
                Using Medicare rates as a benchmark, you can quickly identify whether your bill is in a
                reasonable range.
              </p>
              <div className="bg-slate-100 rounded-xl p-4">
                <p className="font-semibold text-slate-800 mb-2">Example: Chest X-Ray (CPT 71046)</p>
                <ul className="space-y-1 text-xs">
                  <li>Medicare reimburses: <strong>$45</strong></li>
                  <li>Typical hospital charge: <strong>$200–$900</strong></li>
                  <li>What that means: you may be billed 4–20x the Medicare rate</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">
              2. Your Legal Rights (No Surprises Act Explained)
            </h2>
            <div className="text-slate-600 space-y-3 text-sm leading-relaxed">
              <p>
                The No Surprises Act (effective January 1, 2022) is the most significant patient billing
                protection law in decades. Here's what it does:
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 space-y-2">
                <h3 className="font-semibold text-blue-900">Key Protections:</h3>
                <ul className="space-y-1.5 text-xs text-blue-800">
                  <li className="flex gap-2"><span>✓</span> <span><strong>Emergency services:</strong> Cannot be surprise-billed for emergency care, regardless of network status</span></li>
                  <li className="flex gap-2"><span>✓</span> <span><strong>In-network facilities:</strong> OON providers at in-network hospitals cannot balance bill you</span></li>
                  <li className="flex gap-2"><span>✓</span> <span><strong>Good Faith Estimate:</strong> Uninsured patients must receive a cost estimate before scheduled services</span></li>
                  <li className="flex gap-2"><span>✓</span> <span><strong>PPDR process:</strong> If actual bill exceeds estimate by $400+, you can dispute through CMS</span></li>
                  <li className="flex gap-2"><span>✓</span> <span><strong>Air ambulance:</strong> Protections also apply to air ambulance services</span></li>
                </ul>
              </div>
              <p>
                <strong>Citation:</strong> Public Law 116-260, Division BB, Title I. Codified at 42 U.S.C.
                §300gg-111 through §300gg-113 and 42 U.S.C. §300gg-131 through §300gg-132.
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">
              3. Step 1: Get an Itemized Bill
            </h2>
            <div className="text-slate-600 space-y-3 text-sm leading-relaxed">
              <p>
                Before you can dispute anything, you need to know exactly what you're being charged for.
                Request an <strong>itemized bill</strong> — a line-by-line breakdown of every charge.
              </p>
              <p>
                You have a legal right to an itemized bill in most states. In California (Health &
                Safety Code §1385.5), hospitals must provide one within 15 days of request. Federal law
                also requires certain disclosures under the No Surprises Act.
              </p>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <h3 className="font-semibold text-amber-900 mb-2">What to Look For in an Itemized Bill:</h3>
                <ul className="space-y-1 text-xs text-amber-800">
                  <li>• <strong>CPT codes</strong> — each service should have a billing code</li>
                  <li>• <strong>Duplicate charges</strong> — same code billed twice</li>
                  <li>• <strong>Facility fees</strong> — often excessive; may be waivable</li>
                  <li>• <strong>Services not received</strong> — compare to your records</li>
                  <li>• <strong>Upcoded procedures</strong> — e.g., billed "Level 5 ER visit" for a minor issue</li>
                  <li>• <strong>Unbundled services</strong> — charging separately for things that should be billed together</li>
                </ul>
              </div>
              <p>
                Use our free <Link href="/analyze" className="text-blue-600 hover:underline">bill analyzer</Link> to
                compare each CPT code on your itemized bill to its Medicare rate.
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">
              4. Step 2: Compare to Medicare Rates
            </h2>
            <div className="text-slate-600 space-y-3 text-sm leading-relaxed">
              <p>
                Medicare rates are publicly available from CMS. You can look up any CPT code in the
                CMS Physician Fee Schedule. As a general rule:
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { range: "Up to 1.5x Medicare", color: "bg-green-50 border-green-200 text-green-800", verdict: "Generally acceptable" },
                  { range: "1.5x–3x Medicare", color: "bg-yellow-50 border-yellow-200 text-yellow-800", verdict: "High — negotiate" },
                  { range: "3x–5x Medicare", color: "bg-orange-50 border-orange-200 text-orange-800", verdict: "Excessive — dispute" },
                  { range: "Over 5x Medicare", color: "bg-red-50 border-red-200 text-red-800", verdict: "Extreme — dispute immediately" },
                ].map(({ range, color, verdict }) => (
                  <div key={range} className={`border rounded-xl p-3 ${color}`}>
                    <div className="font-semibold text-xs">{range}</div>
                    <div className="text-xs mt-0.5 opacity-80">{verdict}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">
              5. Step 3: Identify Violations
            </h2>
            <div className="text-slate-600 space-y-3 text-sm leading-relaxed">
              <p>Common legal violations to look for:</p>
              <ul className="space-y-2">
                {[
                  {
                    title: "No Surprises Act — Emergency Care",
                    desc: "If you had an emergency and received an out-of-network bill, this may violate the No Surprises Act. You should only owe your in-network cost-sharing.",
                  },
                  {
                    title: "Balance Billing at In-Network Facility",
                    desc: "If an out-of-network provider (anesthesiologist, radiologist, pathologist) treated you at an in-network hospital, they cannot balance bill you.",
                  },
                  {
                    title: "Missing Good Faith Estimate",
                    desc: "If you were uninsured or self-pay and didn't receive a written cost estimate before scheduled services, that's a violation.",
                  },
                  {
                    title: "Hospital Price Transparency Violation",
                    desc: "Hospitals are required to post their standard charges online (45 CFR 180). If they haven't, they can be fined up to $2 million/year.",
                  },
                ].map(({ title, desc }) => (
                  <li key={title} className="flex gap-3">
                    <span className="text-red-500 mt-0.5 flex-shrink-0">🚩</span>
                    <div>
                      <strong className="text-slate-800">{title}:</strong> {desc}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">
              6. Step 4: Send a Dispute Letter
            </h2>
            <div className="text-slate-600 space-y-3 text-sm leading-relaxed">
              <p>
                A written dispute letter is more powerful than a phone call. It creates a legal record,
                starts the clock on response requirements, and demonstrates you know your rights.
              </p>
              <p>Your dispute letter should include:</p>
              <ul className="space-y-1.5 ml-4">
                <li>• Patient name, account number, and date of service</li>
                <li>• The specific charges you're disputing (CPT code + amount)</li>
                <li>• Comparison to Medicare rate</li>
                <li>• Citation of applicable federal law (No Surprises Act, etc.)</li>
                <li>• Citation of applicable state law if relevant</li>
                <li>• Specific action you're requesting (reduce charge, provide itemization, etc.)</li>
                <li>• Escalation notice (CMS complaint, state AG, CFPB)</li>
              </ul>
              <p>
                Our{" "}
                <Link href="/analyze" className="text-blue-600 hover:underline">
                  Letter Pack ($14.99)
                </Link>{" "}
                generates all three letters with your specific citations automatically.
              </p>
            </div>
          </section>

          {/* Section 7 */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">
              7. Step 5: Escalate if Ignored
            </h2>
            <div className="text-slate-600 space-y-3 text-sm leading-relaxed">
              <p>If the provider doesn't respond within 30 days, escalate:</p>
              <div className="space-y-2">
                {[
                  {
                    title: "CMS (Centers for Medicare & Medicaid Services)",
                    desc: "For No Surprises Act violations. File at cms.gov/medical-bill-rights/help",
                    url: "https://www.cms.gov/medical-bill-rights/help",
                  },
                  {
                    title: "CFPB (Consumer Financial Protection Bureau)",
                    desc: "For billing harassment or collection violations.",
                    url: "https://www.consumerfinance.gov/complaint",
                  },
                  {
                    title: "State Insurance Department",
                    desc: "For insurance claim handling disputes.",
                    url: null,
                  },
                  {
                    title: "State Attorney General",
                    desc: "For potential consumer protection violations.",
                    url: null,
                  },
                ].map(({ title, desc, url }) => (
                  <div key={title} className="flex gap-3 bg-slate-50 rounded-xl p-3">
                    <span className="text-blue-500 mt-0.5">📢</span>
                    <div>
                      <strong className="text-slate-800 text-xs">{title}</strong>
                      <p className="text-xs mt-0.5">{desc}</p>
                      {url && (
                        <a href={url} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline">
                          {url}
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 8 */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">
              8. State-Specific Resources
            </h2>
            <div className="text-slate-600 space-y-3 text-sm">
              <p>
                Many states have stronger billing protections than federal law. Key states with
                strong protections:
              </p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { state: "California", law: "AB 72 — No balance billing at in-network facilities" },
                  { state: "New York", law: "FS Law §603 — Pioneer surprise billing law (2015)" },
                  { state: "Texas", law: "SB 1264 — Mandatory mediation for bills >$500" },
                  { state: "Georgia", law: "SB 359 — Arbitration for disputes >$750" },
                  { state: "Washington", law: "RCW 48.49 — Comprehensive balance billing protections" },
                  { state: "New Jersey", law: "P.L. 2018 c.32 — OON consumer protection" },
                ].map(({ state, law }) => (
                  <div key={state} className="bg-slate-50 rounded-xl p-3">
                    <div className="font-semibold text-slate-800 text-xs">{state}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{law}</div>
                  </div>
                ))}
              </div>
              <p>
                Use our free analyzer to see the specific laws that apply to your state and situation.
              </p>
            </div>
          </section>

          {/* Section 9 */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">
              9. Common Billing Mistakes to Look For
            </h2>
            <div className="text-slate-600 space-y-2 text-sm">
              {[
                { mistake: "Upcoding", desc: "Billing for a higher-complexity service than was performed (e.g., Level 5 ER visit for a minor cut)" },
                { mistake: "Duplicate charges", desc: "Same procedure billed twice" },
                { mistake: "Services not rendered", desc: "Charges for procedures you didn't receive" },
                { mistake: "Unbundling", desc: "Billing separately for procedures that should be combined under one code" },
                { mistake: "Incorrect procedure code", desc: "Wrong CPT code that results in a higher charge" },
                { mistake: "Wrong diagnosis code", desc: "ICD-10 code that doesn't match what was treated" },
                { mistake: "Operating room time padding", desc: "Billing for more OR time than was actually used" },
                { mistake: "Facility fees for non-hospital settings", desc: "Excessive facility fees for outpatient or clinic visits" },
              ].map(({ mistake, desc }) => (
                <div key={mistake} className="flex gap-3">
                  <span className="text-red-400 flex-shrink-0 mt-0.5">✗</span>
                  <div>
                    <strong className="text-slate-800">{mistake}:</strong> {desc}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* CTA */}
        <div className="mt-12 bg-gradient-to-br from-blue-700 to-indigo-800 rounded-2xl p-6 text-white text-center">
          <h2 className="text-xl font-bold mb-2">Ready to Dispute Your Bill?</h2>
          <p className="text-blue-200 text-sm mb-4">
            Put these tactics into practice. Start with a free analysis — no account required.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link
              href="/analyze"
              className="bg-white text-blue-800 px-6 py-2.5 rounded-xl font-bold hover:bg-blue-50 transition text-sm"
            >
              Analyze My Bill Free
            </Link>
            <Link
              href="/pricing"
              className="border border-white/30 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-white/10 transition text-sm"
            >
              Get Dispute Letters — $14.99
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
