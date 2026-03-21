import { NextResponse } from "next/server";
import {
  getOverchargeMultiple,
  getOverchargeSeverity,
  PROCEDURES,
  STATE_PROTECTIONS,
  FEDERAL_PROTECTIONS,
} from "@/lib/medical-data";

// GET /api/v1/disputes — list disputes (stub; requires auth)
export async function GET() {
  return NextResponse.json(
    {
      disputes: [],
      message: "Authentication required to list disputes",
      docs: "/docs",
    },
    { status: 200 }
  );
}

// POST /api/v1/disputes — analyze a bill / create a dispute
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const {
    cptCode,
    billedAmount,
    state,
    isEmergency = false,
    wasOutOfNetwork = false,
    insuranceStatus = "uninsured",
  } = body as {
    cptCode?: string;
    billedAmount?: number;
    state?: string;
    isEmergency?: boolean;
    wasOutOfNetwork?: boolean;
    insuranceStatus?: string;
  };

  if (!cptCode || !billedAmount || !state) {
    return NextResponse.json(
      {
        error: "Missing required fields: cptCode, billedAmount, state",
        example: {
          cptCode: "99285",
          billedAmount: 3500,
          state: "CA",
          isEmergency: true,
          wasOutOfNetwork: false,
          insuranceStatus: "in-network",
        },
      },
      { status: 400 }
    );
  }

  const procedure = PROCEDURES.find((p) => p.cpt === cptCode);
  if (!procedure) {
    return NextResponse.json(
      {
        error: `Unknown CPT code: ${cptCode}`,
        availableCodes: PROCEDURES.map((p) => ({ cpt: p.cpt, name: p.name })),
      },
      { status: 404 }
    );
  }

  const multiple = getOverchargeMultiple(billedAmount, procedure.medicareRate);
  const severity = getOverchargeSeverity(multiple);
  const stateProtection = STATE_PROTECTIONS[state.toUpperCase()] || null;

  const redFlags: { type: string; description: string; law: string | null }[] = [];

  if (multiple > 1.5) {
    redFlags.push({
      type: "overcharge",
      description: `Billed ${multiple.toFixed(1)}x Medicare rate ($${procedure.medicareRate})`,
      law: "Hospital Price Transparency Rule — 45 CFR 180",
    });
  }

  if (isEmergency && wasOutOfNetwork) {
    redFlags.push({
      type: "no-surprises-act-violation",
      description:
        "Emergency + out-of-network: potential No Surprises Act violation",
      law: "No Surprises Act — 42 U.S.C. §300gg-111",
    });
  }

  if (wasOutOfNetwork && insuranceStatus === "in-network") {
    redFlags.push({
      type: "balance-billing",
      description:
        "OON provider at in-network facility: possible illegal balance billing",
      law: "No Surprises Act — 42 U.S.C. §300gg-111",
    });
  }

  return NextResponse.json({
    analysis: {
      procedure: {
        cpt: procedure.cpt,
        name: procedure.name,
        category: procedure.category,
        medicareRate: procedure.medicareRate,
        typicalChargedRange: procedure.typicalChargedRange,
      },
      billedAmount,
      overchargeMultiple: multiple,
      overchargeAmount: Math.max(
        0,
        billedAmount - procedure.medicareRate * 2.5
      ),
      severity,
      redFlags,
      stateProtection: stateProtection
        ? {
            state: stateProtection.state,
            surpriseBillingLaw: stateProtection.surpriseBillingLaw,
            balanceBillingBan: stateProtection.balanceBillingBan,
            stateLawName: stateProtection.stateLawName,
            stateLawCitation: stateProtection.stateLawCitation,
            disputeProcess: stateProtection.disputeProcess,
            penaltyForViolation: stateProtection.penaltyForViolation,
          }
        : null,
      federalProtections: {
        noSurprisesAct: FEDERAL_PROTECTIONS.noSurprisesAct.name,
        citation: FEDERAL_PROTECTIONS.noSurprisesAct.citation,
        disputeUrl: FEDERAL_PROTECTIONS.noSurprisesAct.disputeUrl,
      },
    },
    letterPackAvailable: true,
    letterPackUrl: "/pricing",
    letterPackPrice: "$14.99",
  });
}
