import { SAMPLE_GULF_JOBS, type GulfJob } from "@/data/gulf-samples";
import { isSupabaseConfigured, supabaseRest } from "@/lib/supabase";
import { filterActiveUniqueJobs, shouldShowDevSamples } from "@/lib/validation";
import type { GccCountry } from "@/config/site";
import { JOB_CATEGORIES } from "@/config/site";

interface SupabaseJobRow {
  id: string;
  slug: string;
  reference_code?: string | null;
  title: string;
  company_name: string;
  country: GccCountry;
  city: string;
  category: string;
  experience_level?: string | null;
  qualification?: string | null;
  certificates?: string[] | null;
  salary_min?: number | null;
  salary_max?: number | null;
  salary_currency?: string | null;
  job_type?: string | null;
  source_type?: "employer" | "admin" | "permitted_feed";
  source_name?: string | null;
  apply_url: string;
  posted_at?: string | null;
  created_at?: string | null;
  expires_at: string;
  last_verified_at?: string | null;
  source_last_checked_at?: string | null;
  is_verified_employer?: boolean | null;
  visa_sponsorship_confirmed?: boolean | null;
  accommodation_provided?: boolean | null;
  transport_provided?: boolean | null;
  status: "pending" | "approved" | "rejected" | "expired";
  is_featured?: boolean | null;
  is_sample?: boolean | null;
  description?: string | null;
  responsibilities?: string[] | null;
  requirements?: string[] | null;
  benefits?: string[] | null;
}

export interface PlatformJob extends Omit<GulfJob, "isSample"> {
  isSample: boolean;
  referenceCode: string;
  isVerifiedEmployer: boolean;
  lastVerifiedAt: string | null;
  sourceLastCheckedAt: string | null;
  visaSponsorshipConfirmed: boolean | null;
  accommodationProvided: boolean | null;
  transportProvided: boolean | null;
}

const CURRENCY_TO_USD: Record<string, number> = {
  AED: 0.272,
  SAR: 0.267,
  QAR: 0.275,
  OMR: 2.597,
  KWD: 3.25,
  BHD: 2.65,
  USD: 1,
};

function mapCategoryLabel(slug: string): string {
  return JOB_CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;
}

function toPlatformJobFromSample(job: GulfJob, index: number): PlatformJob {
  const mappedCategory =
    job.category === "engineering"
      ? "civil-engineering"
      : job.category === "sales-marketing"
        ? "office-administration"
        : job.category;

  return {
    ...job,
    category: mappedCategory,
    categoryLabel: mapCategoryLabel(mappedCategory),
    isSample: true,
    referenceCode: `GO-SAMPLE-${String(index + 1).padStart(4, "0")}`,
    isVerifiedEmployer: false,
    lastVerifiedAt: null,
    sourceLastCheckedAt: null,
    visaSponsorshipConfirmed: null,
    accommodationProvided: null,
    transportProvided: null,
  };
}

