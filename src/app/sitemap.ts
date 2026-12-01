import type { MetadataRoute } from "next";
import { demoBooks } from "@/lib/demo";
import { safeQuery } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://perpus.kodelokal.store";
  const rows = await safeQuery<{ slug: string }>(`select slug from books order by title asc`);
  const slugs = rows?.map((r) => r.slug) ?? demoBooks.map((b) => b.slug);
  const now = new Date();
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/katalog`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/tentang`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    ...slugs.map((slug) => ({
      url: `${base}/katalog/${slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}