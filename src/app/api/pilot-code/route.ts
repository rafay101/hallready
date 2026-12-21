import { NextResponse } from "next/server";

// Checks a free-pilot unlock code against PILOT_CODES (comma-separated, case-insensitive). No codes set = no pilot unlocks.
export async function POST(req: Request) {
  let code = "";
  try {
    code = String((await req.json())?.code ?? "").trim().toUpperCase().slice(0, 40);
  } catch {}
  const codes = (process.env.PILOT_CODES || "").split(",").map((s) => s.trim().toUpperCase()).filter(Boolean);
  if (!code || !codes.includes(code)) return NextResponse.json({ ok: false, error: "That code doesn't look right. Check the email we sent you." }, { status: 400 });
  return NextResponse.json({ ok: true });
}
