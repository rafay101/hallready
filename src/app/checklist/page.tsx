import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Martyn's Law one-page checklist · HallReady", robots: { index: false } };

const steps: [string, string[]][] = [
  ["1. Check if you are covered", ["Our building is used by the public for events, worship, sport, food and drink, leisure or community use", "200 or more people (including staff and volunteers) can be inside at once, from time to time", "We wrote down how we worked out that number"]],
  ["2. Agree who is responsible", ["We know who is in control of the building (committee, trustees, PCC, company or council)", "One named person leads on Martyn's Law and reports to the committee"]],
  ["3. Write the four procedures", ["Evacuation: routes out, and where to meet if the assembly point isn't safe", "Invacuation: which rooms are safest, away from glass and outside walls", "Lockdown: which doors lock, who has keys, where to hide", "Communication: how to raise the alarm, who calls 999, how to cut music and lights"]],
  ["4. Make sure people know them", ["Key holders, volunteers and staff have been briefed", "Every hirer gets a short briefing with their booking", "We keep a log of who was briefed and when", "Our hire agreement mentions the procedures"]],
  ["5. Tell the regulator and keep it up to date", ["Notify the SIA when the notification service opens", "Review the procedures at least once a year and after any change to the building or how it is used"]],
];

export default function Checklist() {
  return (
    <main className="checklist-sheet">
      <header>
        <div>
          <span className="eyebrow">Free checklist · updated December 2026</span>
          <h1>Martyn&apos;s Law: one-page checklist</h1>
          <p>For community venues in the standard tier (200 to 799 people). Duties are expected to start in spring 2027.</p>
        </div>
        <b className="mark">HallReady</b>
      </header>
      <div className="cl-grid">
        {steps.map(([h, items]) => (
          <section key={h}>
            <h2>{h}</h2>
            <ul>
              {items.map((x) => (
                <li key={x}>
                  <span className="box" aria-hidden="true" />
                  {x}
                </li>
              ))}
            </ul>
          </section>
        ))}
        <section className="cl-note">
          <h2>What you don&apos;t need</h2>
          <p>No bag searches, CCTV, guards, building works or paid training for the standard tier. Places of worship, schools and childcare stay in the standard tier at any size.</p>
          <h2>Do it in an evening</h2>
          <p>HallReady writes your procedures from plain questions and gives every hirer a two-minute briefing link. Free to build at {site.url.replace("https://", "")}</p>
        </section>
      </div>
      <footer>Not legal advice. Not produced or endorsed by the Home Office or the SIA. Check the statutory guidance at gov.uk.</footer>
    </main>
  );
}
