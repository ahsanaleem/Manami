import type { MetadataRoute } from "next";
import { content } from "@/lib/content";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ...content.nav.links.filter((l) => l.href !== "/").map((l) => ({ url: `${siteUrl}${l.href}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
