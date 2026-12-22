import type { Metadata } from "next";
import Link from "next/link";
import PilotForm from "./PilotForm";

export const metadata: Metadata = {
  title: "Free pilot for London venues | HallReady",
  description: "We're looking for ten community venues to try HallReady free for a year and tell us what to improve.",
  alternates: { canonical: "/pilot" },
  robots: { index: false, follow: false },
};

export default function Pilot() {
  return (
    <main>
      <section className="section">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            <span className="eyebrow">Free pilot · 10 venues</span>
            <h1 className="h1-sm">Try HallReady free for a year.</h1>
            <p className="lead">
              We&apos;re looking for ten community venues to use HallReady before Martyn&apos;s Law duties start, and tell us honestly what works and what doesn&apos;t.
            </p>
            <ul className="ticks">
              <li>The full pack, free for 12 months (normally £49)</li>
              <li>Hirer briefing link, QR poster and briefing log</li>
              <li>One 15-minute call with us after you&apos;ve tried it</li>
              <li>No card details, no catch, nothing renews</li>
            </ul>
            <p className="small">
              Not sure the law applies to you? <Link href="/martyns-law">Read the plain-English guide</Link> or run the scope check on the{" "}
              <Link href="/#check">home page</Link>.
            </p>
          </div>
          <PilotForm />
        </div>
      </section>
    </main>
  );
}
