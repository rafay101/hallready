import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";

export async function POST(req: Request) {
  const stripe = getStripe();
  const price = process.env.STRIPE_PRICE_ID;
  if (!stripe || !price) {
    return NextResponse.json({ error: "Payments aren't switched on yet. Please check back soon." }, { status: 503 });
  }
  let venue = "";
  let accepted = false;
  try {
    const body = await req.json();
    venue = String(body?.venue ?? "").slice(0, 120);
    accepted = body?.accepted === true;
  } catch {}
  if (!accepted) return NextResponse.json({ error: "Please tick the box to accept the terms first." }, { status: 400 });
  const origin = new URL(req.url).origin;
  // Yearly subscription by default (the price ID must be a recurring yearly price). Set STRIPE_MODE=payment for one-off.
  const recurring = process.env.STRIPE_MODE !== "payment";
  const terms = { venue, terms_accepted_at: new Date().toISOString(), terms_version: "2026-12-14" };
  const session = await stripe.checkout.sessions.create({
    mode: recurring ? "subscription" : "payment",
    line_items: [{ price, quantity: 1 }],
    allow_promotion_codes: true,
    billing_address_collection: "auto",
    metadata: terms,
    ...(recurring ? { subscription_data: { metadata: terms } } : { customer_creation: "always" as const }),
    custom_text: {
      submit: {
        message: recurring
          ? "Your plan renews automatically every year at the same price until you cancel. You can cancel online at any time, and we email you 7 days before each renewal."
          : "One-off payment for 12 months. It does not renew.",
      },
    },
    success_url: `${origin}/pack?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/pack`,
  });
  return NextResponse.json({ url: session.url });
}
