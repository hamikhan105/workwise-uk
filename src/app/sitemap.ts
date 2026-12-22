import type { MetadataRoute } from "next";
import { SAMPLE_GULF_ARTICLES, SAMPLE_GULF_JOBS } from "@/data/gulf-samples";
import { filterActiveUniqueJobs } from "@/lib/validation";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://gulfopportunities.com").replace(
    /\/$/,
    ""
  );
  const now = new Date();

  const staticRoutes = [
    "",
    "/jobs",
    "/post-a-job",
    "/tools",
    "/tools/cv-builder",
    "/tools/uae-gratuity-calculator",
    "/tools/trir-ltifr-calculator",
    "/blog",
    "/resources",
    "/services",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/disclaimer",
    "/cookies",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/jobs" ? ("daily" as const) : ("weekly" as const),
    priority: route === "" ? 1 : route === "/jobs" || route.startsWith("/tools") ? 0.9 : 0.7,
  }));

  const jobRoutes = filterActiveUniqueJobs(SAMPLE_GULF_JOBS).map((job) => ({
    url: `${baseUrl}/jobs/${job.slug}`,
    lastModified: new Date(job.postedAt),
    changeFrequency: "daily" as const,
    priority: 0.8,
  }));

  const blogRoutes = SAMPLE_GULF_ARTICLES.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...jobRoutes, ...blogRoutes];
}
