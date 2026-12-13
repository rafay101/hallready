import Link from "next/link";
import ScopeCheck from "@/components/ScopeCheck";

const faqs: [string, string][] = [
  [
    "When does Martyn's Law start?",
    "The Terrorism (Protection of Premises) Act 2025 became law on 3 April 2025 with at least a 24-month lead-in. The regulator, the Security Industry Authority (SIA), is preparing for the duties to start in spring 2027. The exact date will be set by regulations.",
  ],
  [
    "What does a standard tier venue actually have to do?",
    "Two things. Notify the SIA that you are responsible for the venue, and have four public protection procedures in place (evacuation, invacuation, lockdown and communication) that the people who run your events know about. No physical security works or equipment are required.",
  ],
  [
    "We're run by volunteers and hired out to lots of groups. Who is responsible?",
    "The person or body in control of the premises, usually the management committee, trustees or parochial church council. Hirers run most events, so they need to know your procedures. HallReady gives every hirer a one-page briefing by link or QR code and keeps a log of who has been briefed.",
  ],
  [
    "What happens if we get it wrong?",
    "The SIA says it will take an advisory, supportive approach first. Civil penalties for standard tier premises go up to £10,000. Having clear procedures and a record of briefings is the simplest way to show you have done what is reasonably practicable.",
  ],
  [
    "Is there a free option?",
    "Yes. The government publishes a free planning tool, and you can build and preview your full pack here for free. You pay only to remove the draft watermark and unlock the hirer briefing link and QR poster.",
  ],
  [
    "Is this legal advice?",
    "No. HallReady is an independent template tool built from the Act and the Home Office statutory guidance. It is not affiliated with the Home Office or the SIA. Check your procedures against the latest official guidance.",
  ],
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="wrap">
          <div>
            <span className="tag">Martyn&apos;s Law starts spring 2027</span>
            <h1>Martyn&apos;s Law, sorted for halls and churches that are hired out.</h1>
            <p className="lead">
              Build your four standard tier procedures in under an hour. Then brief every hirer and volunteer with one link
              or a QR poster, and keep the record that shows you did.
            </p>
            <div className="hero-actions">
              <Link href="/build" className="btn accent">
                Start your pack free
              </Link>
              <Link href="/build?sample=1" className="btn alt">
                See a sample pack
              </Link>
            </div>
          </div>
          <ScopeCheck />
        </div>
      </section>

      <section className="band" id="how">
        <div className="wrap">
          <h2>Built for venues where the people running the event change every week</h2>
          <p className="narrow">
            Free generators stop at a document. But in a village hall or church, most events are run by hirers: the toddler
            group, the quiz night, the wedding party. HallReady covers that part too.
          </p>
          <div className="grid3" style={{ marginTop: 28 }}>
            <div className="card">
              <h3>1. Answer plain questions</h3>
              <p>Exits, assembly points, safer rooms, how doors lock, who to call. Ten minutes per section, saved as you go.</p>
            </div>
            <div className="card">
              <h3>2. Get a complete pack</h3>
              <p>
                Your four procedures, capacity evidence, roles, hire agreement clause, SIA notification record, briefing log
                and annual review checklist. Print or save as PDF.
              </p>
            </div>
            <div className="card">
              <h3>3. Brief every hirer</h3>
              <p>
                Send hirers a link with their booking, or pin up the QR poster. They read a one-page briefing and get a
                confirmation code for your log.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band wash">
        <div className="wrap grid2">
          <div>
            <h2>What the law asks of a standard tier venue</h2>
            <ol className="steps">
              <li>
                <div>
                  <strong>Work out your numbers.</strong> 200 to 799 people at once at your busiest regular events,
                  including staff and volunteers. Keep a note of how you worked it out.
                </div>
              </li>
              <li>
                <div>
                  <strong>Notify the SIA.</strong> Tell the regulator you are responsible for the venue once its online
                  service opens.
                </div>
              </li>
              <li>
                <div>
                  <strong>Have four procedures.</strong> Evacuation, invacuation, lockdown and communication, suited to your
                  building and your volunteers.
                </div>
              </li>
              <li>
                <div>
                  <strong>Make sure people know them.</strong> Staff, volunteers and hirers. No formal training is required,
                  but the people running events must know what to do.
                </div>
              </li>
            </ol>
          </div>
          <div className="card">
            <h3>Who it&apos;s for</h3>
            <ul className="ticks">
              <li>Village and community halls</li>
              <li>Churches, chapels, mosques, gurdwaras and temples (standard tier at any size over 200)</li>
              <li>Church halls and parish rooms</li>
              <li>Sports and social clubs with a clubhouse</li>
              <li>Small theatres and arts venues</li>
            </ul>
            <p className="small">
              Venues expecting 800 or more people are in the enhanced tier and need specialist advice. Places of worship and
              schools stay standard tier.
            </p>
          </div>
        </div>
      </section>

      <section className="band" id="pricing">
        <div className="wrap grid2">
          <div>
            <h2>One simple price per venue</h2>
            <p>
              Build and preview everything free. Unlock when you are happy with it. A professional consultant would charge
              hundreds of pounds for the same work.
            </p>
            <p className="small">Run several venues, or support halls across a county or diocese? Ask us about group pricing.</p>
          </div>
          <div className="card">
            <div className="price">
              £49 <small>per venue, per year</small>
            </div>
            <ul className="ticks">
              <li>Full procedures pack, no watermark</li>
              <li>Hirer and volunteer briefing link</li>
              <li>Printable QR briefing poster</li>
              <li>Briefing log and annual review checklist</li>
              <li>Suggested hire agreement clause</li>
              <li>Update and reprint as often as you like for 12 months</li>
            </ul>
            <Link href="/build" className="btn accent">
              Start free
            </Link>
          </div>
        </div>
      </section>

      <section className="band wash">
        <div className="wrap narrow">
          <h2>Questions</h2>
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p style={{ marginTop: 10 }}>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
