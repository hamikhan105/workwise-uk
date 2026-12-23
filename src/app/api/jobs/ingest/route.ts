import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { getSession, recordAuditLog } from "@/lib/auth";
import { isSupabaseConfigured, supabaseRest } from "@/lib/supabase";
import { normalizeText, validateJobSubmission } from "@/lib/validation";

interface IncomingFeedJob {
  title?: string;
  company?: string;
  country?: string;
  city?: string;
  category?: string;
  experienceLevel?: string;
  qualification?: string;
  jobType?: string;
  certificates?: string[];
  salaryMin?: number;
  salaryMax?: number;
  salaryCurrency?: string;
  applyUrl?: string;
  expiresAt?: string;
  description?: string;
  employerEmail?: string;
  referenceCode?: string;
}

function isAuthorizedIngestRequest(request: NextRequest): boolean {
  const expectedKey = process.env.JOB_INGEST_API_KEY;
  if (!expectedKey) return false;
  const auth = request.headers.get("authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  if (!token) return false;
  const a = Buffer.from(token);
  const b = Buffer.from(expectedKey);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

/**
 * Authorized Partner Job Feed & API Ingestion Endpoint.
 * - Accepts ONLY authorized feeds via Bearer JOB_INGEST_API_KEY or authenticated admin session.
 * - Never scrapes third-party websites.
 * - Validates every listing, prevents duplicates via SHA-256 dedupe_hash, expires old listings,
 *   and sets is_verified_employer = false & status = 'pending' until compliance review.
 */
export async function POST(request: NextRequest) {
  const session = await getSession();
  const hasBearer = isAuthorizedIngestRequest(request);
  const isAdmin = session?.role === "admin";

  if (!hasBearer && !isAdmin) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unauthorized. Provide Authorization: Bearer <JOB_INGEST_API_KEY> or sign in as an Administrator.",
      },
      { status: 401 }
    );
  }

  let body: { sourceName?: string; jobs?: IncomingFeedJob[] };
  try {
    body = (await request.json()) as { sourceName?: string; jobs?: IncomingFeedJob[] };
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const sourceName = normalizeText(body.sourceName || "Authorized Partner API Feed", 120);
  const items = Array.isArray(body.jobs) ? body.jobs.slice(0, 100) : [];

  if (items.length === 0) {
    return NextResponse.json(
      { ok: false, error: "Provide a non-empty 'jobs' array (max 100 per batch)." },
      { status: 400 }
    );
  }

  const useServiceRole = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);
  let insertedCount = 0;
  let skippedDuplicates = 0;
  const rejected: Array<{ index: number; error: string }> = [];
  const nowIso = new Date().toISOString();

  // Auto-expire outdated jobs first when Supabase is connected
  if (isSupabaseConfigured()) {
    await supabaseRest(
      `jobs?status=eq.approved&expires_at=lte.${encodeURIComponent(nowIso)}`,
      {
        method: "PATCH",
        useServiceRole,
        body: { status: "expired" },
      }
    );
  }

  for (let i = 0; i < items.length; i += 1) {
    const raw = items[i];
    const check = validateJobSubmission({
      ...raw,
      employerEmail: raw.employerEmail || "feeds@gulfopportunities.com",
      noApplicantFeeConfirmed: true,
    });

    if (!check.ok || !check.data) {
      rejected.push({ index: i, error: check.error || "Validation failed." });
      continue;
    }

    const data = check.data;
    const dedupeHash = crypto
      .createHash("sha256")
      .update(
        `${data.title.toLowerCase()}|${data.company.toLowerCase()}|${data.city.toLowerCase()}|${data.applyUrl.toLowerCase()}`
      )
      .digest("hex");

    const slug = `${data.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 56)}-${dedupeHash.slice(0, 6)}`;

    const referenceCode =
      normalizeText(raw.referenceCode || "", 40) || `GO-FEED-${dedupeHash.slice(0, 8).toUpperCase()}`;

    if (isSupabaseConfigured()) {
      const { error } = await supabaseRest("jobs", {
        method: "POST",
        useServiceRole,
        body: {
          slug,
          reference_code: referenceCode,
          title: data.title,
          company_name: data.company,
          country: data.country,
          city: data.city,
          category: data.category,
          experience_level: data.experienceLevel,
          qualification: data.qualification,
          job_type: data.jobType,
          certificates: data.certificates,
          salary_min: data.salaryMin ?? null,
          salary_max: data.salaryMax ?? null,
          salary_currency: data.salaryCurrency,
          description: data.description,
          source_type: "permitted_feed",
          source_name: sourceName,
          source_last_checked_at: nowIso,
          apply_url: data.applyUrl,
          dedupe_hash: dedupeHash,
          status: "pending", // Never auto-published or labeled verified without moderation
          is_verified_employer: false,
          is_featured: false,
          is_sample: false,
          expires_at: new Date(data.expiresAt).toISOString(),
        },
      });

      if (error) {
        if (error.includes("23505") || error.includes("duplicate")) {
          skippedDuplicates += 1;
        } else {
          rejected.push({ index: i, error });
        }
      } else {
        insertedCount += 1;
      }
    } else {
      insertedCount += 1;
    }
  }

  if (isSupabaseConfigured()) {
    await supabaseRest("job_ingestion_runs", {
      method: "POST",
      useServiceRole,
      body: {
        source_name: sourceName,
        source_type: "permitted_feed",
        fetched_count: items.length,
        inserted_count: insertedCount,
        skipped_duplicates: skippedDuplicates,
        status: rejected.length > 0 ? "partial" : "completed",
      },
    });
  }

  await recordAuditLog({
    actorId: session?.id ?? null,
    actorEmail: session?.email ?? "feed-ingest",
    actorRole: isAdmin ? "admin" : "ingestion_api",
    action: "job_feed_ingested",
    entityType: "jobs",
    metadata: { sourceName, fetched: items.length, insertedCount, skippedDuplicates },
  });

  return NextResponse.json({
    ok: true,
    supabasePersisted: isSupabaseConfigured(),
    sourceName,
    fetchedCount: items.length,
    insertedCount,
    skippedDuplicates,
    rejectedCount: rejected.length,
    rejected,
  });
}
