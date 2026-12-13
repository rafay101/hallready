import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "HallReady: Martyn's Law procedures for village halls and churches",
  description:
    "Build your Martyn's Law standard tier procedures in under an hour, then brief every hirer and volunteer with a link or QR code. Made for volunteer-run halls, churches and community venues.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB">
      <body>
        <header className="site-head">
          <div className="wrap">
            <Link href="/" className="brand" aria-label="HallReady home">
              <span className="brand-mark" aria-hidden="true">H</span>HallReady
            </Link>
            <nav className="nav" aria-label="Main">
              <Link href="/#how">How it works</Link>
              <Link href="/#pricing">Pricing</Link>
              <Link href="/build" className="btn accent" style={{ minHeight: 44 }}>
                Start your pack
              </Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="site-foot">
          <div className="wrap">
            <p>
              HallReady is an independent tool. It is not affiliated with, or endorsed by, the Home Office or the Security
              Industry Authority. Our templates help you meet the standard tier duties of the Terrorism (Protection of
              Premises) Act 2025 but are not legal advice. Always check the{" "}
              <a href="https://www.gov.uk/government/publications/the-terrorism-protection-of-premises-act-2025/terrorism-protection-of-premises-act-2025-statutory-guidance">
                official statutory guidance
              </a>
              .
            </p>
            <p>
              <Link href="/terms">Terms</Link> · <Link href="/privacy">Privacy</Link>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
