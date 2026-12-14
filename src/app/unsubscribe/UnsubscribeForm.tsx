"use client";
import { useState } from "react";

export default function UnsubscribeForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      const r = await fetch("/api/unsubscribe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error);
      setState("done");
    } catch (err) {
      setState("error");
      setMsg(err instanceof Error && err.message ? err.message : "Please try again.");
    }
  }

  if (state === "done")
    return (
      <div className="signup done" role="status">
        <b>Done.</b> If that address was on our list, it has been removed and its sign-up record deleted. You won&apos;t get any more emails from us.
      </div>
    );
  return (
    <form className="signup" onSubmit={submit}>
      <div className="signup-row">
        <label htmlFor="unsub" className="sr-only">
          Email address
        </label>
        <input id="unsub" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@yourhall.org.uk" />
        <button className="btn" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Removing…" : "Unsubscribe"}
        </button>
      </div>
      {state === "error" && (
        <p className="signup-err" role="alert">
          {msg}
        </p>
      )}
    </form>
  );
}
