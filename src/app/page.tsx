import Link from "next/link";
import Image from "next/image";
import ScopeCheck from "@/components/ScopeCheck";
import SignUp from "@/components/SignUp";
import { guides } from "@/lib/guides";
import { Arrow, Calendar, Check, Doc, Evacuate, Invacuate, Lock, Megaphone, People, QrIcon, Shield } from "@/components/icons";

const faqs: [string, string][] = [
  [
    "When does Martyn's Law start?",
    "The Terrorism (Protection of Premises) Act 2025 became law on 3 April 2025, with at least two years to prepare. The regulator, the Security Industry Authority (SIA), expects the duties to start in spring 2027. The exact date will be set by regulations, and we will update HallReady when it is.",
  ],
  [
    "What does a standard tier venue actually have to do?",
    "Two things. Tell the SIA that you are responsible for the venue, and have four public protection procedures (evacuation, invacuation, lockdown and communication) that the people running your events know about. You do not have to buy equipment, make building works or do formal training.",
  ],
  [
    "Who is responsible when a hirer is running the event?",
    "The person or body in control of the premises: usually the management committee, trustees, parochial church council or the operating company. But the hirer is the one in the room, so they need to know what to do. That is why HallReady gives every hirer a two-minute briefing and a confirmation code for your log.",
  ],
  [
    "We're under 200 most weeks. Does it still apply?",
    "It depends on your busiest realistic events, not your average week. If events such as a Christmas fair, wedding or big service regularly reach 200 people at once (staff and volunteers included), you are in. A one-off surprise crowd does not count. The free check above gives you a quick answer.",
  ],
  [
    "Is this different from our fire procedures?",
    "Yes. Your fire plan stays as it is. Martyn's Law adds plans for an attack, where the danger can be inside or outside, so sometimes the safest thing is to bring people in and lock the doors rather than send them out.",
  ],
  [
    "What happens if we get it wrong?",
    "The SIA says it will start with advice and support. For standard tier premises, penalties can reach £10,000. Clear procedures plus a record of who you have briefed is the simplest way to show you did what was reasonably practicable.",
  ],
  [
    "Does it apply in Scotland, Wales and Northern Ireland?",
    "Yes. The Act covers the whole of the UK, and the SIA is the regulator everywhere.",
  ],
  [
    "Where is our information kept?",
    "In your own browser. We do not store your answers on our servers. The hirer link carries the briefing inside the link itself, so only include details you are happy for hirers to read.",
  ],
  [
    "Can we do this for free?",
    "Yes. You can meet the standard tier duties without buying anything: the government publishes free guidance and a free planning tool. HallReady is for venues that would rather answer plain questions and get a finished pack, a hirer briefing link and a log in under an hour. You can build and preview everything here for free too.",
  ],
  [
    "Is this legal advice?",
    "No. HallReady is an independent template tool built from the Act and the Home Office statutory guidance. It is not affiliated with the Home Office or the SIA. You decide what is right for your venue.",
  ],
];

const procedures = [
  {
    icon: <Evacuate size={26} />,
    tone: "orange",
    title: "Evacuation",
    tag: "Get people out",
    body: "Clear routes out of the building, away from the danger, to a place that is safe. Not always your fire assembly point.",
    when: "Danger is inside the building.",
  },
  {
    icon: <Invacuate size={26} />,
    tone: "blue",
    title: "Invacuation",
    tag: "Bring people in",
    body: "Move people from outside, and from rooms with glass, into safer areas inside, away from windows and outside walls.",
    when: "Danger is outside.",
  },
  {
    icon: <Lock size={26} />,
    tone: "violet",
    title: "Lockdown",
    tag: "Keep danger out",
    body: "Secure doors you can lock safely, keep people quiet and out of sight, turn off music and lights until police say it is safe.",
    when: "An attacker is nearby.",
  },
  {
    icon: <Megaphone size={26} />,
    tone: "green",
    title: "Communication",
    tag: "Tell people fast",
    body: "How you raise the alarm, who calls 999, which neighbours you warn and who speaks for the venue afterwards.",
    when: "Every incident, from the first second.",
  },
];

