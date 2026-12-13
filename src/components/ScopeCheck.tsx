"use client";
import { useState } from "react";
import Link from "next/link";
import { checkScope, ScopeInput } from "@/lib/scope";

export default function ScopeCheck() {
  const [i, setI] = useState<ScopeInput>({ publicAccess: "", building: "", peak: null, worshipOrSchool: false });
  const [shown, setShown] = useState(false);
  const r = checkScope(i);
  const set = (p: Partial<ScopeInput>) => setI((x) => ({ ...x, ...p }));

  return (
    <form
      className="panel"
      onSubmit={(e) => {
        e.preventDefault();
        setShown(true);
      }}
    >
      <h3>Does Martyn&apos;s Law apply to your venue?</h3>
      <p className="small">A 30-second first check. Nothing is sent anywhere.</p>
      <div className="field">
        <label>Can members of the public come in?</label>
        <div className="choice" role="radiogroup">
          {(["yes", "no"] as const).map((v) => (
            <label key={v}>
              <input type="radio" name="pa" checked={i.publicAccess === v} onChange={() => set({ publicAccess: v })} />
              {v === "yes" ? "Yes, for events or hires" : "No, never"}
            </label>
          ))}
        </div>
      </div>
      <div className="field">
        <label>Is it a building (not an open field)?</label>
        <div className="choice">
          {(["yes", "no"] as const).map((v) => (
            <label key={v}>
              <input type="radio" name="b" checked={i.building === v} onChange={() => set({ building: v })} />
              {v === "yes" ? "Yes" : "No"}
            </label>
          ))}
        </div>
      </div>
      <div className="field">
        <label htmlFor="peak">
          Most people there at once at your busiest regular event
          <span className="hint">Include staff, volunteers and performers.</span>
        </label>
        <input
          id="peak"
          type="number"
          inputMode="numeric"
          min={0}
          placeholder="e.g. 240"
          value={i.peak ?? ""}
          onChange={(e) => set({ peak: e.target.value === "" ? null : Number(e.target.value) })}
        />
      </div>
      <div className="field">
        <label className="choice" style={{ display: "flex" }}>
          <span style={{ display: "flex", gap: 8, alignItems: "center", fontWeight: 600 }}>
            <input type="checkbox" checked={i.worshipOrSchool} onChange={(e) => set({ worshipOrSchool: e.target.checked })} />
            It&apos;s a place of worship or a school
          </span>
        </label>
      </div>
      <button className="btn" type="submit">
        Check my venue
      </button>
      {shown && (
        <div className={`result ${r.tier}`} role="status">
          <strong>{r.headline}.</strong> {r.detail}
          {r.tier === "standard" && (
            <p style={{ marginTop: 12, marginBottom: 0 }}>
              <Link href="/build" className="btn accent">
                Build your procedures now
              </Link>
            </p>
          )}
        </div>
      )}
    </form>
  );
}
