import { NextRequest, NextResponse } from "next/server";
import { requireRole } from "@/lib/auth";
import { isSupabaseConfigured, supabaseRest } from "@/lib/supabase";
import { checkRateLimit, getClientIp, verifySameOrigin } from "@/lib/security";
import { normalizeText } from "@/lib/validation";

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "Invalid origin." }, { status: 403 });
  }
  const limit = checkRateLimit("candidate-apply", getClientIp(request), 15, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json({ ok: false, error: "Rate limit exceeded." }, { status: 429 });
  }

  const { session, error } = await requireRole(["job_seeker", "admin"]);
  if (!session) {
    return NextResponse.json({ ok: false, error }, { status: 401 });
  }
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { ok: false, error: "Supabase database is not configured for application tracking." },
      { status: 503 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  const jobSlug = normalizeText(typeof body.jobSlug === "string" ? body.jobSlug : "", 120);
  const jobTitle = normalizeText(typeof body.jobTitle === "string" ? body.jobTitle : "", 160);
  const companyName = normalizeText(typeof body.companyName === "string" ? body.companyName : "", 140);
  const coverNote = normalizeText(typeof body.coverNote === "string" ? body.coverNote : "", 2000);

  if (!jobSlug || !jobTitle) {
    return NextResponse.json({ ok: false, error: "Job details are required." }, { status: 400 });
  }

  const useServiceRole = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);

  // Look up candidate CV metadata and job company_id if present in DB
  const [profileRes, jobRes] = await Promise.all([
    supabaseRest<Array<{ cv_storage_path?: string | null; cv_filename?: string | null }>>(
      `candidate_profiles?select=cv_storage_path,cv_filename&user_id=eq.${encodeURIComponent(session.id)}&limit=1`,
      { useServiceRole }
    ),
    supabaseRest<Array<{ id: string; company_id?: string | null }>>(
      `jobs?select=id,company_id&slug=eq.${encodeURIComponent(jobSlug)}&limit=1`,
      { useServiceRole }
    ),
  ]);

  const { error: insertErr } = await supabaseRest("applications", {
    method: "POST",
    useServiceRole,
    body: {
      job_id: jobRes.data?.[0]?.id ?? null,
      job_slug: jobSlug,
      job_title: jobTitle,
      company_id: jobRes.data?.[0]?.company_id ?? null,
      company_name: companyName || "Employer",
      candidate_id: session.id,
      candidate_name: session.fullName,
      candidate_email: session.email,
      cover_note: coverNote || null,
      cv_storage_path: profileRes.data?.[0]?.cv_storage_path ?? null,
      cv_filename: profileRes.data?.[0]?.cv_filename ?? null,
      status: "submitted",
    },
  });

  if (insertErr) {
    if (insertErr.includes("23505") || insertErr.includes("duplicate")) {
      return NextResponse.json(
        { ok: false, error: "You have already applied for this role." },
        { status: 409 }
      );
    }
    return NextResponse.json({ ok: false, error: insertErr }, { status: 500 });
  }

  return NextResponse.json(
    { ok: true, message: "Application recorded and visible in your candidate dashboard." },
    { status: 201 }
  );
}

export async function PATCH(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "Invalid origin." }, { status: 403 });
  }
  const { session, error } = await requireRole(["job_seeker", "admin"]);
  if (!session) {
    return NextResponse.json({ ok: false, error }, { status: 401 });
  }
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ ok: false, error: "Supabase not configured." }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  const applicationId = typeof body.id === "string" ? body.id.trim() : "";
  if (!applicationId) {
    return NextResponse.json({ ok: false, error: "Application ID is required." }, { status: 400 });
  }

  const { error: dbErr } = await supabaseRest(
    `applications?id=eq.${encodeURIComponent(applicationId)}&candidate_id=eq.${encodeURIComponent(session.id)}`,
    {
      method: "PATCH",
      useServiceRole: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY),
      body: { status: "withdrawn", updated_at: new Date().toISOString() },
    }
  );

  if (dbErr) {
    return NextResponse.json({ ok: false, error: dbErr }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
