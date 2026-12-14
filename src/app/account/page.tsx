import type { Metadata } from "next";
import ManagePlan from "./ManagePlan";

export const metadata: Metadata = { title: "Manage or cancel your plan · HallReady", description: "Cancel HallReady online, update your card or download invoices." };

export default function Account() {
  return (
    <main className="wrap narrow legalpage">
      <span className="eyebrow">Your plan</span>
      <h1>Manage or cancel your plan</h1>
      <p className="lead">Cancel online in two clicks, update your card or download invoices. No phone calls or emails needed.</p>
      <ManagePlan portalLogin={process.env.NEXT_PUBLIC_STRIPE_PORTAL_URL || ""} />
      <h2>What happens when you cancel</h2>
      <ul>
        <li>Your plan won&apos;t renew. You keep full access until the end of the year you paid for.</li>
        <li>Your pack, Word copy and printed posters stay yours to use.</li>
        <li>Changed your mind within 14 days of paying or renewing? You can have a full refund. See the <a href="/terms">terms</a>.</li>
      </ul>
    </main>
  );
}
