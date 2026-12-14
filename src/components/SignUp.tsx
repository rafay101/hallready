"use client";
import { useState } from "react";

export default function SignUp({ source, venueType = "", tier = "", title, text }: { source: string; venueType?: string; tier?: string; title?: string; text?: string }) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      const r = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, consent, source, venueType, tier, website: (e.target as HTMLFormElement).website?.value }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Please try again.");
      setState("done");
    } catch (err) {
      setState("error");
      setMsg(err instanceof Error ? err.message : "Please try again.");
    }
  }

  if (state === "done")
    return (
      <div className="signup done" role="status">
        <b>You&apos;re on the list.</b> Here&apos;s your checklist:{" "}
        <a href="/martyns-law-checklist.pdf" download>
          download the one-page Martyn&apos;s Law checklist (PDF)
        </a>
        . We&apos;ll also email you when the guidance changes and before the deadline. Nothing else.
      </div>
    );

  return (
    <form className="signup" onSubmit={submit}>
      <b className="signup-title">{title ?? "Get the free one-page Martyn's Law checklist"}</b>
      <p>{text ?? "Everything a committee needs to tick off, on one printable page. We'll also send one short email when the guidance or start date changes. Every email has an unsubscribe link."}</p>
      <div className="signup-row">
        <label htmlFor={`em-${source}`} className="sr-only">
          Email address
        </label>
        <input id={`em-${source}`} type="email" required autoComplete="email" placeholder="you@yourhall.org.uk" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button className="btn" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Get the checklist"}
        </button>
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <label className="check small">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />
        <span>
          Email me Martyn&apos;s Law updates and deadline reminders. See our <a href="/privacy">privacy notice</a>.
        </span>
      </label>
      {state === "error" && (
        <p className="signup-err" role="alert">
          {msg}
        </p>
      )}
    </form>
  );
}
