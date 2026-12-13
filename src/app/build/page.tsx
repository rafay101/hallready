import type { Metadata } from "next";
import Builder from "./Builder";

export const metadata: Metadata = { title: "Build your pack · HallReady" };

export default function BuildPage() {
  return (
    <main>
      <Builder />
    </main>
  );
}
