import type { MetadataRoute } from "next";
import { siteMetadata } from "@/content/site-content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteMetadata.siteUrl, changeFrequency: "weekly", priority: 1 }];
}
