import { NextResponse } from "next/server";
import { put } from "@vercel/blob";

// Free pilot applications. Saved to the private Blob store under pilots/ and listed at /api/signups?key=ADMIN_KEY&kind=pilots.
const emailOk = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e) && e.length <= 254;
const clip = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);

export async function POST(req: Request) {
  let b: Record<string, unknown> = {};
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ error: "Please try again." }, { status: 400 });
  }
  if (b.website) return NextResponse.json({ ok: true }); // honeypot
  const email = clip(b.email, 254).toLowerCase();
  if (!emailOk(email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  const venue = clip(b.venue, 120);
  if (!venue) return NextResponse.json({ error: "Please tell us the venue's name." }, { status: 400 });
  if (b.consent !== true) return NextResponse.json({ error: "Please tick the box so we can contact you about the pilot." }, { status: 400 });
  const record = {
    email,
    venue,
    name: clip(b.name, 80),
    venueType: clip(b.venueType, 60),
    area: clip(b.area, 60),
    capacity: clip(b.capacity, 30),
    ref: clip(b.ref, 40),
    consent: "Contact me about the HallReady free pilot",
    at: new Date().toISOString(),
  };
  try {
    await put(`pilots/${record.at.slice(0, 10)}.json`, JSON.stringify(record), { access: "private", addRandomSuffix: true, contentType: "application/json" });
  } catch (e) {
    console.error("pilot store failed", e);
    return NextResponse.json({ error: "This form isn't working right now. Please email us instead." }, { status: 503 });
  }
  const code = (process.env.PILOT_CODES || "").split(",").map((s) => s.trim()).filter(Boolean)[0] || "";
  return NextResponse.json({ ok: true, code });
}
