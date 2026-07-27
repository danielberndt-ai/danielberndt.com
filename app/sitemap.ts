import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date(siteConfig.contentModified),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/ai-seo-tanacsadas`,
      lastModified: new Date(siteConfig.contentModified),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
