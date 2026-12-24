import type { MetadataRoute } from "next";
import { getAllPages } from "@/lib/content";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return getAllPages().map((page) => ({
    url: `${SITE.url}${page.path === "/" ? "/" : page.path}`,
    lastModified: "2026-12-24",
    changeFrequency: page.path === "/" ? "weekly" : "monthly",
    priority: page.path === "/" ? 1 : page.kind === "city" ? 0.8 : 0.7,
  }));
}