const contents: [string, string, string][] = [
  ["Cover", "Venue details", "Responsible person, version and next review date."],
  ["Part A", "Capacity evidence", "Why you are in the standard tier, and how you worked it out."],
  ["Part B–E", "The four procedures", "Evacuation, invacuation, lockdown and communication, written for your building."],
  ["Part F", "Who does what", "Roles on the day, with back-ups."],
  ["Part G", "Hirers and shared use", "Rules for hirers and a ready-made hire agreement clause."],
  ["Part H", "SIA notification record", "What you told the regulator, and when."],
  ["Part I", "One-page briefing", "For the noticeboard and every hirer."],
  ["Part J", "Briefing log", "Who you briefed, how and when."],
  ["Part K", "Annual review checklist", "Eight questions to ask once a year."],
  ["Part L–N", "Briefing cards, script and floor plan", "Cut-out cards for volunteers, a 10-minute talk and a plan template."],
  ["Part O", "QR poster", "Hirers scan it to read the briefing on their phone."],
  ["Word", "Editable copy", "Download the whole pack as a Word document to tweak."],
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="hero">
        <div className="wrap">
          <div>
            <Link href="/pilot" className="pill pill-link">
              <span className="dot" /> Duties expected spring 2027 <span className="pill-sep">·</span> <b>Free pilot for 10 London venues</b> <Arrow size={14} />
            </Link>
            <h1>
              Martyn&apos;s Law, <em>sorted</em> for community venues.
            </h1>
            <p className="lead" style={{ maxWidth: 560 }}>
              For halls, churches, clubs, pubs and every venue that holds 200 or more. Write your four safety procedures in
              under an hour, brief every hirer and volunteer with one link or QR poster, and keep the record that shows you did.
            </p>
            <div className="hero-actions">
              <Link href="/build" className="btn accent lg">
                Start your pack free <Arrow className="arrow" />
              </Link>
              <Link href="/build?sample=1" className="btn alt lg">
                See a sample pack
              </Link>
            </div>
            <div className="hero-proof">
              <span><Check /> Free to build and preview</span>
              <span><Check /> No account needed</span>
              <span><Check /> Built from the statutory guidance</span>
            </div>
          </div>
          <HeroStage />
        </div>
      </section>

      {/* Numbers */}
      <section className="strip" aria-label="Martyn's Law at a glance">
        <div className="wrap">
          <div className="item">
            <div className="num">200<small>+</small></div>
            <p>people at once at your busiest regular events brings your venue in</p>
          </div>
          <div className="item">
            <div className="num">4</div>
            <p>procedures to have in place: evacuate, invacuate, lockdown, communicate</p>
          </div>
          <div className="item">
            <div className="num"><small>up to </small>£10k</div>
            <p>penalty for a standard tier venue that ignores its duties</p>
          </div>
          <div className="item">
            <div className="num"><small>under </small>1 hr</div>
            <p>to build your whole pack with HallReady, at your own pace</p>
          </div>
        </div>
      </section>

      {/* The law in 60 seconds */}
      <section className="section dark">
        <div className="wrap">
          <div className="split" style={{ alignItems: "start", marginBottom: 72 }}>
            <div>
              <span className="eyebrow">Martyn&apos;s Law in 60 seconds</span>
              <h2>A new legal duty for places people gather.</h2>
            </div>
            <div>
              <p className="lead">
                Martyn Hett was one of 22 people killed in the Manchester Arena attack in 2017. His mum, Figen Murray,
                campaigned for every public venue to have a plan for a terrorist attack. That campaign became the Terrorism
                (Protection of Premises) Act 2025.
              </p>
              <p className="lead" style={{ marginBottom: 24 }}>
                For a hall, church, clubhouse or small venue, it is not about guards or scanners. It is about simple, written plans that
                the people running each event actually know.
              </p>
              <Link href="/martyns-law" className="btn alt" style={{ background: "transparent", color: "#fff", borderColor: "#3a3f4b" }}>
                Read the full plain-English guide <Arrow className="arrow" />
              </Link>
            </div>
          </div>
          <div className="timeline">
            <div className="t">
              <div className="date">May 2017</div>
              <h4>Manchester Arena</h4>
              <p>The attack that started Figen Murray&apos;s campaign.</p>
            </div>
            <div className="t">
              <div className="date">3 Apr 2025</div>
              <h4>The Act becomes law</h4>
              <p>Royal Assent, with at least 24 months to prepare.</p>
            </div>
            <div className="t now">
              <div className="date">2026 · now</div>
              <h4>Guidance published</h4>
              <p>The Home Office statutory guidance is out. Time to get ready.</p>
            </div>
            <div className="t future">
              <div className="date">Spring 2027</div>
              <h4>Duties start</h4>
              <p>Venues must notify the SIA and have their procedures in place.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Who is in scope */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Who it covers</span>
            <h2>It all comes down to your busiest days.</h2>
            <p className="lead">
              Count the most people you can reasonably expect inside at the same time, including staff and volunteers. Use
              your Christmas fair or Easter service, not a quiet Tuesday.
            </p>
          </div>
          <div className="tiers">
            <div className="tier">
              <div className="name">Not in scope</div>
              <div className="range">0–199</div>
              <p>No new duties. Keep a note of how you counted.</p>
            </div>
            <div className="tier standard">
              <span className="you">Most community venues</span>
              <div className="name">Standard tier</div>
              <div className="range">200–799</div>
              <p>
                Notify the SIA and have four public protection procedures that your people know. Places of worship and
                schools stay here however big they are.
              </p>
            </div>
            <div className="tier">
              <div className="name">Enhanced tier</div>
              <div className="range">800+</div>
              <p>Extra duties, such as a security plan. Get specialist advice.</p>
            </div>
          </div>
          <p className="small" style={{ marginTop: 16 }}>
            Not sure? <a href="#check">Take the 30-second check</a>.
          </p>
        </div>
      </section>

      {/* Four procedures */}
      <section className="section tint">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">What you need</span>
            <h2>Four procedures. Written for your building.</h2>
            <p className="lead">
              The law asks for these four, &ldquo;so far as reasonably practicable&rdquo;. HallReady asks you plain
              questions about your exits, rooms and doors, then writes each one for you.
            </p>
          </div>
          <div className="grid4">
            {procedures.map((p) => (
              <div className="card proc" key={p.title}>
                <div className={`icon ${p.tone}`}>{p.icon}</div>
                <span className="tagline">{p.tag}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
                <div className="when">
                  <b>Use when:</b> {p.when}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The hirer problem */}
      <section className="section">
        <div className="wrap split">
          <div>
            <span className="eyebrow">Why community venues are different</span>
            <h2>The person in charge changes every night.</h2>
            <p className="lead">
              In a big arena, the same trained staff run every event. In a hall, church, clubhouse or function room, it is the
              toddler group on Monday, yoga on Wednesday and a wedding party on Saturday.
            </p>
            <p className="lead">
              Every one of those organisers needs to know where the exits are, which room is safest and how to raise the
              alarm. Free templates stop at a document. HallReady gets it to the people in the room.
            </p>
            <div className="stack" style={{ marginTop: 28 }}>
              <div className="feature"><span className="icon orange" style={{ width: 40, height: 40, borderRadius: 12, display: "grid", placeItems: "center" }}><QrIcon size={20} /></span><span>One link or QR code per venue, sent with every booking</span></div>
              <div className="feature"><span className="icon green" style={{ width: 40, height: 40, borderRadius: 12, display: "grid", placeItems: "center" }}><Check size={20} /></span><span>Hirers confirm in two minutes on their phone</span></div>
              <div className="feature"><span className="icon blue" style={{ width: 40, height: 40, borderRadius: 12, display: "grid", placeItems: "center" }}><Doc size={20} /></span><span>Their code goes in your briefing log as evidence</span></div>
            </div>
          </div>
          <WeekGraphic />
        </div>
      </section>

      {/* Venue types */}
      <section className="section" id="venues">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Who it&apos;s for</span>
            <h2>Made for every kind of community venue.</h2>
            <p className="lead">
              If 200 or more people can be inside at once, the same four procedures apply. Pick your venue for a short guide and a ready-made example.
            </p>
          </div>
          <div className="venuegrid">
            {guides.map((g) => (
              <Link key={g.slug} href={`/martyns-law/${g.slug}`} className="venuecard">
                <b>{g.name}</b>
                <span>{g.card}</span>
                <Arrow size={16} className="arrow" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section tint" id="how">
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow">How it works</span>
            <h2>From blank page to briefed hirers in three steps.</h2>
          </div>
          <div className="steps">
            <div className="step">
              <div className="shot">
                <Image src="/shots/builder.png" alt="The HallReady builder asking about exits and safe places" fill sizes="(max-width: 860px) 100vw, 33vw" />
              </div>
              <div className="body">
                <span className="n">Step 01</span>
                <h3>Answer plain questions</h3>
                <p>Six short sections about your exits, safer rooms, doors, alarms and contacts. Saved as you type. Tips on every page.</p>
              </div>
            </div>
            <div className="step">
              <div className="shot">
                <Image src="/shots/pack.png" alt="A finished HallReady procedures pack" fill sizes="(max-width: 860px) 100vw, 33vw" />
              </div>
              <div className="body">
                <span className="n">Step 02</span>
                <h3>Get your complete pack</h3>
                <p>Sixteen tidy pages: your procedures, capacity evidence, roles, hire clause, logs and review checklist. Print or save as PDF.</p>
              </div>
            </div>
            <div className="step">
              <div className="shot">
                <Image src="/shots/brief.png" alt="The hirer briefing page on a phone" fill sizes="(max-width: 860px) 100vw, 33vw" />
              </div>
              <div className="body">
                <span className="n">Step 03</span>
                <h3>Brief every hirer</h3>
                <p>Send the link with each booking or pin up the QR poster. Hirers read, tick and give you a confirmation code.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's in the pack */}
      <section className="section">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            <span className="eyebrow">What you get</span>
            <h2>Everything in one place, ready to show.</h2>
            <p className="lead" style={{ marginBottom: 32 }}>
              One pack, in one place, that a new committee member can pick up and understand.
            </p>
            <ul className="contents">
              {contents.map(([p, t, d]) => (
                <li key={t}>
                  <span className="p">{p}</span>
                  <div>
                    <b>{t}</b>
                    <span>{d}</span>
                  </div>
                </li>
              ))}
            </ul>
            <p style={{ marginTop: 20 }}>
              <a href="/sample-pack.pdf" className="btn alt" download>
                Download a sample pack (PDF)
              </a>
            </p>
          </div>
          <div className="browser" style={{ position: "sticky", top: 100 }}>
            <div className="bar">
              <i /> <i /> <i />
              <span className="url">hallready · your pack</span>
            </div>
            <Image src="/shots/pack-tall.png" alt="Preview of the evacuation procedure in a HallReady pack" width={1200} height={1500} sizes="(max-width: 860px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      {/* Scope check */}
      <section className="section tint" id="check">
        <div className="wrap split">
          <div>
            <span className="eyebrow">Start here</span>
            <h2>Find out where you stand in 30 seconds.</h2>
            <p className="lead">
              Answer four questions to see whether your venue is likely to be in scope, and which tier you fall into.
            </p>
            <div className="stack" style={{ marginTop: 28 }}>
              <div className="feature"><Shield size={22} /><span>Based on the Act and the Home Office guidance</span></div>
              <div className="feature"><People size={22} /><span>Counts staff, volunteers and performers, like the law does</span></div>
              <div className="feature"><Calendar size={22} /><span>Uses your busiest regular events, not your average week</span></div>
            </div>
          </div>
          <ScopeCheck />
        </div>
      </section>

      {/* Comparison */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Your options</span>
            <h2>Why not just use a free template?</h2>
            <p className="lead">You can, and some venues will. Here is what you get with each route.</p>
          </div>
          <div className="table-scroll">
            <table className="compare">
              <thead>
                <tr>
                  <th scope="col"></th>
                  <th scope="col">Blank template</th>
                  <th scope="col">Consultant</th>
                  <th scope="col" className="us">HallReady</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Cost", "Free", "£300 to £1,000+", "£49, then £29 a year"],
                  ["Time for a volunteer", "A weekend of writing", "Meetings and site visits", "Under an hour"],
                  ["Written for your building", "You fill every gap", "Yes", "Yes, from your answers"],
                  ["Hirer briefing link and QR poster", "No", "Rarely", "Yes"],
                  ["Briefing log with confirmation codes", "No", "Sometimes", "Yes"],
                  ["Hire agreement clause", "No", "Sometimes", "Yes"],
                  ["Annual review reminder", "No", "Extra cost", "Yes"],
                ].map(([k, a, b, c]) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    <td data-label="Blank template" className={a === "No" ? "no" : ""}>{a}</td>
                    <td data-label="Consultant" className={b === "Rarely" || b === "Extra cost" ? "no" : ""}>{b}</td>
                    <td data-label="HallReady" className="us">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section tint" id="pricing">
        <div className="wrap split">
          <div>
            <span className="eyebrow">Pricing</span>
            <h2>One simple price per venue.</h2>
            <p className="lead">
              Build and preview your whole pack for free. Only pay when you are happy and want to share it with hirers.
            </p>
            <p className="lead">
              Run several venues, or support venues across a county, diocese or sports body? Ask us about group pricing.
            </p>
          </div>
          <div className="price-card">
            <span className="eyebrow" style={{ color: "#ff8a66" }}>One venue · 12 months</span>
            <div className="price">
              £49 <small>first year</small>
            </div>
            <p className="muted" style={{ margin: 0 }}>Then £29 a year to keep it live. Cancel online any time.</p>
            <ul className="ticks">
              <li>Full procedures pack, no watermark</li>
              <li>Hirer and volunteer briefing link</li>
              <li>Printable QR briefing poster</li>
              <li>Briefing log and code checker</li>
              <li>Suggested hire agreement clause</li>
              <li>Annual review reminder for your calendar</li>
              <li>Edit and reprint as often as you like</li>
            </ul>
            <Link href="/build" className="btn accent lg" style={{ width: "100%" }}>
              Start free <Arrow className="arrow" />
            </Link>
            <p className="price-foot">
              Running a London venue? <Link href="/pilot">Try it free for a year in our pilot.</Link>
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" id="faq">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            <span className="eyebrow">Questions</span>
            <h2>Straight answers.</h2>
            <p className="lead">
              Want the detail? Our <Link href="/martyns-law">plain-English guide</Link> walks through the whole law, and there is a short guide for{" "}
              <Link href="/venues">every type of venue</Link>.
            </p>
          </div>
          <div className="faq">
            {faqs.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cta-band">
            <div>
              <h2>Most committees have two or three meetings left before spring 2027.</h2>
              <p className="lead">Start free now and bring a finished draft to the next one. Your answers save as you go.</p>
              <SignUp source="home-cta" title="Not ready yet? Take the free one-page checklist to your next meeting" />
            </div>
            <div className="inline">
              <Link href="/build" className="btn accent lg">
                Start your pack <Arrow className="arrow" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function HeroStage() {
  return (
    <div className="stage" aria-hidden="true">
      <div className="doc">
        <span className="doc-tag">Part B · Procedure 1</span>
        <h4>Evacuation</h4>
        <div className="line" style={{ width: "92%" }} />
        <div className="line" style={{ width: "70%" }} />
        <ol>
          <li>Raise the alarm and call 999 when safe</li>
          <li>Send people away from the danger, by the nearest safe exit</li>
          <li>Help anyone who needs assistance</li>
          <li>Keep moving past the assembly point if it isn&apos;t safe</li>
        </ol>
      </div>
      <div className="phone">
        <div className="screen">
          <div className="notch" />
          <div className="ps">
            <span className="k">Safety briefing</span>
            <span className="h">Ashcombe Village Hall</span>
            <div className="pc">
              <span className="ic icon orange"><Evacuate size={17} /></span>
              <div><b>Danger inside? Evacuate.</b><span>Rear stage exit to the playing field.</span></div>
            </div>
            <div className="pc">
              <span className="ic icon blue"><Invacuate size={17} /></span>
              <div><b>Danger outside? Invacuate.</b><span>Committee room, away from windows.</span></div>
            </div>
            <div className="pc">
              <span className="ic icon violet"><Lock size={17} /></span>
              <div><b>Attacker nearby? Lock down.</b><span>Thumb-turn on the main doors.</span></div>
            </div>
            <div className="pc">
              <span className="ic icon green"><Megaphone size={17} /></span>
              <div><b>Raise the alarm</b><span>Hand bell by the main door. Call 999.</span></div>
            </div>
            <div className="pbtn">I&apos;ve read it · get my code</div>
          </div>
        </div>
      </div>
      <div className="float f1">
        <span className="icon green" style={{ width: 38, height: 38, borderRadius: 11, display: "grid", placeItems: "center" }}><Check size={20} /></span>
        <div>
          <b>Hirer briefed</b>
          <span>Toddler group · code <span className="code-mini">XME8GV</span></span>
        </div>
      </div>
      <div className="float f2">
        <span className="icon orange" style={{ width: 38, height: 38, borderRadius: 11, display: "grid", placeItems: "center" }}><QrIcon size={20} /></span>
        <div>
          <b>QR poster</b>
          <span>Pinned by the door</span>
        </div>
      </div>
    </div>
  );
}

function WeekGraphic() {
  const days: [string, [string, string, string][]][] = [
    ["Mon", [["Toddler group", "Organiser: Priya", "c1"]]],
    ["Tue", [["Parish council", "Clerk: Martin", "c3"]]],
    ["Wed", [["Yoga", "Teacher: Hannah", "c2"], ["Bridge club", "Organiser: Ken", "c5"]]],
    ["Thu", [["Slimming club", "Leader: Sue", "c1"]]],
    ["Fri", [["Quiz night", "Committee", "c4"]]],
    ["Sat", [["Wedding party", "Hirer: the Okafors", "c4"]]],
    ["Sun", [["Church lunch", "Volunteers", "c2"]]],
  ];
  return (
    <div>
      <div className="week" aria-label="An example week of hall bookings, each with a different organiser">
        {days.map(([d, evs]) => (
          <div className="day" key={d}>
            <span className="d">{d}</span>
            {evs.map(([t, o, c]) => (
              <div className={`ev ${c}`} key={t}>
                {t}
                <small>{o}</small>
              </div>
            ))}
          </div>
        ))}
      </div>
      <p className="small" style={{ marginTop: 14, textAlign: "center" }}>
        A typical week: <b style={{ color: "var(--ink)" }}>8 bookings, 8 different people in charge.</b>
      </p>
    </div>
  );
}
