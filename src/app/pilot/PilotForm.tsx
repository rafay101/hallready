"use client";
import { useState } from "react";
import { guides } from "@/lib/guides";

export default function PilotForm() {
  const [f, setF] = useState({ venue: "", name: "", email: "", venueType: "", area: "", capacity: "" });
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  const [code, setCode] = useState("");
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    try {
      const r = await fetch("/api/pilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, consent, ref: new URLSearchParams(window.location.search).get("ref")?.slice(0, 40) ?? "", website: (e.currentTarget.elements.namedItem("website") as HTMLInputElement)?.value }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Please try again.");
      setCode(j.code || "");
      try {
        localStorage.setItem("hallready.pilot.v1", "1");
      } catch {}
      setState("done");
    } catch (err) {
      setState("error");
      setMsg(err instanceof Error ? err.message : "Please try again.");
    }
  }

  if (state === "done")
    return (
      <div className="pilot-done" role="status">
        <h3>You&apos;re in. Thank you.</h3>
        {code ? (
          <p>
            Your pilot code is <b className="code">{code}</b>. Build your pack, then enter the code on the pack page to unlock it free for a year.
          </p>
        ) : (
          <p>We&apos;ll email your free unlock code within one working day.</p>
        )}
        <a className="btn accent" href="/build">
          Start building
        </a>
      </div>
    );

  return (
    <form className="pilot-form" onSubmit={submit}>
      <div className="pf-grid">
        <label>
          <span>Venue name</span>
          <input type="text" required value={f.venue} onChange={set("venue")} placeholder="St Mary's Church Hall" autoComplete="organization" />
        </label>
        <label>
          <span>Type of venue</span>
          <select value={f.venueType} onChange={set("venueType")}>
            <option value="">Choose one</option>
            {guides.map((g) => (
              <option key={g.slug}>{g.name}</option>
            ))}
            <option>Something else</option>
          </select>
        </label>
        <label>
          <span>Your name</span>
          <input type="text" value={f.name} onChange={set("name")} autoComplete="name" />
        </label>
        <label>
          <span>Email</span>
          <input required type="email" value={f.email} onChange={set("email")} autoComplete="email" placeholder="you@yourvenue.org.uk" />
        </label>
        <label>
          <span>Borough or town</span>
          <input type="text" value={f.area} onChange={set("area")} placeholder="Hackney" />
        </label>
        <label>
          <span>Biggest crowd you hold</span>
          <select value={f.capacity} onChange={set("capacity")}>
            <option value="">Roughly</option>
            <option>Under 200</option>
            <option>200 to 499</option>
            <option>500 to 799</option>
            <option>800 or more</option>
            <option>Not sure</option>
          </select>
        </label>
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <label className="check small">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />
        <span>
          Contact me about the free pilot, including one short feedback call. See our <a href="/privacy">privacy notice</a>.
        </span>
      </label>
      {state === "error" && (
        <p className="signup-err" role="alert">
          {msg}
        </p>
      )}
      <button className="btn accent lg" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Join the free pilot"}
      </button>
    </form>
  );
}
