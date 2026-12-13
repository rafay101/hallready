import type { Metadata } from "next";
export const metadata: Metadata = { title: "Privacy · HallReady" };
export default function Privacy() {
  return (
    <main className="wrap narrow legalpage">
      <h1>Privacy</h1>
      <p className="small">Draft notice. Add your business name and contact address before launch.</p>
      <p>Your answers are saved only in your own web browser. We do not receive or store them on our servers.</p>
      <p>The hirer briefing link carries your venue&apos;s briefing details inside the link itself. Anyone with the link can read the briefing, so only include information you are happy for hirers to see.</p>
      <p>Hirer confirmation codes are worked out on the hirer&apos;s own device. Names typed on the briefing page are not sent to us.</p>
      <p>Payments are handled by Stripe. We receive your email address and payment confirmation from Stripe to provide the service and keep accounting records.</p>
      <p>To ask about your data, contact us at the address on this page.</p>
    </main>
  );
}
