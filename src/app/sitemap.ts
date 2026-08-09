import type { MetadataRoute } from "next";
import { projects, journalEntries, seoDefaults } from "@/data/site-content";
import { prints } from "@/data/prints-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = seoDefaults.siteUrl;
  const staticRoutes = ["", "/work", "/prints", "/journal", "/about", "/contact"].map(
    (path) => ({
      url: `${base}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    })
  );

  const workRoutes = projects.map((project) => ({
    url: `${base}/work/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const journalRoutes = journalEntries.map((entry) => ({
    url: `${base}/journal/${entry.slug}`,
    lastModified: entry.date,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const printRoutes = prints.map((print) => ({
    url: `${base}/prints/${print.id}`,
    lastModified: print.createdAt,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...workRoutes, ...printRoutes, ...journalRoutes];
}
