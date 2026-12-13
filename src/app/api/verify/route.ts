import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";

export async function GET(req: Request) {
  const stripe = getStripe();
  const id = new URL(req.url).searchParams.get("session_id");
  if (!stripe || !id || !id.startsWith("cs_")) return NextResponse.json({ paid: false });
  try {
    const s = await stripe.checkout.sessions.retrieve(id);
    return NextResponse.json({ paid: s.payment_status === "paid" || s.payment_status === "no_payment_required" });
  } catch {
    return NextResponse.json({ paid: false });
  }
}
