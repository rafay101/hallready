import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import Link from "next/link";
import { GeistSans } from "geist/font/sans";
import { site } from "@/lib/site";
import { GeistMono } from "geist/font/mono";
import { Logo } from "@/components/icons";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // Google Search Console: set NEXT_PUBLIC_GSC_VERIFICATION to the code from the HTML-tag method.
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } } : {}),
  title: "HallReady: Martyn's Law, sorted for community venues",
  description:
    "Build your Martyn's Law standard tier procedures in under an hour, then brief every hirer and volunteer with one link or a QR poster. Made for halls, churches, clubs, pubs and community venues.",
  openGraph: {
    title: "HallReady: Martyn's Law, sorted for community venues",
    description: "Your four procedures, a hirer briefing link and the record that shows you did it. Build free in under an hour.",
    type: "website",
    locale: "en_GB",
    siteName: "HallReady",
  },
  twitter: {
    card: "summary_large_image",
    title: "HallReady: Martyn's Law, sorted for community venues",
    description: "Your four procedures, a hirer briefing link and the record that shows you did it.",
  },
  alternates: { canonical: "/" },
};

export const viewport = { themeColor: "#faf8f5" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <header className="site-head">
          <div className="wrap">
            <Link href="/" className="brand" aria-label="HallReady home">
              <Logo />
              <span className="brand-text">HallReady</span>
            </Link>
            <nav className="nav" aria-label="Main">
              <Link href="/venues" className="link">
                Venues
              </Link>
              <Link href="/martyns-law" className="link">
                The law explained
              </Link>
              <Link href="/#how" className="link">
                How it works
              </Link>
              <Link href="/#pricing" className="link">
                Pricing
              </Link>
              <Link href="/pilot" className="link nav-pilot">
                Free pilot
              </Link>
              <Link href="/build" className="btn sm">
                Start free
              </Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="site-foot">
          <div className="wrap">
            <div className="cols">
              <div>
                <Link href="/" className="brand" style={{ marginBottom: 14 }}>
                  <Logo size={26} /> HallReady
                </Link>
                <p style={{ maxWidth: 380 }}>
                  Martyn&apos;s Law procedures and hirer briefings for halls, churches, clubs, pubs and every community venue.
                </p>
              </div>
              <div>
                <h4>Product</h4>
                <ul>
                  <li><Link href="/build">Build your pack</Link></li>
                  <li><Link href="/build?sample=1">See a sample</Link></li>
                  <li><Link href="/#pricing">Pricing</Link></li>
                  <li><Link href="/sample-pack.pdf">Sample pack (PDF)</Link></li>
                  <li><Link href="/about">About us</Link></li>
                  <li><Link href="/pilot">Free pilot</Link></li>
                </ul>
              </div>
              <div>
                <h4>Learn</h4>
                <ul>
                  <li><Link href="/martyns-law">Martyn&apos;s Law explained</Link></li>
                  <li><Link href="/venues">Guides by venue type</Link></li>
                  <li><Link href="/martyns-law/village-halls">Village halls</Link></li>
                  <li><Link href="/martyns-law/churches">Churches</Link></li>
                  <li><Link href="/martyns-law/sports-clubs">Sports clubs</Link></li>
                  <li><Link href="/martyns-law/pubs">Pubs and bars</Link></li>
                  <li><Link href="/#faq">Questions</Link></li>
                  <li><Link href="/terms">Terms</Link></li>
                  <li><Link href="/privacy">Privacy</Link></li>
                  <li><Link href="/account">Manage or cancel plan</Link></li>
                  <li><Link href="/unsubscribe">Unsubscribe</Link></li>
                </ul>
              </div>
            </div>
            <p className="legal">
              HallReady is an independent tool. It is not affiliated with, or endorsed by, the Home Office or the Security
              Industry Authority. Our templates help you meet the standard tier duties of the Terrorism (Protection of
              Premises) Act 2025 but are not legal advice. Always check the{" "}
              <a href="https://www.gov.uk/government/publications/the-terrorism-protection-of-premises-act-2025/terrorism-protection-of-premises-act-2025-statutory-guidance">
                official statutory guidance
              </a>
              .
            </p>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
