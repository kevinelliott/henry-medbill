import { NextResponse } from "next/server";
import {
  PROCEDURES,
  STATE_PROTECTIONS,
  searchProcedures,
  getOverchargeMultiple,
  getOverchargeSeverity,
} from "@/lib/medical-data";
import { generateDisputeLetter, DisputeLetterData } from "@/lib/dispute-letter";

// MCP (Model Context Protocol) server for MedBill Shield
// Tools: analyze_bill, create_dispute, search_procedures, get_state_protections

interface McpRequest {
  method: string;
  params?: {
    name?: string;
    arguments?: Record<string, unknown>;
  };
}

const TOOLS = [
  {
    name: "analyze_bill",
    description:
      "Analyze a medical bill by comparing charges to Medicare rates and identifying potential violations of the No Surprises Act and state laws.",
    inputSchema: {
      type: "object",
      properties: {
        cptCode: {
          type: "string",
          description: "CPT procedure code (e.g. '99285' for ER visit level 5)",
        },
        billedAmount: {
          type: "number",
          description: "Amount billed in dollars",
        },
        state: {
          type: "string",
          description: "Two-letter state abbreviation (e.g. 'CA', 'NY')",
        },
        isEmergency: {
          type: "boolean",
          description: "Whether this was an emergency service",
          default: false,
        },
        wasOutOfNetwork: {
          type: "boolean",
          description: "Whether the provider was out-of-network",
          default: false,
        },
        insuranceStatus: {
          type: "string",
          enum: ["uninsured", "in-network", "out-of-network", "medicare"],
          description: "Patient's insurance status",
          default: "uninsured",
        },
      },
      required: ["cptCode", "billedAmount", "state"],
    },
  },
  {
    name: "create_dispute",
    description:
      "Generate a formal dispute letter for a medical bill with applicable legal citations.",
    inputSchema: {
      type: "object",
      properties: {
        patientName: { type: "string" },
        providerName: { type: "string" },
        cptCode: { type: "string" },
        billedAmount: { type: "number" },
        state: { type: "string" },
        isEmergency: { type: "boolean", default: false },
        wasOutOfNetwork: { type: "boolean", default: false },
        isInsured: { type: "boolean", default: true },
      },
      required: ["patientName", "providerName", "cptCode", "billedAmount", "state"],
    },
  },
  {
    name: "search_procedures",
    description: "Search for medical procedures by name or CPT code.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Procedure name or CPT code to search",
        },
      },
      required: ["query"],
    },
  },
  {
    name: "get_state_protections",
    description: "Get state-specific patient billing protections and applicable laws.",
    inputSchema: {
      type: "object",
      properties: {
        state: {
          type: "string",
          description: "Two-letter state abbreviation",
        },
      },
      required: ["state"],
    },
  },
];

