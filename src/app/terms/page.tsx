import type { Metadata } from "next";
import Link from "next/link";
import Contact from "@/components/Contact";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of use · HallReady", description: "The terms for using HallReady, including price, renewal, cancellation, refunds and liability." };

export default function Terms() {
  return (
    <main className="wrap narrow legalpage">
      <span className="eyebrow">Legal</span>
      <h1>Terms of use</h1>
      <p className="small">Last updated {site.updated}. Please read these before you pay. You accept them by ticking the box at checkout.</p>

      <div className="callout">
        <p>
          <b>The short version.</b> Building and previewing is free. Unlocking a venue costs £49 for the first 12 months (£29 for the yearly plan plus a one-off £20 set-up fee). It then
          renews automatically at £29 a year until you cancel, which you can do online in two clicks. HallReady helps you write your procedures, but it isn&apos;t
          legal advice and the decisions stay yours.
        </p>
      </div>

      <h2>1. Who we are</h2>
      <p>
        HallReady is provided by {site.tradingName}
        {site.address ? `, ${site.address}` : ""} (&ldquo;we&rdquo;). Contact: <Contact />.
      </p>

      <h2>2. What you get</h2>
      <p>
        A licence for one venue, for 12 months, to use the HallReady pack without the draft watermark, the editable Word copy, the hirer briefing link, the
        QR poster, the confirmation code checker and the review reminder. You can edit and reprint your pack as often as you like. The text you produce is
        yours to use for your venue, including after your licence ends.
      </p>

      <h2>3. Price, renewal and cancellation</h2>
      <ul>
        <li>The price is shown before you pay, including any VAT. The first year is £49, made up of the £29 yearly plan and a one-off £20 set-up fee. Each renewal after that is £29.</li>
        <li>
          <b>Automatic renewal:</b> if you buy a yearly plan, it renews on the same date each year at the price shown at checkout, and we charge the card you
          used. We will email you at least 7 days before each renewal with the date and amount.
        </li>
        <li>
          <b>Cancel online, any time:</b> go to <Link href="/account">Manage or cancel your plan</Link> and enter the email you paid with, or use the link in
          your receipt. Cancelling stops the next renewal; you keep access until the end of the year you paid for.
        </li>
        <li>A one-off purchase does not renew.</li>
      </ul>

      <h2>4. Refunds</h2>
      <p>
        If HallReady isn&apos;t right for your venue, ask for a full refund within 14 days of paying, or within 14 days of a renewal. If you buy as a
        consumer, this is in addition to your legal rights.
      </p>

      <h2>5. Not legal advice</h2>
      <p>
        HallReady provides templates and prompts based on the Terrorism (Protection of Premises) Act 2025 and the Home Office statutory guidance. It is not
        legal advice. You, as the responsible person, decide which procedures are appropriate and reasonably practicable for your venue, and you must check
        them against the latest official guidance. Using HallReady does not mean your venue is &ldquo;compliant&rdquo;, &ldquo;approved&rdquo; or
        &ldquo;certified&rdquo;.
      </p>

      <h2>6. Independence and certifications</h2>
      <p>
        HallReady is not affiliated with, or endorsed by, the Home Office, the Security Industry Authority or the police. We do not hold, and do not claim,
        security certifications such as SOC 2 or ISO 27001.
      </p>

      <h2>7. Availability</h2>
      <p>
        We work to keep HallReady available, but we do not promise it will always be online or free of errors, and we do not offer a service level agreement.
        Because your answers are saved in your browser and your pack can be printed or saved as a PDF or Word file, we recommend keeping a printed or
        downloaded copy.
      </p>

      <h2>8. Fair use</h2>
      <p>
        One licence covers one venue. Please don&apos;t resell the templates, copy the site, or use it to break the law. You are responsible for what you
        type into your pack and briefing link, and for only sharing other people&apos;s details where you are allowed to.
      </p>

      <h2>9. Our liability</h2>
      <ul>
        <li>
          To the extent the law allows, our total liability to you for anything arising from HallReady is limited to the amount you paid us in the 12 months
          before the claim.
        </li>
        <li>We are not liable for indirect or consequential losses, or for decisions you make about your venue&apos;s procedures.</li>
        <li>
          Nothing in these terms limits liability for death or personal injury caused by negligence, fraud, or anything else that cannot be limited by law,
          or your statutory rights as a consumer.
        </li>
      </ul>

      <h2>10. Your data</h2>
      <p>
        See our <Link href="/privacy">privacy policy</Link>. In short, your venue answers stay in your browser, and we never use your data to train AI.
      </p>

      <h2>11. Changes and law</h2>
      <p>
        We may update these terms; changes that affect a paid plan apply from your next renewal, and we will email you first. These terms are governed by the
        law of England and Wales, and the courts of England and Wales can hear any dispute, unless you are a consumer living in Scotland or Northern Ireland,
        where you can also use your local courts.
      </p>

      <h2>12. Credits</h2>
      <p className="small">
        Fonts: Geist and Geist Mono by Vercel, under the SIL Open Font License 1.1. Icons, illustrations and screenshots are our own. Software libraries are
        used under their open-source licences (mainly MIT and Apache 2.0).
      </p>
    </main>
  );
}
