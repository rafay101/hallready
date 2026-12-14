import type { Metadata } from "next";
import Link from "next/link";
import { guides } from "@/lib/guides";
import { Arrow } from "@/components/icons";

export const metadata: Metadata = {
  title: "Martyn's Law by venue type: halls, churches, clubs, pubs and more · HallReady",
  description: "Short, plain-English Martyn's Law guides for village halls, churches, mosques and temples, sports clubs, pubs, music venues, theatres, wedding venues, schools and more.",
  alternates: { canonical: "/venues" },
};

export default function Venues() {
  return (
    <main>
      <section className="guide-hero">
        <div className="wrap">
          <span className="eyebrow">Guides by venue</span>
          <h1 style={{ maxWidth: 900 }}>Martyn&apos;s Law for your kind of venue.</h1>
          <p className="lead" style={{ maxWidth: 720 }}>
            The law is the same everywhere, but who is in charge, when you get busy and who needs briefing are not. Pick yours.
          </p>
        </div>
      </section>
      <div className="wrap" style={{ padding: "48px 24px 96px" }}>
        <div className="venuegrid">
          {guides.map((g) => (
            <Link key={g.slug} href={`/martyns-law/${g.slug}`} className="venuecard">
              <b>{g.name}</b>
              <span>{g.card}</span>
              <Arrow size={16} className="arrow" />
            </Link>
          ))}
        </div>
        <p className="small" style={{ marginTop: 32 }}>
          Not listed? The same rules apply to any building the public uses for a listed purpose where 200 or more people can be expected at once.{" "}
          <Link href="/martyns-law">Read the full guide</Link> or <Link href="/#check">check your venue in 30 seconds</Link>.
        </p>
      </div>
    </main>
  );
}
