import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";

export async function POST(req: Request) {
  const stripe = getStripe();
  const price = process.env.STRIPE_PRICE_ID;
  if (!stripe || !price) {
    return NextResponse.json({ error: "Payments aren't switched on yet. Please check back soon." }, { status: 503 });
  }
  let venue = "";
  try {
    const body = await req.json();
    venue = String(body?.venue ?? "").slice(0, 120);
  } catch {}
  const origin = new URL(req.url).origin;
  const recurring = process.env.STRIPE_MODE === "subscription";
  const session = await stripe.checkout.sessions.create({
    mode: recurring ? "subscription" : "payment",
    line_items: [{ price, quantity: 1 }],
    allow_promotion_codes: true,
    billing_address_collection: "auto",
    metadata: { venue },
    success_url: `${origin}/pack?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/pack`,
  });
  return NextResponse.json({ url: session.url });
}
