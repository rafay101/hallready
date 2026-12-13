"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import { Venue, emptyVenue, isUnlocked, loadVenue, setUnlocked } from "@/lib/venue";
import { Block, buildPack, toBrief } from "@/lib/pack";
import { confirmationCode, encodeBrief } from "@/lib/brief";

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
            <li key={x}>{x}</li>
          ))}
        </ol>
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

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setV(loadVenue() ?? emptyVenue);
    setU(isUnlocked());
    setReady(true);
    const sid = new URLSearchParams(window.location.search).get("session_id");
    if (sid) {
      setStatus("Checking your payment…");
      fetch(`/api/verify?session_id=${encodeURIComponent(sid)}`)
        .then((r) => r.json())
        .then((j) => {
          if (j.paid) {
            setUnlocked();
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
    setStatus("Opening secure checkout…");
    try {
      const r = await fetch("/api/checkout", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ venue: v.venueName }) });
      const j = await r.json();
      if (j.url) window.location.href = j.url;
      else setStatus(j.error || "Checkout isn't available yet.");
    } catch {
      setStatus("Checkout isn't available right now. Please try again.");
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

  if (!ready) return <main className="wrap"><p style={{ padding: "40px 0" }}>Loading your pack…</p></main>;
  const missing = !v.venueName.trim();
  const codeOk = check.name && check.date && check.code && confirmationCode(v.venueName, check.name, check.date) === check.code.trim().toUpperCase();

  return (
    <main className="wrap">
      <div className="toolbar">
        <Link href="/build" className="btn alt">
          ← Edit answers
        </Link>
        <button className="btn" onClick={() => window.print()}>
          Print or save as PDF
        </button>
        {unlocked && (
          <button className="btn alt" onClick={downloadIcs}>
            Add review reminder to calendar
          </button>
        )}
      </div>
      {status && (
        <p role="status" className="unlock">
          {status}
        </p>
      )}
      {missing && (
        <div className="unlock">
          You haven&apos;t entered your venue yet, so this is a blank template. <Link href="/build">Start building</Link> or{" "}
          <Link href="/build?sample=1">load the sample</Link>.
        </div>
      )}
      {!unlocked && (
        <div className="unlock no-print">
          <strong>This is a free preview.</strong> Unlock for £49 a year per venue to remove the DRAFT watermark and get your
          hirer briefing link and QR poster.
          <div style={{ marginTop: 12 }}>
            <button className="btn accent" onClick={buy}>
              Unlock this venue: £49
            </button>
          </div>
        </div>
      )}

      <section className="sheet no-print" aria-labelledby="hirer-h">
        <span className="part">Share</span>
        <h2 id="hirer-h">Hirer and volunteer briefing link</h2>
        {unlocked ? (
          <div className="qr">
            {qr ? <img src={qr} alt="QR code for the briefing page" /> : <div />}
            <div>
              <p>
                Send this link with every booking confirmation, or print the QR poster (Part L) and put it by the door.
                Hirers read the one-page briefing and get a confirmation code to give you for your briefing log.
              </p>
              <div className="copy-field">
                <input type="text" readOnly value={link} aria-label="Briefing link" />
                <button
                  className="btn"
                  onClick={() => navigator.clipboard.writeText(link).then(() => setCopied(true)).catch(() => setCopied(false))}
                >
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <p className="small" style={{ marginTop: 8 }}>
                If you change your answers, the link and QR code change too. Reprint the poster after each update.
              </p>
            </div>
          </div>
        ) : (
          <p>Unlock to get a shareable briefing link and QR code for this venue.</p>
        )}
        {unlocked && (
          <details>
            <summary>Check a hirer&apos;s confirmation code</summary>
            <div className="row2" style={{ marginTop: 12 }}>
              <input type="text" placeholder="Name they entered" value={check.name} onChange={(e) => setCheck({ ...check, name: e.target.value })} aria-label="Name" />
              <input type="date" value={check.date} onChange={(e) => setCheck({ ...check, date: e.target.value })} aria-label="Date" />
            </div>
            <div className="copy-field" style={{ marginTop: 10 }}>
              <input type="text" placeholder="Code" value={check.code} onChange={(e) => setCheck({ ...check, code: e.target.value })} aria-label="Code" />
            </div>
            {check.code && <p role="status" style={{ marginTop: 8 }}>{codeOk ? "✓ Code matches. Add it to your briefing log." : "Code doesn't match yet. Check the name spelling and date."}</p>}
          </details>
        )}
      </section>

      <div className="pack">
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
            <span className="part">Part L</span>
            <h2 style={{ fontSize: 40 }}>Running an event here?</h2>
            <p style={{ fontSize: 22 }}>Scan to read the 2-minute safety briefing for {v.venueName || "this venue"}.</p>
            <img src={qr} alt="QR code for the briefing page" style={{ width: 320, height: 320 }} />
            <p style={{ fontSize: 18 }}>In an emergency: Run, Hide, Tell. Call 999 when it is safe.</p>
          </section>
        )}
      </div>
    </main>
  );
}
