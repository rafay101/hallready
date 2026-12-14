import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Contact from "@/components/Contact";
import { founders } from "@/lib/about";
import { site } from "@/lib/site";
import { Arrow } from "@/components/icons";

export const metadata: Metadata = {
  title: "About us · HallReady",
  description: "Who builds HallReady, why we made it, and how we keep it accurate and honest.",
};

export default function About() {
  return (
    <main>
      <section className="guide-hero">
        <div className="wrap">
          <span className="eyebrow">About us</span>
          <h1 style={{ maxWidth: 900 }}>A small UK team making Martyn&apos;s Law doable for volunteers.</h1>
          <p className="lead" style={{ maxWidth: 720 }}>
            Most venues covered by the new law aren&apos;t arenas with security teams. They&apos;re halls, churches, clubs and pubs run by a handful of
            people in their spare time. HallReady exists so those people can get it done in an evening.
          </p>
        </div>
      </section>
      <div className="wrap">
        <div className="prose" style={{ maxWidth: 760, padding: "48px 0 88px" }}>
          <h2>Why we built it</h2>
          <p>
            The Terrorism (Protection of Premises) Act 2025 is named after Martyn Hett, who was killed in the Manchester Arena attack in 2017, and follows
            years of campaigning by his mum, Figen Murray. Its standard tier asks for something sensible: simple plans for an attack that the people running
            each event actually know.
          </p>
          <p>
            When we read the guidance, the hard part for community venues was obvious. The person in charge changes every night. A template on a shelf
            doesn&apos;t reach the toddler group leader, the wedding party or the visiting band. So we built a tool that writes the procedures from plain
            questions and then gets a two-minute briefing to every hirer, with a record that they read it.
          </p>

          {founders.length > 0 && (
            <>
              <h2>Who we are</h2>
              <div className="founders">
                {founders.map((f) => (
                  <div className="founder" key={f.name}>
                    {f.photo && <Image src={f.photo} alt={f.name} width={96} height={96} />}
                    <div>
                      <b>{f.name}</b>
                      <span className="small">{f.role}</span>
                      <p>{f.bio}</p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          <h2>How we keep it honest</h2>
          <ul>
            <li>Everything is based on the Act and the Home Office statutory guidance, and we link to our sources.</li>
            <li>We never say a venue is &ldquo;compliant&rdquo; or &ldquo;approved&rdquo;. You stay the responsible person; we help you do the work.</li>
            <li>We are independent. We are not part of, or endorsed by, the Home Office, the Security Industry Authority or the police.</li>
            <li>Your answers stay in your own browser. We don&apos;t sell data or use it to train AI.</li>
            <li>Building and previewing your pack is free, so you can see exactly what you get before paying.</li>
          </ul>

          <h2>Get in touch</h2>
          <p>
            Questions, corrections or ideas from people who run venues are the most useful thing we get. Email <Contact />
            {site.address ? `, or write to ${site.address}` : ""}.
          </p>
          <p>
            <Link href="/build" className="btn accent">
              Start your pack free <Arrow size={16} className="arrow" />
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
