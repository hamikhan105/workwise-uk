import type { MetadataRoute } from "next";
import { HSE_CERTIFICATIONS } from "@/data/certifications";
import { SAMPLE_GULF_ARTICLES } from "@/data/gulf-samples";
import { getActiveJobs } from "@/lib/jobs-repository";
import { shouldShowDevSamples } from "@/lib/validation";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://gulf-opportunities.vercel.app"
  ).replace(/\/$/, "");
  const now = new Date();

  const staticRoutes = [
    "",
    "/jobs",
    "/certifications",
    "/learning",
    "/salary-guide",
    "/post-a-job",
    "/tools",
    "/tools/risk-assessment-calculator",
    "/tools/trir-ltifr-calculator",
    "/tools/safety-observation-tracker",
    "/tools/safety-checklists",
    "/tools/hse-templates",
    "/tools/cv-builder",
    "/tools/uae-gratuity-calculator",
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
    changeFrequency:
      route === "" || route === "/jobs" ? ("daily" as const) : ("weekly" as const),
    priority:
      route === ""
        ? 1
        : route === "/jobs" ||
            route === "/certifications" ||
            route === "/learning" ||
            route === "/salary-guide" ||
            route.startsWith("/tools")
          ? 0.9
          : 0.7,
  }));

  const certRoutes = HSE_CERTIFICATIONS.map((cert) => ({
    url: `${baseUrl}/certifications/${cert.slug}`,
    lastModified: new Date(cert.lastReviewed),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  // Only emit live, non-sample, approved, non-expired jobs in sitemap.xml
  const { jobs } = await getActiveJobs();
  const jobRoutes = jobs
    .filter((job) => !job.isSample && Date.parse(job.expiresAt) > Date.now())
    .map((job) => ({
      url: `${baseUrl}/jobs/${job.slug}`,
      lastModified: new Date(job.postedAt),
      changeFrequency: "daily" as const,
      priority: 0.8,
    }));

  const blogRoutes = shouldShowDevSamples()
    ? SAMPLE_GULF_ARTICLES.map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.updatedAt),
        changeFrequency: "monthly" as const,
        priority: 0.75,
      }))
    : [];

  return [...staticRoutes, ...certRoutes, ...jobRoutes, ...blogRoutes];
}
