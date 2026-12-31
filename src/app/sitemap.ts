import type { MetadataRoute } from "next";
import { LOCAL_SERVICES, TOWNS, localPath } from "@/content/local";
import { getAllPages, getPageBySlug } from "@/lib/content";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = getAllPages().map((page) => ({
    url: `${SITE.url}${page.path === "/" ? "/" : page.path}`,
    lastModified: "2026-12-27",
    changeFrequency: page.path === "/" ? "weekly" : "monthly",
    priority: page.path === "/" ? 1 : page.kind === "city" ? 0.8 : 0.7,
  }));
  const local = [
    ...LOCAL_SERVICES.filter((service) => !getPageBySlug(service.slug)).map((service) => ({ path: `/${service.slug}/`, priority: 0.7 })),
    ...LOCAL_SERVICES.flatMap((service) => TOWNS.map((town) => ({ path: localPath(service, town), priority: 0.6 }))),
  ];
  return [
    ...pages,
    {
      url: `${SITE.url}/junk-removal-cost-bothell/`,
      lastModified: "2026-12-31",
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    ...local.map(({ path, priority }) => ({
      url: `${SITE.url}${path}`,
      lastModified: "2026-12-27",
      changeFrequency: "monthly" as const,
      priority,
    })),
  ];
}
