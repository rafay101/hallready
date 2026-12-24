import type { Metadata } from "next";
import Link from "next/link";
import Contact from "@/components/Contact";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy policy · HallReady", description: "What HallReady collects, why, who processes it, how long we keep it and your rights." };

const subprocessors: [string, string, string, string][] = [
  ["Vercel Inc.", "Website hosting, cookie-free visitor statistics and private storage of email sign-ups", "Storage in London (UK); requests may be served from the US and elsewhere", "UK IDTA / EU SCCs"],
  ["Stripe Payments Europe Ltd and Stripe Inc.", "Taking payments, subscriptions, receipts and cancellations", "EU, UK, US", "UK IDTA / EU SCCs, Data Privacy Framework"],
  ["Buttondown (only once switched on)", "Sending the newsletter and handling unsubscribes", "US", "UK IDTA / EU SCCs"],
  ["Google (Workspace)", "Our email inbox, and the list of organisations we contact", "UK, EU, US and elsewhere", "UK IDTA / EU SCCs, Data Privacy Framework"],
  ["Mailmeteor SAS (France)", "Sending emails to organisations we contact", "EU, US and elsewhere", "UK adequacy rules for the EU; Mailmeteor's data processing terms elsewhere"],
  ["GitHub Inc.", "Hosts our source code. No customer data is stored there", "US", "Not applicable"],
];

