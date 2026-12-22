"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import { Venue, emptyVenue, isUnlocked, loadVenue, setUnlocked } from "@/lib/venue";
import { Block, buildPack, toBrief } from "@/lib/pack";
import { confirmationCode, encodeBrief } from "@/lib/brief";
import { Arrow, Calendar, Doc, Printer } from "@/components/icons";
import { packToDocx } from "@/lib/docx";

function BlockView({ b }: { b: Block }) {
  switch (b.kind) {
    case "p":
      return <p>{b.text}</p>;
    case "note":
      return <div className="note">{b.text}</div>;
    case "ul":
      return (
        <ul>
          {b.items.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {b.items.map((x) => (
            <li key={x} className={x.startsWith("“") ? "hang" : undefined}>
              {x}
            </li>
          ))}
        </ol>
      );
    case "cards":
      return (
        <div className="bcards">
          {b.cards.map((c) => (
            <div className="bcut" key={c.title}>
              <span className="what">{c.tag}</span>
              <b>{c.title}</b>
              <ul>
                {c.lines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
    case "plan":
      return (
        <div>
          <div className="planbox" aria-label="Blank box for your floor plan" />
          <ul className="legend">
            {b.legend.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      );
    case "table": {
      const hasHead = b.head.some((h) => h);
      return (
        <table>
          {hasHead && (
            <thead>
              <tr>
                {b.head.map((h, i) => (
                  <th key={i}>{h}</th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {b.rows.map((r, i) => (
              <tr key={i}>
                {r.map((c, j) => (hasHead || j > 0 ? <td key={j}>{c}</td> : <th key={j} scope="row">{c}</th>))}
              </tr>
            ))}
            {Array.from({ length: b.blankRows ?? 0 }).map((_, i) => (
              <tr key={"b" + i}>
                {b.head.map((_, j) => (
                  <td key={j} className="blank" />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
    }
  }
}

function icsFor(v: Venue): string {
  const base = v.lastReview ? new Date(v.lastReview + "T09:00:00") : new Date();
  base.setFullYear(base.getFullYear() + 1);
  const d = base.toISOString().slice(0, 10).replace(/-/g, "");
  const stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const name = (v.venueName || "Venue").replace(/[,;\\]/g, " ");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//HallReady//EN",
    "BEGIN:VEVENT",
    `UID:${stamp}-hallready@hallready`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${d}`,
    `SUMMARY:Review Martyn's Law procedures: ${name}`,
    "DESCRIPTION:Annual review of public protection procedures. Use the checklist in Part K of your HallReady pack.",
    "BEGIN:VALARM",
    "TRIGGER:-P14D",
    "ACTION:DISPLAY",
    "DESCRIPTION:Martyn's Law review due in two weeks",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export default function PackView() {
  const [v, setV] = useState<Venue>(emptyVenue);
  const [unlocked, setU] = useState(false);
  const [status, setStatus] = useState("");
  const [qr, setQr] = useState("");
  const [link, setLink] = useState("");
  const [copied, setCopied] = useState(false);
  const [check, setCheck] = useState({ name: "", date: "", code: "" });
  const [ready, setReady] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [pilot, setPilot] = useState("");
  const [isPilot, setIsPilot] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setV(loadVenue() ?? emptyVenue);
    setU(isUnlocked());
    try {
      setIsPilot(localStorage.getItem("hallready.pilot.v1") === "1" || new URLSearchParams(window.location.search).has("pilot"));
    } catch {}
    setReady(true);
    const sid = new URLSearchParams(window.location.search).get("session_id");
    if (sid) {
      setStatus("Checking your payment…");
      fetch(`/api/verify?session_id=${encodeURIComponent(sid)}`)
        .then((r) => r.json())
        .then((j) => {
          if (j.paid) {
            setUnlocked();
            try {
              localStorage.setItem("hallready.session.v1", sid);
            } catch {}
            setU(true);
            setStatus("Payment received. Your pack is unlocked. Thank you!");
            window.history.replaceState(null, "", "/pack");
          } else setStatus("We couldn't confirm that payment yet. If you were charged, email us and we'll unlock it.");
        })
        .catch(() => setStatus("We couldn't check your payment. Please refresh the page."));
    }
  }, []);

  const sections = useMemo(() => (ready ? buildPack(v) : []), [v, ready]);

  useEffect(() => {
    const url = `${window.location.origin}/brief#${encodeBrief(toBrief(v))}`;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLink(url);
    QRCode.toDataURL(url, { margin: 1, width: 360, errorCorrectionLevel: "M" }).then(setQr).catch(() => setQr(""));
  }, [v]);

  async function buy() {
    if (!agreed) {
      setStatus("Please tick the box to accept the terms first.");
      return;
    }
    setStatus("Opening secure checkout…");
    try {
      const r = await fetch("/api/checkout", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ venue: v.venueName, accepted: agreed }) });
      const j = await r.json();
      if (j.url) window.location.href = j.url;
      else setStatus(j.error || "Checkout isn't available yet.");
    } catch {
      setStatus("Checkout isn't available right now. Please try again.");
    }
  }

  async function applyPilotCode(e: React.FormEvent) {
    e.preventDefault();
    setStatus("Checking your code…");
    try {
      const r = await fetch("/api/pilot-code", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ code: pilot }) });
      const j = await r.json();
      if (!j.ok) throw new Error(j.error);
      setUnlocked();
      setU(true);
      setStatus("Pilot code accepted. Your pack is unlocked for 12 months. Thank you for helping us test HallReady.");
    } catch (err) {
      setStatus(err instanceof Error && err.message ? err.message : "That code didn't work.");
    }
  }

  function downloadIcs() {
    const blob = new Blob([icsFor(v)], { type: "text/calendar" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "martyns-law-review.ics";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  async function downloadDocx() {
    const blob = await packToDocx(sections, v.venueName);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${(v.venueName || "venue").replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-martyns-law-procedures.docx`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  if (!ready) return <main className="wrap"><p style={{ padding: "64px 0" }}>Loading your pack…</p></main>;
  const missing = !v.venueName.trim();
  const codeOk = check.name && check.date && check.code && confirmationCode(v.venueName, check.name, check.date) === check.code.trim().toUpperCase();

  return (
    <main className="wrap">
      <div className="packhead">
        <div>
          <span className="eyebrow">Your procedures pack</span>
          <h1>{v.venueName.trim() || "Your venue"}</h1>
        </div>
        <div className="toolbar">
          <Link href="/build" className="btn alt">
            Edit answers
          </Link>
          {unlocked && (
            <button className="btn alt" onClick={downloadDocx}>
              <Doc size={18} /> Word copy
            </button>
          )}
          <button className="btn" onClick={() => window.print()}>
            <Printer size={18} /> Print or save PDF
          </button>
        </div>
      </div>

      <div className="packgrid">
        <div className="pack">
          {status && (
            <p role="status" className="notice">
              {status}
            </p>
          )}
          {missing && (
            <div className="notice info">
              You haven&apos;t entered your venue yet, so this is a blank template. <Link href="/build">Start building</Link> or{" "}
              <Link href="/build?sample=1">load the sample hall</Link>.
            </div>
          )}
          {sections.map((s) => (
            <section className="sheet" key={s.id} id={s.id}>
              {!unlocked && <div className="watermark" aria-hidden="true">DRAFT</div>}
              <span className="part">{s.part}</span>
              <h2>{s.title}</h2>
              {s.intro && <p className="intro">{s.intro}</p>}
              {s.blocks.map((b, i) => (
                <BlockView key={i} b={b} />
              ))}
            </section>
          ))}
          {unlocked && qr && (
            <section className="sheet" id="poster" style={{ textAlign: "center" }}>
              <span className="part">Part O · QR poster</span>
              <h2 style={{ fontSize: 44, marginTop: 24 }}>Running an event here?</h2>
              <p style={{ fontSize: 22 }}>Scan to read the 2-minute safety briefing for {v.venueName || "this venue"}.</p>
              <img src={qr} alt="QR code for the briefing page" style={{ width: 320, height: 320, margin: "24px auto" }} />
              <p style={{ fontSize: 18 }}>In an emergency: Run, Hide, Tell. Call 999 when it is safe.</p>
            </section>
          )}
        </div>

        <aside className="packside no-print">
          {!unlocked ? (
            <div className="sidecard dark">
              <span className="eyebrow" style={{ color: "#ff8a66" }}>Free preview</span>
              <h3>Unlock this venue</h3>
              <div className="price-mini">£49<span style={{ fontSize: 16, color: "#b6bac4", fontWeight: 400, letterSpacing: 0 }}> first year</span></div>
              <p>Remove the DRAFT watermark and get your hirer briefing link, QR poster, code checker and review reminder.</p>
              <label className="check small terms-tick">
                <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
                <span>
                  I accept the <Link href="/terms">terms</Link> and <Link href="/privacy">privacy policy</Link>.
                </span>
              </label>
              <button className="btn accent" style={{ width: "100%" }} onClick={buy} disabled={!agreed} aria-disabled={!agreed}>
                Unlock for £49 <Arrow size={16} className="arrow" />
              </button>
              <p className="renew-note">
                Then renews automatically at £29 a year until you cancel. We email you 7 days before. Cancel online any time on{" "}
                <Link href="/account">Manage plan</Link>. 14-day refund.
              </p>
              {isPilot && (
              <form className="pilot-code" onSubmit={applyPilotCode}>
                <label htmlFor="pilot-code" className="sr-only">
                  Pilot code
                </label>
                <input id="pilot-code" type="text" placeholder="Have a pilot code?" value={pilot} onChange={(e) => setPilot(e.target.value)} />
                <button className="btn alt sm" type="submit" disabled={!pilot.trim()}>
                  Apply
                </button>
              </form>
              )}
            </div>
          ) : (
            <div className="sidecard">
              <p className="renew-note" style={{ marginTop: 0 }}>
                <Link href="/account">Manage or cancel your plan</Link>
              </p>
              <span className="eyebrow">Share with hirers</span>
              <h3>Briefing link</h3>
              <p>Send it with every booking, or print the QR poster (Part O) for the door.</p>
              {qr && (
                <div className="qrbox">
                  <img src={qr} alt="QR code for the briefing page" />
                </div>
              )}
              <div className="copy-field">
                <input type="text" readOnly value={link} aria-label="Briefing link" />
                <button className="btn sm" onClick={() => navigator.clipboard.writeText(link).then(() => setCopied(true)).catch(() => setCopied(false))}>
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <p className="small" style={{ marginTop: 10, marginBottom: 0 }}>
                Change your answers and the link changes too. Reprint the poster after each update.
              </p>
            </div>
          )}
          {unlocked && (
            <div className="sidecard">
              <h3>Check a hirer&apos;s code</h3>
              <div className="stack" style={{ gap: 8 }}>
                <input type="text" placeholder="Name they entered" value={check.name} onChange={(e) => setCheck({ ...check, name: e.target.value })} aria-label="Name" />
                <input type="date" value={check.date} onChange={(e) => setCheck({ ...check, date: e.target.value })} aria-label="Date" />
                <input type="text" placeholder="Code" value={check.code} onChange={(e) => setCheck({ ...check, code: e.target.value })} aria-label="Code" />
              </div>
              {check.code && (
                <p role="status" style={{ marginTop: 10, marginBottom: 0, fontWeight: 500, color: codeOk ? "var(--ok)" : "var(--muted)" }}>
                  {codeOk ? "✓ Code matches. Add it to your briefing log." : "No match yet. Check the spelling and date."}
                </p>
              )}
              <button className="btn alt sm" style={{ marginTop: 14 }} onClick={downloadIcs}>
                <Calendar size={16} /> Add yearly review to calendar
              </button>
            </div>
          )}
          <div className="sidecard">
            <h3>In this pack</h3>
            <nav className="jump" aria-label="Pack sections">
              {sections.map((s) => (
                <a key={s.id} href={`#${s.id}`}>
                  <span>{s.part}</span>
                  {s.title.length > 34 ? s.title.slice(0, 32) + "…" : s.title}
                </a>
              ))}
            </nav>
          </div>
        </aside>
      </div>
    </main>
  );
}
