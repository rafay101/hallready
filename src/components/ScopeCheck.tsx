"use client";
import { useState } from "react";
import SignUp from "./SignUp";
import Link from "next/link";
import { checkScope, ScopeInput } from "@/lib/scope";
import { Arrow } from "./icons";

export default function ScopeCheck() {
  const [i, setI] = useState<ScopeInput>({ publicAccess: "", building: "", peak: null, worshipOrSchool: false });
  const [shown, setShown] = useState(false);
  const r = checkScope(i);
  const set = (p: Partial<ScopeInput>) => {
    setShown(false);
    setI((x) => ({ ...x, ...p }));
  };

  return (
    <>
    <form
      className="panel"
      onSubmit={(e) => {
        e.preventDefault();
        setShown(true);
      }}
    >
      <span className="eyebrow">30-second check</span>
      <h3 style={{ fontSize: 26, marginBottom: 6 }}>Does Martyn&apos;s Law apply to you?</h3>
      <p className="small" style={{ marginBottom: 24 }}>Four quick questions. Nothing is sent anywhere.</p>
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
        <label>Is it a building, not an open field?</label>
        <div className="choice" role="radiogroup">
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
        <label className="check" style={{ fontWeight: 500 }}>
          <input type="checkbox" checked={i.worshipOrSchool} onChange={(e) => set({ worshipOrSchool: e.target.checked })} />
          It&apos;s a place of worship or a school
        </label>
      </div>
      <button className="btn" type="submit" style={{ width: "100%" }}>
        Check my venue
      </button>
      {shown && (
        <div className={`result ${r.tier}`} role="status">
          <span className="rh">{r.headline}</span>
          {r.detail}
          {r.tier === "standard" && (
            <p style={{ marginTop: 14, marginBottom: 0 }}>
              <Link href="/build" className="btn accent sm">
                Build your procedures <Arrow size={16} className="arrow" />
              </Link>
            </p>
          )}
        </div>
      )}
    </form>
    {shown && <SignUp source="scope-check" tier={r.tier} title={r.tier === "standard" ? "You need procedures. Get the free one-page checklist" : undefined} />}
    </>
  );
}
