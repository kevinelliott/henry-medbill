import Link from "next/link";
import { Nav } from "@/components/nav";

// Mock dispute data for UI preview
const MOCK_DISPUTES = [
  {
    id: "1",
    provider: "General Hospital",
    procedure: "ER Visit — Level 5",
    billedAmount: 8500,
    disputedAmount: 7200,
    status: "In Progress",
    statusColor: "bg-yellow-100 text-yellow-700",
    date: "2024-01-15",
    overcharge: "14.7x Medicare",
  },
  {
    id: "2",
    provider: "Radiology Partners",
    procedure: "MRI Brain with Contrast",
    billedAmount: 4200,
    disputedAmount: 3800,
    status: "Resolved",
    statusColor: "bg-green-100 text-green-700",
    date: "2023-11-08",
    overcharge: "10.6x Medicare",
  },
  {
    id: "3",
    provider: "City Medical Lab",
    procedure: "Comprehensive Metabolic Panel",
    billedAmount: 380,
    disputedAmount: 350,
    status: "Letter Sent",
    statusColor: "bg-blue-100 text-blue-700",
    date: "2024-02-20",
    overcharge: "34.5x Medicare",
  },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Nav />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900">Dispute Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">Track your medical bill disputes</p>
        </div>

        {/* Auth gate */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="font-bold text-blue-900 mb-1">Sign In to Track Your Disputes</h2>
            <p className="text-blue-700 text-sm">
              Create a free account to save your analyses and track dispute progress.
            </p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <button className="border border-blue-300 text-blue-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-100 transition">
              Sign In
            </button>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition">
              Create Account
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Disputed", value: "$13,080", color: "text-slate-900" },
            { label: "Potential Savings", value: "$11,350", color: "text-green-600" },
            { label: "Active Disputes", value: "2", color: "text-blue-600" },
            { label: "Resolved", value: "1", color: "text-green-600" },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-white rounded-xl border border-slate-200 p-4 text-center">
              <div className={`text-2xl font-black ${color}`}>{value}</div>
              <div className="text-xs text-slate-500 mt-0.5">{label}</div>
            </div>
          ))}
        </div>

        {/* Disputes list */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-6">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-semibold text-slate-900">Recent Disputes</h2>
            <span className="text-xs text-slate-400">Preview — sign in to save</span>
          </div>

          <div className="divide-y divide-slate-100">
            {MOCK_DISPUTES.map((dispute) => (
              <div key={dispute.id} className="px-5 py-4 hover:bg-slate-50 transition">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-medium text-slate-900 text-sm truncate">{dispute.provider}</span>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${dispute.statusColor}`}>
                        {dispute.status}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500">{dispute.procedure} · {dispute.date}</div>
                    <div className="text-xs text-red-600 mt-0.5 font-medium">{dispute.overcharge}</div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-sm font-bold text-slate-900">${dispute.billedAmount.toLocaleString()}</div>
                    <div className="text-xs text-slate-500">billed</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick actions */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <Link
            href="/analyze"
            className="bg-blue-600 text-white rounded-2xl p-5 hover:bg-blue-700 transition group"
          >
            <div className="text-2xl mb-2">📋</div>
            <h3 className="font-bold mb-1">Analyze a New Bill</h3>
            <p className="text-blue-200 text-sm">Compare charges to Medicare rates and identify violations.</p>
          </Link>
          <Link
            href="/docs"
            className="bg-white border border-slate-200 text-slate-900 rounded-2xl p-5 hover:border-blue-300 hover:bg-blue-50 transition"
          >
            <div className="text-2xl mb-2">📚</div>
            <h3 className="font-bold mb-1">Dispute Guide</h3>
            <p className="text-slate-500 text-sm">Step-by-step guide to disputing medical bills effectively.</p>
          </Link>
        </div>

        {/* Coming soon features */}
        <div className="bg-slate-100 rounded-2xl p-5">
          <h3 className="font-semibold text-slate-700 mb-3 text-sm">Coming Soon (Premium)</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              "📅 Dispute timeline tracking",
              "🔔 Response deadline alerts",
              "📁 Document storage",
              "📊 Savings calculator",
              "🔄 Follow-up letter generation",
              "📞 Provider contact log",
            ].map((f) => (
              <div key={f} className="text-xs text-slate-500 flex items-center gap-1.5">
                <span>{f.split(" ")[0]}</span>
                <span>{f.split(" ").slice(1).join(" ")}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
