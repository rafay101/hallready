import { get, list } from "@vercel/blob";

// CSV export of newsletter sign-ups. Visit /api/signups?key=YOUR_ADMIN_KEY
// (set ADMIN_KEY in Vercel environment variables first).
export async function GET(req: Request) {
  const admin = process.env.ADMIN_KEY;
  const key = new URL(req.url).searchParams.get("key");
  if (!admin || key !== admin) return new Response("Not found", { status: 404 });

  const rows: Record<string, string>[] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix: "signups/", cursor, limit: 1000 });
    for (const b of page.blobs) {
      const r = await get(b.pathname, { access: "private" });
      if (!r) continue;
      try {
        rows.push(JSON.parse(await new Response(r.stream).text()));
      } catch {}
    }
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);

  const cols = ["at", "email", "venueType", "tier", "source", "consent"];
  const esc = (s: unknown) => `"${String(s ?? "").replace(/"/g, '""')}"`;
  const csv = [cols.join(","), ...rows.sort((a, b) => (a.at < b.at ? -1 : 1)).map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n");
  return new Response(csv, {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="hallready-signups.csv"', "Cache-Control": "no-store" },
  });
}
