import { NextResponse } from "next/server";
import { createCheckoutSession, isStripeConfigured } from "@/lib/stripe";

export async function POST(req: Request) {
  if (!isStripeConfigured()) {
    return NextResponse.json(
      { error: "Payment service not configured" },
      { status: 503 }
    );
  }

  try {
    const baseUrl =
      process.env.NEXT_PUBLIC_URL ||
      (req.headers.get("origin") ?? "http://localhost:3000");

    const session = await createCheckoutSession({
      name: "MedBill Shield — Dispute Letter Package",
      description:
        "3 personalized dispute letters: Itemization Demand, Formal Dispute (with No Surprises Act citations), and Insurance Appeal",
      amountCents: 1499,
      successUrl: `${baseUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: `${baseUrl}/pricing`,
      metadata: {
        product: "dispute-letter-pack",
        version: "1",
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    if (message === "STRIPE_NOT_CONFIGURED") {
      return NextResponse.json(
        { error: "Payment service not configured" },
        { status: 503 }
      );
    }
    console.error("Checkout error:", err);
    return NextResponse.json(
      { error: "Payment processing failed" },
      { status: 500 }
    );
  }
}
