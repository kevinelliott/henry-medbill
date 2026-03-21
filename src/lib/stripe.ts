// Lazy Stripe initialization — all calls return 503 if STRIPE_SECRET_KEY is not set

interface CheckoutOptions {
  name: string;
  description: string;
  amountCents: number;
  successUrl: string;
  cancelUrl: string;
  metadata?: Record<string, string>;
}

interface CheckoutSession {
  id: string;
  url: string;
}

export function isStripeConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

export async function createCheckoutSession(
  options: CheckoutOptions
): Promise<CheckoutSession> {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    throw new Error("STRIPE_NOT_CONFIGURED");
  }

  const params = new URLSearchParams();
  params.append("payment_method_types[]", "card");
  params.append("line_items[0][price_data][currency]", "usd");
  params.append("line_items[0][price_data][product_data][name]", options.name);
  params.append(
    "line_items[0][price_data][product_data][description]",
    options.description
  );
  params.append(
    "line_items[0][price_data][unit_amount]",
    String(options.amountCents)
  );
  params.append("line_items[0][quantity]", "1");
  params.append("mode", "payment");
  params.append("success_url", options.successUrl);
  params.append("cancel_url", options.cancelUrl);

  if (options.metadata) {
    for (const [key, value] of Object.entries(options.metadata)) {
      params.append(`metadata[${key}]`, value);
    }
  }

  const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params.toString(),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error?.message || "Stripe API error");
  }

  return response.json();
}
