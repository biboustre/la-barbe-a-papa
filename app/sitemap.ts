import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.indexable) {
    return [];
  }

  return [
    {
      url: siteConfig.url,
    },
  ];
}
