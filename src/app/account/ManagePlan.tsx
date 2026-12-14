"use client";
import { useEffect, useState } from "react";

export default function ManagePlan({ portalLogin }: { portalLogin: string }) {
  const [sid, setSid] = useState("");
  const [err, setErr] = useState(false);
  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSid(localStorage.getItem("hallready.session.v1") ?? "");
      setErr(new URLSearchParams(window.location.search).has("e"));
    } catch {}
  }, []);
  return (
    <div className="panel" style={{ marginTop: 24 }}>
      {err && (
        <p className="notice" role="alert">
          We couldn&apos;t open your plan from this device. Use the email option below instead.
        </p>
      )}
      {sid && (
        <p>
          <a className="btn accent" href={`/api/portal?session_id=${encodeURIComponent(sid)}`}>
            Manage my plan on this device
          </a>
        </p>
      )}
      {portalLogin ? (
        <p>
          <a className={sid ? "btn alt" : "btn accent"} href={portalLogin}>
            Sign in with the email you paid with
          </a>
          <span className="small" style={{ display: "block", marginTop: 8 }}>
            Stripe emails you a one-time code, then shows your plan with a Cancel button.
          </span>
        </p>
      ) : (
        !sid && <p>Open the link in your receipt email, or email us from the address you paid with and we&apos;ll cancel it the same day.</p>
      )}
      <p className="small" style={{ marginBottom: 0 }}>Payments and cancellations are handled securely by Stripe.</p>
    </div>
  );
}
