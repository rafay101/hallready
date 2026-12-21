import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { guides } from "@/lib/guides";

const base = site.url;
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/martyns-law`, changeFrequency: "weekly", priority: 0.9 },
    ...guides.map((g) => ({ url: `${base}/martyns-law/${g.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${base}/venues`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/about`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/pilot`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/build`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/terms`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
