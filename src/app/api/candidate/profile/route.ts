import { NextRequest, NextResponse } from "next/server";
import { requireRole } from "@/lib/auth";
import { isSupabaseConfigured, supabaseRest } from "@/lib/supabase";
import { verifySameOrigin } from "@/lib/security";
import { normalizeText } from "@/lib/validation";

export async function GET() {
  const { session, error } = await requireRole(["job_seeker", "admin"]);
  if (!session) {
    return NextResponse.json({ ok: false, error }, { status: 401 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        requiresSetup: true,
        error: "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and keys to load candidate data.",
      },
      { status: 503 }
    );
  }

  const uid = encodeURIComponent(session.id);
  const useServiceRole = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);

  const [profileRes, savedRes, appsRes, alertsRes] = await Promise.all([
    supabaseRest<Array<Record<string, unknown>>>(
      `candidate_profiles?select=*&user_id=eq.${uid}&limit=1`,
      { useServiceRole }
    ),
    supabaseRest<Array<Record<string, unknown>>>(
      `candidate_saved_jobs?select=*&user_id=eq.${uid}&order=created_at.desc`,
      { useServiceRole }
    ),
    supabaseRest<Array<Record<string, unknown>>>(
      `applications?select=*&candidate_id=eq.${uid}&order=created_at.desc`,
      { useServiceRole }
    ),
    supabaseRest<Array<Record<string, unknown>>>(
      `job_alerts?select=*&user_id=eq.${uid}&order=created_at.desc`,
      { useServiceRole }
    ),
  ]);

  return NextResponse.json({
    ok: true,
    user: {
      id: session.id,
      email: session.email,
      fullName: session.fullName,
      role: session.role,
    },
    profile: profileRes.data?.[0] ?? null,
    savedJobs: savedRes.data ?? [],
    applications: appsRes.data ?? [],
    alerts: alertsRes.data ?? [],
  });
}

export async function PUT(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "Invalid origin." }, { status: 403 });
  }

  const { session, error } = await requireRole(["job_seeker", "admin"]);
  if (!session) {
    return NextResponse.json({ ok: false, error }, { status: 401 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { ok: false, error: "Supabase is not configured on the server." },
      { status: 503 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  const skills = Array.isArray(body.skills)
    ? body.skills
        .filter((s): s is string => typeof s === "string" && s.trim().length > 0)
        .map((s) => normalizeText(s, 60))
        .slice(0, 30)
    : [];

  const experienceYears =
    typeof body.experience_years === "number" && Number.isFinite(body.experience_years)
      ? Math.max(0, Math.min(60, Math.round(body.experience_years)))
      : 0;

  const payload = {
    user_id: session.id,
    headline: normalizeText(typeof body.headline === "string" ? body.headline : "", 140) || null,
    summary: normalizeText(typeof body.summary === "string" ? body.summary : "", 2000) || null,
    phone: normalizeText(typeof body.phone === "string" ? body.phone : "", 40) || null,
    country:
      typeof body.country === "string" &&
      ["UAE", "Saudi Arabia", "Qatar", "Oman", "Kuwait", "Bahrain"].includes(body.country)
        ? body.country
        : null,
    city: normalizeText(typeof body.city === "string" ? body.city : "", 80) || null,
    nationality: normalizeText(typeof body.nationality === "string" ? body.nationality : "", 80) || null,
    visa_status: normalizeText(typeof body.visa_status === "string" ? body.visa_status : "", 80) || null,
    experience_years: experienceYears,
    skills,
    certifications: Array.isArray(body.certifications) ? body.certifications.slice(0, 20) : [],
    work_experience: Array.isArray(body.work_experience) ? body.work_experience.slice(0, 20) : [],
    education: Array.isArray(body.education) ? body.education.slice(0, 15) : [],
    open_to_work: body.open_to_work !== false,
    updated_at: new Date().toISOString(),
  };

  const { error: dbErr } = await supabaseRest("candidate_profiles", {
    method: "POST",
    useServiceRole: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY),
    prefer: "resolution=merge-duplicates",
    body: payload,
  });

  if (dbErr) {
    return NextResponse.json({ ok: false, error: dbErr }, { status: 500 });
  }

  return NextResponse.json({ ok: true, profile: payload });
}
