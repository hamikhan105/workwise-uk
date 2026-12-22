import { describe, expect, it } from "vitest";
import { JOB_CATEGORIES } from "@/config/site";
import { SAMPLE_GULF_JOBS } from "@/data/gulf-samples";
import {
  filterActiveUniqueJobs,
  validateJobSubmission,
  validateNewsletterInput,
} from "./validation";

describe("Gulf Opportunities Validation & 12-Sector Job Filters", () => {
  it("defines all 12 main Gulf job categories with Health & Safety first", () => {
    expect(JOB_CATEGORIES.length).toBe(12);
    expect(JOB_CATEGORIES[0].slug).toBe("health-safety");
    // Ensure certifications/licenses are NOT main job categories
    const slugs = JOB_CATEGORIES.map((c) => c.slug);
    expect(slugs).not.toContain("nebosh");
    expect(slugs).not.toContain("dha");
  });

  it("filters out expired jobs and duplicates while covering all 12 sectors", () => {
    const duplicated = [...SAMPLE_GULF_JOBS, SAMPLE_GULF_JOBS[0]];
    const active = filterActiveUniqueJobs(duplicated, Date.parse("2026-12-22T00:00:00Z"));
    expect(active.some((j) => j.status === "expired")).toBe(false);
    expect(active.length).toBe(13);
    const coveredCategories = new Set(active.map((j) => j.category));
    expect(coveredCategories.size).toBe(12);
  });

  it("rejects job submissions without no-applicant-fee confirmation", () => {
    const res = validateJobSubmission({
      title: "Senior HSE Officer",
      company: "Gulf Contractor LLC",
      country: "UAE",
      city: "Dubai",
      category: "health-safety",
      experienceLevel: "5-10 years",
      qualification: "Bachelor's Degree",
      jobType: "Full-time",
      certificates: ["NEBOSH IGC"],
      salaryCurrency: "AED",
      applyUrl: "https://example.com/apply",
      expiresAt: "2027-03-01",
      description: "Full site safety role requiring NEBOSH IGC and 5 years UAE construction HSE.",
      employerEmail: "hr@example.com",
      noApplicantFeeConfirmed: false,
    });
    expect(res.ok).toBe(false);
  });

  it("validates newsletter double opt-in and honeypot", () => {
    expect(
      validateNewsletterInput({
        email: "hse.pro@example.com",
        consent: true,
        website: "",
      }).ok
    ).toBe(true);

    expect(
      validateNewsletterInput({
        email: "bot@example.com",
        consent: true,
        website: "https://spam.invalid",
      }).ok
    ).toBe(false);
  });
});