export default function Privacy() {
  return (
    <main className="wrap narrow legalpage">
      <span className="eyebrow">Legal</span>
      <h1>Privacy policy</h1>
      <p className="small">Last updated {site.updated}.</p>

      <div className="callout">
        <p>
          <b>The short version.</b> Your venue&apos;s answers stay in your own browser and never reach us. We hold your email address if you sign up
          for reminders or write to us, and published contact details for some venues we think Martyn&apos;s Law may affect. Payments are handled by Stripe. We don&apos;t sell data, we don&apos;t use advertising or tracking cookies, and
          we never use your data to train AI models.
        </p>
      </div>

      <h2>Who we are</h2>
      <p>
        HallReady is run by {site.tradingName}
        {site.address ? `, ${site.address}` : ""}. We are the data controller for the personal data described here. Contact us at <Contact />.
      </p>

      <h2>What we collect and why</h2>
      <div className="table-scroll">
        <table className="compare legal-table">
          <thead>
            <tr>
              <th scope="col">Data</th>
              <th scope="col">Why</th>
              <th scope="col">Lawful basis</th>
              <th scope="col">How long</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Your venue answers (names, phone numbers, room details)</th>
              <td data-label="Why">To build your pack. Saved only in your browser&apos;s local storage. We never receive them.</td>
              <td data-label="Basis">Not processed by us</td>
              <td data-label="Kept">Until you delete them (see below)</td>
            </tr>
            <tr>
              <th scope="row">Hirer briefing link</th>
              <td data-label="Why">The briefing text is packed inside the link itself. Anyone with the link can read it, so only include details you are happy for hirers to see.</td>
              <td data-label="Basis">Not stored by us</td>
              <td data-label="Kept">Exists only where you share it</td>
            </tr>
            <tr>
              <th scope="row">Hirer name on the briefing page</th>
              <td data-label="Why">To work out a confirmation code on the hirer&apos;s own device. It is not sent to us.</td>
              <td data-label="Basis">Not processed by us</td>
              <td data-label="Kept">Not kept</td>
            </tr>
            <tr>
              <th scope="row">Email address, venue type, where you signed up, date</th>
              <td data-label="Why">To send Martyn&apos;s Law updates and deadline reminders you asked for.</td>
              <td data-label="Basis">Consent (you tick the box)</td>
              <td data-label="Kept">Until you unsubscribe, then deleted within 30 days</td>
            </tr>
            <tr>
              <th scope="row">Name, email, billing address, payment details</th>
              <td data-label="Why">To take payment, send receipts, manage renewals and refunds. Stripe holds card details; we never see them.</td>
              <td data-label="Basis">Contract, and legal obligation for tax records</td>
              <td data-label="Kept">Up to 6 years after the last payment, for tax records</td>
            </tr>
            <tr>
              <th scope="row">Messages you send us (name, email address, what you write)</th>
              <td data-label="Why">To reply and help you.</td>
              <td data-label="Basis">Legitimate interests, or contract if you are a customer</td>
              <td data-label="Kept">Up to 2 years after our last message</td>
            </tr>
            <tr>
              <th scope="row">Organisation name, address, website, phone and published email (see &ldquo;If we contact your organisation&rdquo; below)</th>
              <td data-label="Why">To tell organisations that Martyn&apos;s Law may affect about HallReady.</td>
              <td data-label="Basis">Legitimate interests</td>
              <td data-label="Kept">Up to 6 months if you don&apos;t reply. If you say no, we keep just enough to make sure we don&apos;t contact you again</td>
            </tr>
            <tr>
              <th scope="row">Page view counts (page, referring site, country, device type)</th>
              <td data-label="Why">To see which pages help people. Counted without cookies and without storing your IP address.</td>
              <td data-label="Basis">Legitimate interests</td>
              <td data-label="Kept">Aggregated; Vercel keeps raw events for a limited period</td>
            </tr>
            <tr>
              <th scope="row">Server logs (IP address, browser, page requested)</th>
              <td data-label="Why">To keep the site running and secure.</td>
              <td data-label="Basis">Legitimate interests</td>
              <td data-label="Kept">Short periods set by Vercel, typically days</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="outreach">If we contact your organisation</h2>
      <p>
        We may email organisations that Martyn&apos;s Law could affect. We get the organisation&apos;s name, type, address, website, phone number and published
        email address from the Charity Commission&apos;s public register and from organisations&apos; own websites. Sometimes an email address identifies a
        person, and then it is personal data.
      </p>
      <p>
        We rely on legitimate interests: our interest in telling relevant organisations about HallReady, balanced against your rights. We use general
        addresses where we can, and send one follow-up at most.
      </p>
      <p>
        <b>You can object at any time.</b> Reply &ldquo;no thanks&rdquo; or email <Contact />, and we will stop. We don&apos;t need a reason.
      </p>

      <h2>Cookies and tracking</h2>
      <p>
        We don&apos;t use advertising or tracking cookies, and we don&apos;t follow you across other sites. To see which pages are useful, we use Vercel
        Web Analytics, which counts page views without cookies and without storing your IP address or building a profile of you. We use your
        browser&apos;s local storage only to save your answers and whether you have unlocked your pack, which is strictly necessary for the service you
        asked for. That is why there is no cookie banner. If we ever add anything that needs consent, we will ask first and give you a clear way to say no.
      </p>

      <h2>AI and your data</h2>
      <p>We do not use your answers, your email or anything else you give us to train artificial intelligence models, and we do not let our suppliers do so.</p>

      <h2>Who we share it with (subprocessors)</h2>
      <p>We use these suppliers to run HallReady. We never sell personal data. We will update this list before adding a new supplier.</p>
      <div className="table-scroll">
        <table className="compare legal-table">
          <thead>
            <tr>
              <th scope="col">Supplier</th>
              <th scope="col">What for</th>
              <th scope="col">Where</th>
              <th scope="col">Safeguard</th>
            </tr>
          </thead>
          <tbody>
            {subprocessors.map(([a, b, c, d]) => (
              <tr key={a}>
                <th scope="row">{a}</th>
                <td data-label="What for">{b}</td>
                <td data-label="Where">{c}</td>
                <td data-label="Safeguard">{d}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Your rights</h2>
      <p>Under UK data protection law you can ask us to:</p>
      <ul>
        <li>give you a copy of the personal data we hold about you,</li>
        <li>correct it, delete it, or restrict how we use it,</li>
        <li>send it to you or someone else in a reusable format,</li>
        <li>stop using it, including objecting to marketing or withdrawing consent to emails at any time.</li>
      </ul>
      <p>
        <b>Do it yourself:</b> download or delete your venue answers on the <Link href="/build">builder page</Link> (bottom of the left-hand panel), and
        leave the email list on the <Link href="/unsubscribe">unsubscribe page</Link> or with the link in any email. For anything else, email <Contact />. We
        reply within one month.
      </p>
      <p>
        If you are unhappy, you can complain to the Information Commissioner&apos;s Office at <a href="https://ico.org.uk/make-a-complaint/">ico.org.uk</a> or
        0303 123 1113. We&apos;d appreciate the chance to fix it first.
      </p>

      <h2>Venues and organisations (data processing)</h2>
      <p>
        Because your venue&apos;s answers and your hirers&apos; details stay on your own devices, we do not process personal data on your organisation&apos;s
        behalf, so no data processing agreement is needed for normal use. If your organisation needs a written data processing agreement anyway, for example
        for group or partner use, email us and we will provide one.
      </p>

      <h2>Security</h2>
      <p>
        The site runs only over HTTPS. Email sign-ups are kept in a private store that only we can access. Payments run on Stripe&apos;s secure pages. If
        something goes wrong that affects your data, we will tell you and, where required, the ICO.
      </p>

      <h2>Children</h2>
      <p>HallReady is for people running venues and is not aimed at children under 16.</p>

      <h2>Changes</h2>
      <p>If we change this policy in a way that matters, we will update the date at the top and tell people on our email list.</p>
    </main>
  );
}
