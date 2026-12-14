import { NextResponse } from "next/server";
import { del, get, list } from "@vercel/blob";

// Removes an email address from the sign-up store (and from Buttondown if connected).
// Always answers the same way, so it can't be used to check who is on the list.
export async function POST(req: Request) {
  let email = "";
  try {
    email = String((await req.json())?.email ?? "").trim().toLowerCase();
  } catch {}
  if (!email || email.length > 254) return NextResponse.json({ error: "Please enter your email address." }, { status: 400 });

  try {
    let cursor: string | undefined;
    const gone: string[] = [];
    do {
      const page = await list({ prefix: "signups/", cursor, limit: 1000 });
      for (const b of page.blobs) {
        const r = await get(b.pathname, { access: "private" });
        if (!r) continue;
        try {
          const j = JSON.parse(await new Response(r.stream).text());
          if (String(j.email).toLowerCase() === email) gone.push(b.url);
        } catch {}
      }
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    if (gone.length) await del(gone);
  } catch (e) {
    console.error("unsubscribe store failed", e);
    return NextResponse.json({ error: "Something went wrong. Please try again or email us." }, { status: 503 });
  }

  const key = process.env.BUTTONDOWN_API_KEY;
  if (key) {
    try {
      await fetch(`https://api.buttondown.com/v1/subscribers/${encodeURIComponent(email)}`, { method: "DELETE", headers: { Authorization: `Token ${key}` } });
    } catch (e) {
      console.error("buttondown unsubscribe failed", e);
    }
  }
  return NextResponse.json({ ok: true });
}
