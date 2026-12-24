import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, Evacuate, Invacuate, Lock, Megaphone } from "@/components/icons";

export const metadata: Metadata = {
  title: "Martyn's Law explained for community venues · HallReady",
  description:
    "A plain-English guide to the Terrorism (Protection of Premises) Act 2025 for village halls, churches and community venues: who is covered, what you must do, when it starts and how hirers fit in.",
};

const toc: [string, string][] = [
  ["what", "What Martyn's Law is"],
  ["covered", "Is your venue covered?"],
  ["who", "Who is responsible"],
  ["duties", "What you have to do"],
  ["procedures", "The four procedures"],
  ["hirers", "Hirers and shared buildings"],
  ["not", "What you don't have to do"],
  ["when", "When it starts"],
  ["enforcement", "Enforcement and penalties"],
  ["steps", "A 6-step plan for your committee"],
  ["by-venue", "Guides by venue type"],
  ["sources", "Official sources"],
];

export default function Guide() {
  return (
    <main>
      <section className="guide-hero">
        <div className="wrap">
          <span className="eyebrow">Plain-English guide · updated December 2026</span>
          <h1 style={{ maxWidth: 900 }}>Martyn&apos;s Law, explained for community venues.</h1>
          <p className="lead" style={{ maxWidth: 720 }}>
            Everything a volunteer committee needs to know about the Terrorism (Protection of Premises) Act 2025, without
            the legal language. About a 10-minute read.
          </p>
        </div>
      </section>

      <div className="wrap article">
        <nav className="toc" aria-label="On this page">
          <b>On this page</b>
          {toc.map(([id, t]) => (
            <a key={id} href={`#${id}`}>
              {t}
            </a>
          ))}
        </nav>

        <article className="prose">
          <h2 id="what">What Martyn&apos;s Law is</h2>
          <p>
            Martyn Hett was 29 when he was killed, with 21 others, in the Manchester Arena attack on 22 May 2017. His mum,
            Figen Murray, spent years campaigning for a law that would make public venues think ahead about how to keep
            people safe if an attack happened.
          </p>
          <p>
            The result is the Terrorism (Protection of Premises) Act 2025, known as Martyn&apos;s Law. It became law on 3
            April 2025 and applies across the whole UK. The Security Industry Authority (SIA) is the regulator.
          </p>
          <div className="callout">
            <p>
              <b>In one sentence:</b> if 200 or more people can be at your venue at the same time, you will need to tell the
              SIA, and have simple procedures for an attack that the people running your events know about. The law doesn&apos;t
              require a written document at the standard tier, but the official guidance recommends writing them down.
            </p>
          </div>

          <h2 id="covered">Is your venue covered?</h2>
          <p>Three things decide it.</p>
          <ol>
            <li>
              <b>It is a building</b> (or buildings) that the public can go into. Open land like a playing field with no
              building is usually out.
            </li>
            <li>
              <b>It is used for a listed purpose</b>, which includes entertainment and events, places of worship, community
              and leisure use, and food and drink. Village halls, church halls and churches fall within these.
            </li>
            <li>
              <b>It is reasonable to expect 200 or more people there at the same time</b>, from time to time. This counts
              everyone: the public, staff, volunteers and performers.
            </li>
          </ol>
          <div className="kv">
            <div>
              <b>0–199</b>
              <span>Not covered by the Act.</span>
            </div>
            <div>
              <b>200–799</b>
              <span>Standard tier. Where most community venues sit.</span>
            </div>
            <div>
              <b>800+</b>
              <span>Enhanced tier, with extra duties. Places of worship and schools stay standard.</span>
            </div>
          </div>
          <h3>How to count your number</h3>
          <p>
            The guidance asks for a realistic figure for your busiest times, not your average week and not a once-in-a-lifetime
            crowd. Think about the Christmas fair, the summer fete, weddings, Easter and Christmas services, and how often they
            happen. Your fire safety occupancy figure is a useful starting point, but it does not decide your tier on its own.
          </p>
          <p>
            Write down how you worked it out, for example ticket sales, door counts or booking forms. The regulator can ask to
            see it, and HallReady puts it on the first page of your pack.
          </p>

          <h2 id="who">Who is responsible</h2>
          <p>
            The duties fall on the <b>responsible person</b>: whoever is in control of the premises for the purposes of the
            activity that brings people in. For most village halls this is the management committee or charity trustees. For
            churches it is usually the parochial church council or the trustees who manage the building.
          </p>
          <p>
            A committee acts through people, so name a lead (often the chair or bookings secretary) who keeps the procedures
            up to date and makes sure they reach hirers.
          </p>

          <h2 id="duties">What you have to do</h2>
          <p>A standard tier venue has two duties.</p>
          <h3>1. Notify the SIA</h3>
          <p>
            Tell the regulator that you are responsible for the premises, and tell it again if you stop being responsible or
            the details change. The SIA will open an online service when the duties start.
          </p>
          <h3>2. Have public protection procedures in place</h3>
          <p>
            Have the four procedures below, as far as is reasonably practicable, and make sure the people working at the
            venue (staff and volunteers) know what they are and what to do. The procedures should suit your building, your
            events and the people you have.
          </p>

          <h2 id="procedures">The four procedures</h2>
          <div className="grid2" style={{ margin: "24px 0" }}>
            {[
              [<Evacuate key="e" size={24} />, "orange", "Evacuation", "Getting people out of the building safely, away from the danger, when the threat is inside."],
              [<Invacuate key="i" size={24} />, "blue", "Invacuation", "Bringing people into the building, or into safer parts of it, when the threat is outside."],
              [<Lock key="l" size={24} />, "violet", "Lockdown", "Stopping an attacker getting in, or people leaving into danger, by securing doors where it is safe to do so."],
              [<Megaphone key="m" size={24} />, "green", "Communication", "Alerting people quickly and clearly, calling 999, warning neighbours and keeping people informed."],
            ].map(([icon, tone, t, d]) => (
              <div className="card" key={t as string} style={{ padding: 22 }}>
                <div className={`icon ${tone}`} style={{ width: 44, height: 44, marginBottom: 14 }}>{icon}</div>
                <h3 style={{ marginTop: 0, fontSize: 19 }}>{t}</h3>
                <p style={{ fontSize: 15.5 }}>{d}</p>
              </div>
            ))}
          </div>
          <p>
            These sit alongside your fire procedures, which do not change. The big difference is that in an attack, going
            outside is not always safest. Sometimes the right call is to bring people in, close the doors and keep quiet.
          </p>

          <h2 id="hirers">Hirers and shared buildings</h2>
          <p>
            This is where community venues differ from big commercial ones. Many events are run by hirers, not by the
            committee. The committee stays responsible, but the hirer is the person in the room, so they need to know your
            procedures before their event.
          </p>
          <ul>
            <li>Give every hirer a short briefing with exits, safer areas and how to raise the alarm.</li>
            <li>Ask them to name an organiser in charge on the day, and to brief their own helpers.</li>
            <li>Add a clause to your hire agreement so this is part of every booking.</li>
            <li>Keep a simple log of who has been briefed and when.</li>
            <li>
              If you share a building, for example a church hall used by a nursery, agree with the other organisation who does
              what in an emergency.
            </li>
          </ul>
          <div className="callout grey">
            <p>
              <b>How HallReady helps:</b> your pack includes a hire agreement clause and a briefing log, and every venue gets a
              briefing link and QR poster. Hirers read it on their phone and get a confirmation code for your log.
            </p>
          </div>

          <h2 id="not">What you don&apos;t have to do</h2>
          <ul>
            <li>No physical security measures, such as bag searches, barriers or CCTV, for the standard tier.</li>
            <li>No set training course. People just need to know the procedures.</li>
            <li>No written security plan or designated senior individual. Those are for the enhanced tier (800+).</li>
            <li>No paperwork sent to the SIA beyond the notification.</li>
          </ul>
          <p>
            Even so, writing your procedures down is the easiest way to make sure everyone knows them, and to show the
            regulator you have done what is reasonably practicable.
          </p>

          <h2 id="when">When it starts</h2>
          <p>
            The Act became law on 3 April 2025 with an implementation period of at least 24 months. The Home Office published
            its statutory guidance in 2026, and the SIA expects the duties to come into force in spring 2027. The exact start
            date will be set by regulations.
          </p>
          <p>
            Committees often meet only every month or two, so starting now means you can agree your procedures at a normal
            meeting rather than in a rush.
          </p>

          <h2 id="enforcement">Enforcement and penalties</h2>
          <p>
            The SIA has said it will take a supportive approach, starting with advice and guidance. It can inspect, ask for
            information and issue notices requiring you to put things right. For standard tier premises, the maximum penalty is
            £10,000. Enhanced tier penalties are much higher.
          </p>

          <h2 id="steps">A 6-step plan for your committee</h2>
          <ol>
            <li><b>Count.</b> Work out your busiest realistic number and write down how.</li>
            <li><b>Walk round.</b> Note every exit, the best safer rooms, which doors lock and where the keys are.</li>
            <li><b>Write.</b> Draft the four procedures and a one-page briefing. HallReady does this from your answers.</li>
            <li><b>Agree.</b> Approve them at a committee meeting and update your hire agreement.</li>
            <li><b>Share.</b> Brief volunteers and every hirer, and keep a log.</li>
            <li><b>Notify and review.</b> Notify the SIA when its service opens, and review once a year.</li>
          </ol>
          <div className="callout">
            <p style={{ marginBottom: 14 }}>
              <b>Do steps 1 to 5 tonight.</b> HallReady turns your answers into a full pack and a hirer briefing link. Free
              to build and preview.
            </p>
            <Link href="/build" className="btn accent">
              Start your pack <Arrow className="arrow" />
            </Link>
          </div>

          <h2 id="by-venue">Guides by venue type</h2>
          <ul>
            <li><Link href="/martyns-law/village-halls">Martyn&apos;s Law for village halls</Link></li>
            <li><Link href="/martyns-law/churches">Martyn&apos;s Law for churches and places of worship</Link></li>
            <li><Link href="/martyns-law/sports-clubs">Martyn&apos;s Law for sports clubs</Link></li>
            <li><Link href="/martyns-law/pubs">Martyn&apos;s Law for pubs and small venues</Link></li>
            <li><Link href="/venues">All venue types</Link>, including mosques and temples, music venues, theatres, wedding venues, schools and more</li>
          </ul>

          <h2 id="sources">Official sources</h2>
          <ul className="sources">
            <li>
              <a href="https://www.legislation.gov.uk/ukpga/2025/10/contents">Terrorism (Protection of Premises) Act 2025</a>,
              legislation.gov.uk
            </li>
            <li>
              <a href="https://www.gov.uk/government/publications/the-terrorism-protection-of-premises-act-2025/terrorism-protection-of-premises-act-2025-statutory-guidance">
                Statutory guidance
              </a>
              , Home Office, GOV.UK
            </li>
            <li>
              <a href="https://www.gov.uk/government/collections/terrorism-protection-of-premises-act-2025">
                Act collection and factsheets
              </a>
              , GOV.UK
            </li>
            <li>
              <a href="https://www.sia.homeoffice.gov.uk/">Security Industry Authority</a>, the regulator
            </li>
          </ul>
          <p className="small">
            This guide is a summary to help volunteers get started. It is not legal advice, and it is not produced or endorsed
            by the Home Office or the SIA. Always check the latest official guidance.
          </p>
        </article>
      </div>
    </main>
  );
}
