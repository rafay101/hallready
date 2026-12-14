import type { Metadata } from "next";
import UnsubscribeForm from "./UnsubscribeForm";

export const metadata: Metadata = { title: "Unsubscribe · HallReady", robots: { index: false } };

export default function Unsubscribe() {
  return (
    <main className="wrap narrow legalpage">
      <span className="eyebrow">Email list</span>
      <h1>Unsubscribe</h1>
      <p className="lead">Enter the email you signed up with. We&apos;ll remove it and delete your sign-up record straight away.</p>
      <UnsubscribeForm />
    </main>
  );
}
