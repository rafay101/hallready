import { ImageResponse } from "next/og";

export const alt = "HallReady: Martyn's Law procedures for village halls, churches and clubs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#faf8f5", color: "#17130f", fontFamily: "sans-serif", position: "relative" }}>
        <div style={{ position: "absolute", right: -180, top: -220, width: 620, height: 620, borderRadius: 620, background: "#ffe6dc", display: "flex" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 34, fontWeight: 700 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: "#17130f", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 22, height: 22, borderRadius: 22, background: "#ff5b2e", display: "flex" }} />
          </div>
          HallReady
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1.02, display: "flex", flexWrap: "wrap" }}>
            Martyn&apos;s Law, <span style={{ color: "#ff5b2e", marginLeft: 22 }}>sorted</span>
          </div>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1.02 }}>for halls and churches.</div>
          <div style={{ fontSize: 32, color: "#4a433c", marginTop: 28 }}>Four procedures, a hirer briefing link and the records to prove it.</div>
        </div>
        <div style={{ display: "flex", gap: 14, fontSize: 24 }}>
          {["Evacuate", "Invacuate", "Lockdown", "Communicate"].map((t) => (
            <div key={t} style={{ padding: "10px 20px", borderRadius: 999, border: "2px solid #ddd5cb", background: "#fff", display: "flex" }}>
              {t}
            </div>
          ))}
          <div style={{ padding: "10px 20px", borderRadius: 999, background: "#ff5b2e", color: "#fff", display: "flex" }}>Spring 2027</div>
        </div>
      </div>
    ),
    size,
  );
}
