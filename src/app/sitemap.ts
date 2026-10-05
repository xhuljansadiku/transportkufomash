import type { MetadataRoute } from "next";
import { routing, type AppPathname } from "@/i18n/routing";
import { absoluteUrl } from "@/lib/seo";

const pages: { href: AppPathname; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
  { href: "/", priority: 1, changeFrequency: "weekly" },
  { href: "/services", priority: 0.9, changeFrequency: "monthly" },
  { href: "/prices", priority: 0.9, changeFrequency: "monthly" },
  { href: "/coffins", priority: 0.8, changeFrequency: "monthly" },
  { href: "/contact", priority: 0.8, changeFrequency: "yearly" },
  { href: "/faq", priority: 0.7, changeFrequency: "monthly" },
  { href: "/about", priority: 0.6, changeFrequency: "yearly" },
  { href: "/privacy", priority: 0.2, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(({ href, priority, changeFrequency }) =>
    routing.locales.map((locale) => ({
      url: absoluteUrl(locale, href),
      changeFrequency,
      priority,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((l) => [l, absoluteUrl(l, href)])),
      },
    })),
  );
}
