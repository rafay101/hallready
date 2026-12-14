import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";

// Opens Stripe's customer portal (update card, see invoices, cancel) for the checkout
// session saved on this device after payment.
export async function GET(req: Request) {
  const stripe = getStripe();
  const url = new URL(req.url);
  const id = url.searchParams.get("session_id") ?? "";
  if (!stripe || !id.startsWith("cs_")) return NextResponse.redirect(new URL("/account?e=1", url.origin));
  try {
    const s = await stripe.checkout.sessions.retrieve(id);
    const customer = typeof s.customer === "string" ? s.customer : s.customer?.id;
    if (!customer) return NextResponse.redirect(new URL("/account?e=1", url.origin));
    const portal = await stripe.billingPortal.sessions.create({ customer, return_url: `${url.origin}/account` });
    return NextResponse.redirect(portal.url);
  } catch {
    return NextResponse.redirect(new URL("/account?e=1", url.origin));
  }
}
