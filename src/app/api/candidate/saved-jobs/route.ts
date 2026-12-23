import { NextRequest, NextResponse } from "next/server";
import { requireRole } from "@/lib/auth";
import { isSupabaseConfigured, supabaseRest } from "@/lib/supabase";
import { verifySameOrigin } from "@/lib/security";
import { normalizeText } from "@/lib/validation";

export async function POST(request: NextRequest) {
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

  const jobSlug = normalizeText(typeof body.jobSlug === "string" ? body.jobSlug : "", 120);
  const jobTitle = normalizeText(typeof body.jobTitle === "string" ? body.jobTitle : "", 160);
  const companyName = normalizeText(typeof body.companyName === "string" ? body.companyName : "", 140);
  const location = normalizeText(typeof body.location === "string" ? body.location : "", 120);

  if (!jobSlug || !jobTitle) {
    return NextResponse.json({ ok: false, error: "Job slug and title are required." }, { status: 400 });
  }

  const { error: dbErr } = await supabaseRest("candidate_saved_jobs", {
    method: "POST",
    useServiceRole: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY),
    prefer: "resolution=merge-duplicates",
    body: {
      user_id: session.id,
      job_slug: jobSlug,
      job_title: jobTitle,
      company_name: companyName || "Employer",
      location: location || null,
    },
  });

  if (dbErr) {
    return NextResponse.json({ ok: false, error: dbErr }, { status: 500 });
  }

  return NextResponse.json({ ok: true, message: "Job saved to your candidate dashboard." });
}

export async function DELETE(request: NextRequest) {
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

  const slug = request.nextUrl.searchParams.get("jobSlug")?.trim() || "";
  if (!slug) {
    return NextResponse.json({ ok: false, error: "jobSlug query parameter required." }, { status: 400 });
  }

  const { error: dbErr } = await supabaseRest(
    `candidate_saved_jobs?user_id=eq.${encodeURIComponent(session.id)}&job_slug=eq.${encodeURIComponent(slug)}`,
    {
      method: "DELETE",
      useServiceRole: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY),
    }
  );

  if (dbErr) {
    return NextResponse.json({ ok: false, error: dbErr }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
