import type { MetadataRoute } from "next";
const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: base, lastModified: new Date(), changeFrequency: "monthly", priority: 1,
    alternates: { languages: { en: `${base}/?lang=en`, fr: `${base}/?lang=fr`, ar: `${base}/?lang=ar` } } }];
}
