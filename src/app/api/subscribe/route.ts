import { NextResponse } from "next/server";
import { put } from "@vercel/blob";

// Saves a newsletter sign-up to the private Vercel Blob store (hallready-signups).
// If BUTTONDOWN_API_KEY is set, the address is also added to the Buttondown newsletter.
const emailOk = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e) && e.length <= 254;

export async function POST(req: Request) {
  let body: Record<string, unknown> = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Please try again." }, { status: 400 });
  }
  const email = String(body.email ?? "").trim().toLowerCase();
  const consent = body.consent === true;
  if (body.website) return NextResponse.json({ ok: true }); // honeypot
  if (!emailOk(email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  if (!consent) return NextResponse.json({ error: "Please tick the box so we can email you." }, { status: 400 });

  const record = {
    email,
    venueType: String(body.venueType ?? "").slice(0, 40),
    source: String(body.source ?? "").slice(0, 40),
    tier: String(body.tier ?? "").slice(0, 20),
    consent: "Email me Martyn's Law updates and deadline reminders",
    at: new Date().toISOString(),
  };

  try {
    await put(`signups/${record.at.slice(0, 10)}.json`, JSON.stringify(record), {
      access: "private",
      addRandomSuffix: true,
      contentType: "application/json",
    });
  } catch (e) {
    console.error("signup store failed", e);
    return NextResponse.json({ error: "Sign-ups are not working right now. Please try later." }, { status: 503 });
  }

  const key = process.env.BUTTONDOWN_API_KEY;
  if (key) {
    try {
      await fetch("https://api.buttondown.com/v1/subscribers", {
        method: "POST",
        headers: { Authorization: `Token ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ email_address: email, tags: [record.venueType || "venue", record.source].filter(Boolean) }),
      });
    } catch (e) {
      console.error("buttondown failed", e);
    }
  }
  return NextResponse.json({ ok: true });
}
