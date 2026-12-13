"use client";
import { useEffect, useState } from "react";
import type { Brief } from "@/lib/pack";
import { confirmationCode, decodeBrief } from "@/lib/brief";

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
        <h1>Briefing not found</h1>
        <p>This link looks incomplete. Ask the venue for a fresh link or scan the QR poster again.</p>
      </main>
    );

  const today = new Date().toLocaleDateString("en-CA"); // yyyy-mm-dd in local time
  const all = ticks.every(Boolean) && name.trim();

  return (
    <main className="brief">
      <p className="small">Safety briefing for people running events at</p>
      <h1 style={{ fontSize: 34 }}>{b.n}</h1>
      <p>
        Please read this before your event. It takes two minutes. It explains what to do if there is an attack at or near
        the venue. In any emergency, keep yourself safe first.
      </p>

      <div className="card">
        <p className="big">Danger inside? Evacuate.</p>
        <p>Leave by the nearest safe exit, away from the danger. Do not go back in.</p>
        {b.e && <p><strong>Exits:</strong> {b.e}</p>}
        {b.a && <p style={{ marginBottom: 0 }}><strong>Assembly points:</strong> {b.a}. Keep moving if it isn&apos;t safe there.</p>}
      </div>
      <div className="card">
        <p className="big">Danger outside? Invacuate.</p>
        <p style={{ marginBottom: b.s ? 14 : 0 }}>Bring people inside, away from windows and glass doors.</p>
        {b.s && <p style={{ marginBottom: 0 }}><strong>Safer areas:</strong> {b.s}</p>}
      </div>
      <div className="card">
        <p className="big">Attacker nearby? Lock down.</p>
        <p style={{ marginBottom: 0 }}>
          Secure doors only if it is safe. Hide, stay quiet, turn off music and lights, silence phones. Never lock fire exits
          in a way that stops escape.
        </p>
      </div>
      <div className="card">
        <p className="big">Raise the alarm</p>
        {b.al && <p>{b.al}</p>}
        <p>Call 999 when it is safe. Remember: Run, Hide, Tell.</p>
        {b.c.length > 0 && (
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            {b.c.map(([r, n, p], i) => (
              <li key={i}>
                {r}: {n} {p && <a href={`tel:${p.replace(/\s/g, "")}`}>{p}</a>}
              </li>
            ))}
          </ul>
        )}
      </div>

      <form
        className="card"
        onSubmit={(e) => {
          e.preventDefault();
          if (all) setCode(confirmationCode(b.n, name, today));
        }}
      >
        <h2 style={{ fontSize: 24 }}>Confirm you&apos;ve read it</h2>
        <div className="field">
          <label htmlFor="nm">Your name</label>
          <input id="nm" type="text" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="gp">Your group or event (optional)</label>
          <input id="gp" type="text" value={group} onChange={(e) => setGroup(e.target.value)} />
        </div>
        {[
          "I know where the exits, assembly points and safer areas are.",
          "I will tell my helpers what to do.",
          "I will keep exits clear and follow instructions from the venue or emergency services.",
        ].map((t, i) => (
          <label key={t} style={{ display: "flex", gap: 10, fontWeight: 400, marginBottom: 10 }}>
            <input
              type="checkbox"
              style={{ width: 20, height: 20, flex: "none", marginTop: 3 }}
              checked={ticks[i]}
              onChange={(e) => setTicks(ticks.map((x, j) => (j === i ? e.target.checked : x)))}
            />
            {t}
          </label>
        ))}
        <button className="btn" type="submit" disabled={!all}>
          Get my confirmation code
        </button>
        {code && (
          <div role="status" style={{ marginTop: 16 }}>
            <p>Give this code to the venue contact with your name and today&apos;s date:</p>
            <span className="code">{code}</span>
            <p className="small" style={{ marginTop: 10 }}>
              {name.trim()}
              {group.trim() ? `, ${group.trim()}` : ""}, {new Date().toLocaleDateString("en-GB")}
            </p>
          </div>
        )}
      </form>
      <p className="small">
        This briefing was prepared by the venue using HallReady. It is not produced by the police, the Home Office or the
        Security Industry Authority.
      </p>
    </main>
  );
}
