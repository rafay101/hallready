import type { Metadata } from "next";
import BriefView from "./BriefView";

export const metadata: Metadata = { title: "Venue safety briefing", robots: { index: false } };

export default function BriefPage() {
  return <BriefView />;
}
