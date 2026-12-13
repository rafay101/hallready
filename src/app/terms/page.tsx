import type { Metadata } from "next";
export const metadata: Metadata = { title: "Terms · HallReady" };
export default function Terms() {
  return (
    <main className="wrap narrow legalpage">
      <h1>Terms of use</h1>
      <p className="small">Draft terms. Replace with reviewed terms before taking payments.</p>
      <h2>What you are buying</h2>
      <p>A 12-month licence to use HallReady templates, the briefing link and the QR poster for one venue. You can edit and reprint your pack as often as you like during that time.</p>
      <h2>Not legal advice</h2>
      <p>HallReady provides templates and prompts based on the Terrorism (Protection of Premises) Act 2025 and the Home Office statutory guidance. It is not legal advice. You, as the responsible person, decide what procedures are appropriate and reasonably practicable for your venue and must check them against the latest official guidance.</p>
      <h2>Independence</h2>
      <p>HallReady is not affiliated with, or endorsed by, the Home Office, the Security Industry Authority or the police.</p>
      <h2>Refunds</h2>
      <p>If HallReady isn&apos;t right for your venue, ask for a refund within 14 days of purchase.</p>
      <h2>Liability</h2>
      <p>To the extent the law allows, our liability is limited to the amount you paid in the last 12 months.</p>
    </main>
  );
}
