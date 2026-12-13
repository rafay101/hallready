import LZString from "lz-string";
import type { Brief } from "./pack";

export function encodeBrief(b: Brief): string {
  return LZString.compressToEncodedURIComponent(JSON.stringify(b));
}
export function decodeBrief(s: string): Brief | null {
  try {
    const raw = LZString.decompressFromEncodedURIComponent(s);
    if (!raw) return null;
    const b = JSON.parse(raw);
    if (typeof b?.n !== "string") return null;
    return { n: String(b.n), e: String(b.e ?? ""), a: String(b.a ?? ""), s: String(b.s ?? ""), al: String(b.al ?? ""), c: Array.isArray(b.c) ? b.c.map((x: unknown[]) => [String(x[0] ?? ""), String(x[1] ?? ""), String(x[2] ?? "")]) : [] };
  } catch {
    return null;
  }
}

// A short confirmation code a hirer reads back to the venue. Not a security feature,
// just a quick way to show the briefing page was opened and completed.
export function confirmationCode(venue: string, name: string, date: string): string {
  const s = `${venue.trim().toLowerCase()}|${name.trim().toLowerCase()}|${date}`;
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  let n = h >>> 0;
  for (let i = 0; i < 6; i++) {
    out += alphabet[n % alphabet.length];
    n = Math.floor(n / alphabet.length) + (i + 1) * 7919;
  }
  return out;
}