function mapSupabaseRow(row: SupabaseJobRow): PlatformJob {
  const currency = row.salary_currency || "AED";
  const rate = CURRENCY_TO_USD[currency] ?? 0.27;
  const salMin = Number(row.salary_min ?? 0);
  const salMax = Number(row.salary_max ?? salMin);
  const avgMonthly = salMax > 0 ? Math.round(((salMin + salMax) / 2) * rate) : 0;

  return {
    id: row.id,
    slug: row.slug,
    referenceCode: row.reference_code || `GO-${row.id.slice(0, 8).toUpperCase()}`,
    title: row.title,
    company: row.company_name,
    country: row.country,
    city: row.city,
    category: row.category,
    categoryLabel: mapCategoryLabel(row.category),
    experienceLevel: (row.experience_level as GulfJob["experienceLevel"]) || "2-5 years",
    qualification: (row.qualification as GulfJob["qualification"]) || "Bachelor's Degree",
    certificates: Array.isArray(row.certificates) ? row.certificates : [],
    salaryMin: salMin,
    salaryMax: salMax,
    salaryCurrency: currency,
    salaryUsdMonthly: avgMonthly,
    contractType: (row.job_type as GulfJob["contractType"]) || "Full-time",
    sourceType: row.source_type ?? "employer",
    sourceName: row.source_name || "Direct Employer Submission",
    applyUrl: row.apply_url,
    postedAt: row.posted_at || row.created_at || new Date().toISOString(),
    expiresAt: row.expires_at,
    status: row.status,
    isFeatured: Boolean(row.is_featured),
    isSample: Boolean(row.is_sample),
    isVerifiedEmployer: Boolean(row.is_verified_employer),
    lastVerifiedAt: row.last_verified_at ?? null,
    sourceLastCheckedAt: row.source_last_checked_at ?? null,
    visaSponsorshipConfirmed:
      typeof row.visa_sponsorship_confirmed === "boolean"
        ? row.visa_sponsorship_confirmed
        : null,
    accommodationProvided:
      typeof row.accommodation_provided === "boolean"
        ? row.accommodation_provided
        : null,
    transportProvided:
      typeof row.transport_provided === "boolean" ? row.transport_provided : null,
    summary: row.description?.slice(0, 260) || "",
    responsibilities:
      Array.isArray(row.responsibilities) && row.responsibilities.length > 0
        ? row.responsibilities
        : row.description
          ? [row.description]
          : [],
    requirements: Array.isArray(row.requirements) ? row.requirements : [],
    benefits: Array.isArray(row.benefits) ? row.benefits : [],
  };
}

export async function getActiveJobs(): Promise<{
  jobs: PlatformJob[];
  source: "supabase" | "dev_samples" | "empty";
  supabaseConnected: boolean;
}> {
  // Keep the public jobs query cache key stable for 30 seconds.
  const cacheWindow = new Date();
  cacheWindow.setSeconds(Math.floor(cacheWindow.getSeconds() / 30) * 30, 0);
  const nowIso = cacheWindow.toISOString();

  if (isSupabaseConfigured()) {
    const query = `jobs?select=*&status=eq.approved&expires_at=gt.${encodeURIComponent(
      nowIso
    )}&order=is_featured.desc,created_at.desc&limit=100`;
    const { data, error } = await supabaseRest<SupabaseJobRow[]>(query, {
      nextRevalidate: 30,
    });

    if (error) {
      // Keep the precise PostgREST failure in server logs for diagnosis,
      // never in the public jobs API response.
      console.error("[supabase.jobs] Approved jobs query failed:", error);
    }

    // A successful empty result means the database is reachable; it simply
    // has no approved, unexpired jobs yet.
    if (!error && Array.isArray(data)) {
      return {
        jobs: data.map(mapSupabaseRow),
        source: "supabase",
        supabaseConnected: true,
      };
    }
  }

  // Do not report a configured URL/key as a healthy connection when the
  // actual PostgREST request failed.
  if (shouldShowDevSamples()) {
    const activeSamples = filterActiveUniqueJobs(SAMPLE_GULF_JOBS).map(
      toPlatformJobFromSample
    );
    return {
      jobs: activeSamples,
      source: "dev_samples",
      supabaseConnected: false,
    };
  }

  return {
    jobs: [],
    source: "empty",
    supabaseConnected: false,
  };
}

export async function getActiveJobBySlug(slug: string): Promise<PlatformJob | null> {
  const cleanSlug = slug.trim().toLowerCase();
  if (!cleanSlug) return null;

  if (isSupabaseConfigured()) {
    const { data, error } = await supabaseRest<SupabaseJobRow[]>(
      `jobs?select=*&slug=eq.${encodeURIComponent(cleanSlug)}&status=eq.approved&limit=1`
    );
    if (error) {
      console.error("[supabase.jobs] Job detail lookup failed:", error);
    }
    if (Array.isArray(data) && data[0]) {
      return mapSupabaseRow(data[0]);
    }
  }

  if (shouldShowDevSamples()) {
    const activeSamples = filterActiveUniqueJobs(SAMPLE_GULF_JOBS);
    const idx = activeSamples.findIndex((j) => j.slug === cleanSlug);
    if (idx >= 0) {
      return toPlatformJobFromSample(activeSamples[idx], idx);
    }
  }

  return null;
}
