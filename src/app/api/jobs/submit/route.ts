import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { validateJobSubmission } from "@/lib/validation";
import { isSupabaseConfigured, supabaseRest } from "@/lib/supabase";
import { getSession } from "@/lib/auth";
import { verifySameOrigin } from "@/lib/security";

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const hits = new Map<string, { count: number; resetAt: number }>();

function allowRequest(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now > entry.resetAt) {
    hits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_MAX) return false;
  entry.count += 1;
  return true;
}

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "Invalid request origin." }, { status: 403 });
  }
  const session = await getSession();
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!allowRequest(ip)) {
    return NextResponse.json(
      { ok: false, error: "Rate limit exceeded. Please wait a few minutes before submitting again." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const check = validateJobSubmission(body);
  if (!check.ok || !check.data) {
    return NextResponse.json({ ok: false, error: check.error }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        requiresSetup: true,
        error: "Job submissions are temporarily unavailable until the Gulf Opportunities database is connected. No listing has been saved.",
      },
      { status: 503 }
    );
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
    .slice(0, 60)}-${dedupeHash.slice(0, 6)}`;

  if (isSupabaseConfigured()) {
    const { error } = await supabaseRest("jobs", {
      method: "POST",
      useServiceRole: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY),
      body: {
        slug,
        reference_code: `GO-${dedupeHash.slice(0, 8).toUpperCase()}`,
        title: data.title,
        company_name: data.company,
        company_id: session?.companyId ?? null,
        posted_by: session?.id ?? null,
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
        source_type: "employer",
        source_name: `Employer Submission (${data.employerEmail})`,
        apply_url: data.applyUrl,
        dedupe_hash: dedupeHash,
        status: "pending",
        is_verified_employer: false,
        is_featured: false,
        is_sample: false,
        expires_at: new Date(data.expiresAt).toISOString(),
      },
    });

    if (error) {
      if (error.includes("duplicate") || error.includes("23505")) {
        return NextResponse.json(
          { ok: false, error: "This exact job listing has already been submitted." },
          { status: 409 }
        );
      }
      return NextResponse.json(
        { ok: false, error: "Could not save job to database. Please try again later." },
        { status: 500 }
      );
    }
  }

  return NextResponse.json(
    {
      ok: true,
      slug,
      dedupeHash,
      message: isSupabaseConfigured()
        ? "Job saved to Supabase moderation queue as pending approval."
        : "Job validated and queued (connect Supabase keys in .env.local to persist to database).",
    },
    { status: 201 }
  );
}
