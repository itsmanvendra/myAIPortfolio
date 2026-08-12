import type { MetadataRoute } from "next";

import { getSiteUrl } from "@/lib/site-url";

const publicRoutes = [
  { path: "/", priority: 1 },
  { path: "/work/ai-package-builder", priority: 0.8 },
  { path: "/work/vue-platform-migration", priority: 0.8 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  return publicRoutes.map(({ path, priority }) => ({
    url: new URL(path, siteUrl).toString(),
    changeFrequency: "monthly",
    priority,
  }));
}
