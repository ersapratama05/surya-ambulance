import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/layanan", "/tentang-kami", "/kontak", "/booking"];

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: "2026-12-25",
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
