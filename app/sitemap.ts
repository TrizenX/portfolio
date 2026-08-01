import type { MetadataRoute } from "next";
import { siteUrl } from "@/app/site";

// One page; the nav entries are in-page anchors, not separate documents.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
