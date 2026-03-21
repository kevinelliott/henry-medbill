import { NextResponse } from "next/server";
import { PROCEDURES, STATE_PROTECTIONS } from "@/lib/medical-data";

// Admin stats endpoint — protected in production by ADMIN_SECRET env var
export async function GET(req: Request) {
  const adminSecret = process.env.ADMIN_SECRET;
  if (adminSecret) {
    const authHeader = req.headers.get("authorization");
    const token = authHeader?.replace("Bearer ", "");
    if (token !== adminSecret) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  const statesWithExtraProtection = Object.values(STATE_PROTECTIONS).filter(
    (s) => s.surpriseBillingLaw
  ).length;

  const stats = {
    system: {
      version: "1.0.0",
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || "development",
    },
    data: {
      procedureCount: PROCEDURES.length,
      stateCount: Object.keys(STATE_PROTECTIONS).length,
      statesWithSurpriseBillingLaw: statesWithExtraProtection,
      categories: [
        ...new Set(PROCEDURES.map((p) => p.category)),
      ],
      medicareRateRange: {
        min: Math.min(...PROCEDURES.map((p) => p.medicareRate)),
        max: Math.max(...PROCEDURES.map((p) => p.medicareRate)),
      },
    },
    services: {
      stripe: Boolean(process.env.STRIPE_SECRET_KEY),
      supabase: Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY),
      adminSecret: Boolean(process.env.ADMIN_SECRET),
    },
    pricing: {
      letterPack: { amount: 1499, currency: "usd", label: "$14.99" },
      premium: { amount: 4999, currency: "usd", label: "$49.99/mo", status: "coming-soon" },
    },
  };

  return NextResponse.json(stats);
}
