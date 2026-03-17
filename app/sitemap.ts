import type { MetadataRoute } from "next";

import { stories } from "@/data/stories";
import { siteConfig } from "@/lib/metadata";

const staticRoutes = [
  "",
  "/about",
  "/programs",
  "/workshops",
  "/stories",
  "/get-involved",
  "/contact"
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = staticRoutes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date()
  }));

  const storyEntries = stories.map((story) => ({
    url: `${siteConfig.url}/stories/${story.slug}`,
    lastModified: new Date(story.date)
  }));

  return [...staticEntries, ...storyEntries];
}
