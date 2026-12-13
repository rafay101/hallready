import type { Metadata } from "next";
import PackView from "./PackView";

export const metadata: Metadata = { title: "Your pack · HallReady", robots: { index: false } };

export default function PackPage() {
  return <PackView />;
}
