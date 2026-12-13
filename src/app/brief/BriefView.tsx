"use client";
import { useEffect, useState } from "react";
import type { Brief } from "@/lib/pack";
import { confirmationCode, decodeBrief } from "@/lib/brief";
import { Evacuate, Invacuate, Lock, Megaphone } from "@/components/icons";

export default function BriefView() {
  const [b, setB] = useState<Brief | null | undefined>(undefined);
  const [name, setName] = useState("");
  const [group, setGroup] = useState("");
  const [ticks, setTicks] = useState([false, false, false]);
  const [code, setCode] = useState("");

  useEffect(() => {
    const read = () => setB(decodeBrief(window.location.hash.slice(1)));
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  if (b === undefined) return <main className="brief">Loading…</main>;
  if (!b)
    return (
      <main className="brief">
        <span className="eyebrow">Safety briefing</span>
        <h1>Briefing not found</h1>
        <p className="lead">This link looks incomplete. Ask the venue for a fresh link, or scan the QR poster again.</p>
      </main>
    );

  const today = new Date().toLocaleDateString("en-CA"); // yyyy-mm-dd in local time
  const all = ticks.every(Boolean) && name.trim();

  return (
    <main className="brief">
      <span className="eyebrow">Safety briefing · 2 minutes</span>
      <h1>{b.n}</h1>
      <p className="lead" style={{ fontSize: 18, marginBottom: 24 }}>
        Please read this before your event. It explains what to do if there is an attack at or near the venue. In any
        emergency, keep yourself safe first.
      </p>

      <div className="bcard">
        <span className="icon orange"><Evacuate /></span>
        <div>
          <span className="what">Danger inside</span>
          <h2>Evacuate</h2>
          <p>Leave by the nearest safe exit, away from the danger. Do not go back in.</p>
          {b.e && <p><b>Exits:</b> {b.e}</p>}
          {b.a && <p><b>Assembly points:</b> {b.a}. Keep moving if it isn&apos;t safe there.</p>}
        </div>
      </div>
      <div className="bcard">
        <span className="icon blue"><Invacuate /></span>
        <div>
          <span className="what">Danger outside</span>
          <h2>Invacuate</h2>
          <p>Bring people inside, away from windows and glass doors.</p>
          {b.s && <p><b>Safer areas:</b> {b.s}</p>}
        </div>
      </div>
      <div className="bcard">
        <span className="icon violet"><Lock /></span>
        <div>
          <span className="what">Attacker nearby</span>
          <h2>Lock down</h2>
          <p>
            Secure doors only if it is safe. Hide, stay quiet, turn off music and lights, silence phones. Never lock fire
            exits in a way that stops escape.
          </p>
        </div>
      </div>
      <div className="bcard">
        <span className="icon green"><Megaphone /></span>
        <div>
          <span className="what">Every time</span>
          <h2>Raise the alarm</h2>
          {b.al && <p>{b.al}</p>}
          <p>Call 999 when it is safe. Remember: Run, Hide, Tell.</p>
          {b.c.length > 0 && (
            <ul>
              {b.c.map(([r, n, p], i) => (
                <li key={i}>
                  {r}: {n} {p && <a href={`tel:${p.replace(/\s/g, "")}`}>{p}</a>}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <form
        className="confirm"
        onSubmit={(e) => {
          e.preventDefault();
          if (all) setCode(confirmationCode(b.n, name, today));
        }}
      >
        <h2>Confirm you&apos;ve read it</h2>
        <p className="small">You&apos;ll get a short code to give the venue. Nothing is sent anywhere.</p>
        <div className="field">
          <label htmlFor="nm">Your name</label>
          <input id="nm" type="text" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="gp">Your group or event (optional)</label>
          <input id="gp" type="text" value={group} onChange={(e) => setGroup(e.target.value)} />
        </div>
        <div className="stack" style={{ gap: 12, marginBottom: 22 }}>
          {[
            "I know where the exits, assembly points and safer areas are.",
            "I will tell my helpers what to do.",
            "I will keep exits clear and follow instructions from the venue or emergency services.",
          ].map((t, i) => (
            <label key={t} className="check">
              <input type="checkbox" checked={ticks[i]} onChange={(e) => setTicks(ticks.map((x, j) => (j === i ? e.target.checked : x)))} />
              {t}
            </label>
          ))}
        </div>
        <button className="btn accent" type="submit" disabled={!all} style={{ width: "100%" }}>
          Get my confirmation code
        </button>
        {code && (
          <div role="status" style={{ marginTop: 22, textAlign: "center" }}>
            <p>Give this code to the venue contact with your name and today&apos;s date:</p>
            <span className="code">{code}</span>
            <p className="small" style={{ marginTop: 12 }}>
              {name.trim()}
              {group.trim() ? `, ${group.trim()}` : ""}, {new Date().toLocaleDateString("en-GB")}
            </p>
          </div>
        )}
      </form>
      <p className="small" style={{ marginTop: 20 }}>
        Prepared by the venue using HallReady. Not produced by the police, the Home Office or the Security Industry
        Authority.
      </p>
    </main>
  );
}