function callTool(name: string, args: Record<string, unknown>) {
  switch (name) {
    case "analyze_bill": {
      const { cptCode, billedAmount, state, isEmergency, wasOutOfNetwork, insuranceStatus } = args as {
        cptCode: string;
        billedAmount: number;
        state: string;
        isEmergency?: boolean;
        wasOutOfNetwork?: boolean;
        insuranceStatus?: string;
      };

      const procedure = PROCEDURES.find((p) => p.cpt === cptCode);
      if (!procedure) {
        return { error: `Unknown CPT code: ${cptCode}` };
      }

      const multiple = getOverchargeMultiple(billedAmount, procedure.medicareRate);
      const severity = getOverchargeSeverity(multiple);
      const stateProtection = STATE_PROTECTIONS[state.toUpperCase()] || null;

      const redFlags: string[] = [];
      if (multiple > 1.5) redFlags.push(`Overcharge: ${multiple.toFixed(1)}x Medicare rate`);
      if (isEmergency && wasOutOfNetwork) redFlags.push("Potential No Surprises Act violation (emergency + OON)");
      if (wasOutOfNetwork && insuranceStatus === "in-network") redFlags.push("Potential illegal balance billing");
      if (stateProtection?.surpriseBillingLaw) redFlags.push(`${stateProtection.state} state surprise billing law applies`);

      return {
        procedure: { cpt: procedure.cpt, name: procedure.name, medicareRate: procedure.medicareRate },
        billedAmount,
        overchargeMultiple: multiple,
        severity: severity.level,
        severityMessage: severity.message,
        redFlags,
        estimatedSavings: Math.max(0, billedAmount - procedure.medicareRate * 2.5),
        stateHasSurpriseBillingLaw: stateProtection?.surpriseBillingLaw ?? false,
        stateLawName: stateProtection?.stateLawName ?? null,
      };
    }

    case "create_dispute": {
      const { patientName, providerName, cptCode, billedAmount, state, isEmergency, wasOutOfNetwork, isInsured } = args as {
        patientName: string;
        providerName: string;
        cptCode: string;
        billedAmount: number;
        state: string;
        isEmergency?: boolean;
        wasOutOfNetwork?: boolean;
        isInsured?: boolean;
      };

      const procedure = PROCEDURES.find((p) => p.cpt === cptCode);
      if (!procedure) {
        return { error: `Unknown CPT code: ${cptCode}` };
      }

      const stateProtection = STATE_PROTECTIONS[state.toUpperCase()] || null;

      const data: DisputeLetterData = {
        patientName,
        patientAddress: "[Patient Address]",
        providerName,
        providerAddress: "[Provider Address]",
        dateOfService: new Date().toLocaleDateString(),
        accountNumber: "[Account Number]",
        procedure,
        billedAmount,
        stateProtection,
        stateAbbr: state.toUpperCase(),
        isInsured: isInsured ?? true,
        isEmergency: isEmergency ?? false,
        wasOutOfNetwork: wasOutOfNetwork ?? false,
      };

      const letter = generateDisputeLetter(data);
      return { letter, wordCount: letter.split(" ").length };
    }

    case "search_procedures": {
      const { query } = args as { query: string };
      const results = searchProcedures(query);
      return {
        results: results.map((p) => ({
          cpt: p.cpt,
          name: p.name,
          category: p.category,
          medicareRate: p.medicareRate,
          typicalChargedRange: p.typicalChargedRange,
        })),
        count: results.length,
      };
    }

    case "get_state_protections": {
      const { state } = args as { state: string };
      const protection = STATE_PROTECTIONS[state.toUpperCase()];
      if (!protection) {
        return { error: `No data for state: ${state}` };
      }
      return protection;
    }

    default:
      return { error: `Unknown tool: ${name}` };
  }
}

export async function POST(req: Request) {
  let body: McpRequest;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { method, params } = body;

  // MCP protocol methods
  if (method === "initialize") {
    return NextResponse.json({
      protocolVersion: "2024-11-05",
      capabilities: { tools: {} },
      serverInfo: {
        name: "medbill-shield",
        version: "1.0.0",
        description: "Medical bill dispute toolkit — analyze bills, detect violations, generate dispute letters",
      },
    });
  }

  if (method === "tools/list") {
    return NextResponse.json({ tools: TOOLS });
  }

  if (method === "tools/call") {
    const toolName = params?.name;
    const toolArgs = (params?.arguments as Record<string, unknown>) ?? {};

    if (!toolName) {
      return NextResponse.json({ error: "Missing tool name" }, { status: 400 });
    }

    const result = callTool(toolName, toolArgs);
    return NextResponse.json({
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    });
  }

  return NextResponse.json({ error: `Unknown method: ${method}` }, { status: 400 });
}

// GET — return server info and available tools
export async function GET() {
  return NextResponse.json({
    name: "MedBill Shield MCP Server",
    version: "1.0.0",
    protocol: "MCP 2024-11-05",
    description: "Medical bill dispute toolkit",
    tools: TOOLS.map((t) => ({ name: t.name, description: t.description })),
    usage: "POST /api/mcp with MCP protocol messages",
    docs: "/docs",
  });
}
