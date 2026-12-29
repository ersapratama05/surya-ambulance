import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteConfig.url}/`,
      lastModified: "2026-12-28",
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${siteConfig.url}/layanan/`,
      lastModified: "2026-12-28",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/tentang-kami/`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/kontak/`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
