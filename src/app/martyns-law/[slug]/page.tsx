import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guideBySlug, guides } from "@/lib/guides";
import SignUp from "@/components/SignUp";
import {
  Arrow,
  Evacuate,
  Invacuate,
  Lock,
  Megaphone,
} from "@/components/icons";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/martyns-law/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const g = guideBySlug(slug);
  if (!g) return {};
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: `/martyns-law/${g.slug}` },
    openGraph: { title: g.h1, description: g.description },
  };
}

const procs = [
  {
    icon: Evacuate,
    t: "Evacuate",
    d: "Get everyone out by the safest route when the danger is inside.",
  },
  {
    icon: Invacuate,
    t: "Invacuate",
    d: "Bring people in to a safer area when the danger is outside.",
  },
  {
    icon: Lock,
    t: "Lockdown",
    d: "Stop an attacker getting in: lock doors, hide, stay quiet.",
  },
  {
    icon: Megaphone,
    t: "Communicate",
    d: "Raise the alarm fast and tell people what to do.",
  },
];

export default async function GuidePage({
  params,
}: PageProps<"/martyns-law/[slug]">) {
  const { slug } = await params;
  const g = guideBySlug(slug);
  if (!g) notFound();
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: g.watch.map((w) => ({
      "@type": "Question",
      name: w.q,
      acceptedAnswer: { "@type": "Answer", text: w.a },
    })),
  };
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
      />
      <section className="guide-hero">
        <div className="wrap">
          <span className="eyebrow">
            Martyn&apos;s Law guide · updated December 2026
          </span>
          <h1 style={{ maxWidth: 900 }}>{g.h1}</h1>
          <p className="lead" style={{ maxWidth: 720 }}>
            {g.lead}
          </p>
          <div className="hero-actions" style={{ marginTop: 24 }}>
            <Link href={`/build?sample=${g.sample}`} className="btn accent lg">
              See a sample for {g.short} <Arrow className="arrow" />
            </Link>
            <Link href="/#check" className="btn alt lg">
              Check if you&apos;re covered
            </Link>
          </div>
        </div>
      </section>

      <div className="wrap">
        <div
          className="prose"
          style={{ maxWidth: 760, padding: "48px 0 80px" }}
        >
          <h2>Is it covered?</h2>
          <ul>
            {g.inScope.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>

          <h2>What you have to do</h2>
          <p>
            If you are in the standard tier, the law asks for two things: tell
            the Security Industry Authority (SIA) that you are responsible for
            the venue, and have four public protection procedures, &ldquo;so far
            as reasonably practicable&rdquo;, that the people running your
            events know about.
          </p>
          <div className="grid2 procs-mini">
            {procs.map(({ icon: I, t, d }) => (
              <div className="card" key={t}>
                <div className="icon">
                  <I />
                </div>
                <h4>{t}</h4>
                <p className="small" style={{ marginBottom: 0 }}>
                  {d}
                </p>
              </div>
            ))}
          </div>

          <h2>Questions {g.short} ask</h2>
          {g.watch.map((w) => (
            <div key={w.q}>
              <h3>{w.q}</h3>
              <p>{w.a}</p>
            </div>
          ))}

          <h2>Hirers, volunteers and the person in charge</h2>
          <p>{g.hirers}</p>

          <h2>Your checklist before spring 2027</h2>
          <ul className="ticks">
            {g.checklist.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>

          <div className="callout">
            <p style={{ marginBottom: 12 }}>
              <b>Do it in an evening.</b> HallReady asks plain questions and
              writes your procedures, a hire agreement clause, briefing cards, a
              floor-plan sheet and the logs. Building and previewing is free.
            </p>
            <Link href={`/build?sample=${g.sample}`} className="btn accent">
              Start with the {g.short} sample{" "}
              <Arrow size={16} className="arrow" />
            </Link>
          </div>

          <SignUp source={`guide-${g.slug}`} venueType={g.sample} />

          <h2>More guides</h2>
          <ul>
            <li>
              <Link href="/martyns-law">
                Martyn&apos;s Law explained in full
              </Link>
            </li>
            {guides
              .filter((x) => x.slug !== g.slug)
              .map((x) => (
                <li key={x.slug}>
                  <Link href={`/martyns-law/${x.slug}`}>{x.h1}</Link>
                </li>
              ))}
          </ul>
          <p className="small">
            This page is a summary, not legal advice, and is not produced or
            endorsed by the Home Office or the SIA. Sources: the{" "}
            <a href="https://www.legislation.gov.uk/ukpga/2025/10/contents">
              Act
            </a>
            , the{" "}
            <a href="https://www.gov.uk/government/publications/terrorism-protection-of-premises-act-2025-factsheets/terrorism-protection-of-premises-act-2025-scope-premises">
              Home Office scope factsheet
            </a>{" "}
            and the{" "}
            <a href="https://www.gov.uk/government/publications/the-terrorism-protection-of-premises-act-2025/terrorism-protection-of-premises-act-2025-statutory-guidance">
              statutory guidance
            </a>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
