import type { GulfJob } from "@/data/gulf-samples";
import { GCC_COUNTRIES, type GccCountry } from "@/config/site";

export interface ValidationResult<T> {
  ok: boolean;
  data?: T;
  error?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SAFE_HTTP_URL = /^https:\/\/[^\s/$.?#].[^\s]*$/i;

export function normalizeText(value: string, maxLength = 160): string {
  return value.trim().replace(/\s+/g, " ").slice(0, maxLength);
}

export function isValidHttpsUrl(url: string): boolean {
  return SAFE_HTTP_URL.test(url.trim());
}

export interface NewsletterInput {
  email: string;
  consent: boolean;
  website?: string; // Honeypot field for bot protection
}

export function validateNewsletterInput(
  input: Partial<NewsletterInput>
): ValidationResult<{ email: string; consent: true }> {
  if (typeof input.website === "string" && input.website.trim().length > 0) {
    return { ok: false, error: "Invalid submission." };
  }

  const rawEmail = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  if (!rawEmail) {
    return { ok: false, error: "Please enter your email address." };
  }
  if (rawEmail.length > 254 || !EMAIL_PATTERN.test(rawEmail)) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (input.consent !== true) {
    return {
      ok: false,
      error:
        "Please confirm you agree to receive Gulf Opportunities email updates (double opt-in required).",
    };
  }

  return {
    ok: true,
    data: {
      email: rawEmail,
      consent: true,
    },
  };
}

export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
  type?: "contact" | "write_for_us" | "service_inquiry" | "data_deletion";
  website?: string;
}

export function validateContactInput(
  input: Partial<ContactInput>
): ValidationResult<{
  name: string;
  email: string;
  subject: string;
  message: string;
  type: "contact" | "write_for_us" | "service_inquiry" | "data_deletion";
}> {
  if (typeof input.website === "string" && input.website.trim().length > 0) {
    return { ok: false, error: "Invalid submission." };
  }

  const name = normalizeText(input.name ?? "", 100);
  const email = (input.email ?? "").trim().toLowerCase();
  const subject = normalizeText(input.subject ?? "", 160);
  const message = (input.message ?? "").trim().slice(0, 3000);
  const type = input.type ?? "contact";

  if (name.length < 2) {
    return { ok: false, error: "Please enter your name (at least 2 characters)." };
  }
  if (!EMAIL_PATTERN.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (subject.length < 3) {
    return { ok: false, error: "Please enter a subject." };
  }
  if (message.length < 15) {
    return { ok: false, error: "Please enter a message (at least 15 characters)." };
  }

  return {
    ok: true,
    data: { name, email, subject, message, type },
  };
}

export interface JobSubmissionInput {
  title: string;
  company: string;
  country: string;
  city: string;
  category: string;
  experienceLevel: string;
  qualification: string;
  jobType: string;
  certificates: string[];
  salaryMin?: number;
  salaryMax?: number;
  salaryCurrency: string;
  applyUrl: string;
  expiresAt: string;
  description: string;
  employerEmail: string;
  noApplicantFeeConfirmed: boolean;
  website?: string;
}

export function validateJobSubmission(
  input: Partial<JobSubmissionInput>
): ValidationResult<JobSubmissionInput> {
  if (typeof input.website === "string" && input.website.trim().length > 0) {
    return { ok: false, error: "Invalid submission." };
  }

  const title = normalizeText(input.title ?? "", 140);
  const company = normalizeText(input.company ?? "", 120);
  const country = normalizeText(input.country ?? "", 40);
  const city = normalizeText(input.city ?? "", 80);
  const category = normalizeText(input.category ?? "", 60);
  const experienceLevel = normalizeText(input.experienceLevel ?? "", 40);
  const qualification = normalizeText(input.qualification ?? "Diploma / Trade Certificate", 60);
  const jobType = normalizeText(input.jobType ?? "Full-time", 30);
  const applyUrl = (input.applyUrl ?? "").trim();
  const employerEmail = (input.employerEmail ?? "").trim().toLowerCase();
  const description = (input.description ?? "").trim().slice(0, 5000);
  const expiresAt = (input.expiresAt ?? "").trim();
  const salaryCurrency = normalizeText(input.salaryCurrency ?? "AED", 6).toUpperCase();

  const validCountries = new Set<string>(GCC_COUNTRIES.map((c) => c.name));

  if (title.length < 5) return { ok: false, error: "Job title must be at least 5 characters." };
  if (company.length < 2) return { ok: false, error: "Company name is required." };
  if (!validCountries.has(country)) {
    return { ok: false, error: "Select a valid GCC country (UAE, KSA, Qatar, Oman, Kuwait, Bahrain)." };
  }
  if (city.length < 2) return { ok: false, error: "City is required." };
  if (!category) return { ok: false, error: "Job category is required." };
  if (!experienceLevel) return { ok: false, error: "Experience level is required." };
  if (!isValidHttpsUrl(applyUrl)) {
    return { ok: false, error: "Apply URL must be a valid https:// link." };
  }
  if (!EMAIL_PATTERN.test(employerEmail)) {
    return { ok: false, error: "A valid employer verification email is required." };
  }
  if (description.length < 40) {
    return { ok: false, error: "Job description must be at least 40 characters." };
  }
  if (!expiresAt || Number.isNaN(Date.parse(expiresAt)) || Date.parse(expiresAt) <= Date.now()) {
    return { ok: false, error: "Expiry date must be a valid future date." };
  }
  if (input.noApplicantFeeConfirmed !== true) {
    return {
      ok: false,
      error: "You must confirm that applicants are never charged any recruitment or visa fees.",
    };
  }

  return {
    ok: true,
    data: {
      title,
      company,
      country: country as GccCountry,
      city,
      category,
      experienceLevel,
      qualification,
      jobType,
      certificates: Array.isArray(input.certificates) ? input.certificates.slice(0, 10) : [],
      salaryMin: typeof input.salaryMin === "number" && input.salaryMin > 0 ? input.salaryMin : undefined,
      salaryMax: typeof input.salaryMax === "number" && input.salaryMax > 0 ? input.salaryMax : undefined,
      salaryCurrency,
      applyUrl,
      expiresAt,
      description,
      employerEmail,
      noApplicantFeeConfirmed: true,
    },
  };
}

export function buildJobSearchHref(
  keyword: string,
  country?: string,
  category?: string
): string {
  const params = new URLSearchParams();
  const cleanKeyword = normalizeText(keyword, 80);
  const cleanCountry = country ? normalizeText(country, 40) : "";
  const cleanCategory = category ? normalizeText(category, 40).toLowerCase() : "";

  if (cleanKeyword) params.set("q", cleanKeyword);
  if (cleanCountry) params.set("country", cleanCountry);
  if (cleanCategory) params.set("category", cleanCategory);

  const query = params.toString();
  return query ? `/jobs?${query}` : "/jobs";
}

/**
 * Automatically removes expired jobs and deduplicates by normalized
 * title + company + city + applyUrl fingerprint.
 */
export function filterActiveUniqueJobs(
  jobs: GulfJob[],
  nowMs: number = Date.now()
): GulfJob[] {
  const seen = new Set<string>();
  const result: GulfJob[] = [];

  for (const job of jobs) {
    if (job.status !== "approved") continue;
    const expiryMs = Date.parse(job.expiresAt);
    if (Number.isNaN(expiryMs) || expiryMs <= nowMs) continue;

    const fingerprint = [
      job.title.trim().toLowerCase(),
      job.company.trim().toLowerCase(),
      job.city.trim().toLowerCase(),
      job.applyUrl.trim().toLowerCase(),
    ].join("|");

    if (seen.has(fingerprint)) continue;
    seen.add(fingerprint);
    result.push(job);
  }

  return result;
}

export function shouldShowDevSamples(): boolean {
  if (process.env.NEXT_PUBLIC_SHOW_DEV_SAMPLES === "true") return true;
  if (process.env.NEXT_PUBLIC_SHOW_DEV_SAMPLES === "false") return false;
  return process.env.NODE_ENV !== "production";
}
