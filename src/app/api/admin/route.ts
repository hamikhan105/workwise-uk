import { NextRequest, NextResponse } from "next/server";
import { recordAuditLog, requireRole } from "@/lib/auth";
import { isSupabaseConfigured, supabaseRest } from "@/lib/supabase";
import { verifySameOrigin } from "@/lib/security";

export async function GET() {
  const { session, error } = await requireRole(["admin"]);
  if (!session) {
    return NextResponse.json({ ok: false, error }, { status: 401 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({
      ok: true,
      supabaseConfigured: false,
      admin: { email: session.email, fullName: session.fullName },
      jobs: [],
      companies: [],
      verificationRequests: [],
      reports: [],
      messages: [],
      profiles: [],
      auditLogs: [],
      ingestionRuns: [],
      analyticsCount: 0,
    });
  }

  const useServiceRole = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);

  const [
    jobsRes,
    companiesRes,
    verifRes,
    reportsRes,
    messagesRes,
    profilesRes,
    auditRes,
    ingestRes,
    analyticsRes,
  ] = await Promise.all([
    supabaseRest<Array<Record<string, unknown>>>("jobs?select=*&order=created_at.desc&limit=100", {
      useServiceRole,
    }),
    supabaseRest<Array<Record<string, unknown>>>("companies?select=*&order=created_at.desc&limit=100", {
      useServiceRole,
    }),
    supabaseRest<Array<Record<string, unknown>>>(
      "employer_verification_requests?select=*&order=created_at.desc&limit=50",
      { useServiceRole }
    ),
    supabaseRest<Array<Record<string, unknown>>>(
      "job_reports?select=*&order=created_at.desc&limit=50",
      { useServiceRole }
    ),
    supabaseRest<Array<Record<string, unknown>>>(
      "contact_messages?select=*&order=created_at.desc&limit=50",
      { useServiceRole }
    ),
    supabaseRest<Array<Record<string, unknown>>>(
      "profiles?select=id,email,full_name,role,country,company_name,created_at&order=created_at.desc&limit=100",
      { useServiceRole }
    ),
    supabaseRest<Array<Record<string, unknown>>>(
      "audit_logs?select=*&order=created_at.desc&limit=50",
      { useServiceRole }
    ),
    supabaseRest<Array<Record<string, unknown>>>(
      "job_ingestion_runs?select=*&order=created_at.desc&limit=25",
      { useServiceRole }
    ),
    supabaseRest<Array<Record<string, unknown>>>(
      "analytics_events?select=id,event_type,created_at&order=created_at.desc&limit=200",
      { useServiceRole }
    ),
  ]);

  return NextResponse.json({
    ok: true,
    supabaseConfigured: true,
    admin: { email: session.email, fullName: session.fullName },
    jobs: jobsRes.data ?? [],
    companies: companiesRes.data ?? [],
    verificationRequests: verifRes.data ?? [],
    reports: reportsRes.data ?? [],
    messages: messagesRes.data ?? [],
    profiles: profilesRes.data ?? [],
    auditLogs: auditRes.data ?? [],
    ingestionRuns: ingestRes.data ?? [],
    analyticsCount: analyticsRes.data?.length ?? 0,
  });
}

export async function PATCH(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "Invalid origin." }, { status: 403 });
  }

  const { session, error } = await requireRole(["admin"]);
  if (!session) {
    return NextResponse.json({ ok: false, error }, { status: 401 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { ok: false, error: "Supabase is not configured. Connect database keys to persist admin actions." },
      { status: 503 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  const action = typeof body.action === "string" ? body.action : "";
  const id = typeof body.id === "string" ? body.id : "";
  const useServiceRole = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);
  const nowIso = new Date().toISOString();

  if (action === "set_job_status" && id) {
    const status = typeof body.status === "string" ? body.status : "";
    if (!["approved", "rejected", "pending", "expired"].includes(status)) {
      return NextResponse.json({ ok: false, error: "Invalid job status." }, { status: 400 });
    }
    await supabaseRest(`jobs?id=eq.${encodeURIComponent(id)}`, {
      method: "PATCH",
      useServiceRole,
      body: {
        status,
        ...(status === "approved" ? { last_verified_at: nowIso } : {}),
      },
    });
    await recordAuditLog({
      actorId: session.id === "admin-key-session" ? null : session.id,
      actorEmail: session.email,
      actorRole: "admin",
      action: `job_${status}`,
      entityType: "job",
      entityId: id,
    });
    return NextResponse.json({ ok: true });
  }

  if (action === "toggle_featured" && id) {
    const isFeatured = Boolean(body.isFeatured);
    await supabaseRest(`jobs?id=eq.${encodeURIComponent(id)}`, {
      method: "PATCH",
      useServiceRole,
      body: { is_featured: isFeatured },
    });
    await recordAuditLog({
      actorId: session.id === "admin-key-session" ? null : session.id,
      actorEmail: session.email,
      actorRole: "admin",
      action: isFeatured ? "job_featured" : "job_unfeatured",
      entityType: "job",
      entityId: id,
    });
    return NextResponse.json({ ok: true });
  }

  if (action === "verify_employer" && id) {
    const approve = body.approve === true;
    await supabaseRest(`companies?id=eq.${encodeURIComponent(id)}`, {
      method: "PATCH",
      useServiceRole,
      body: {
        is_verified: approve,
        verification_status: approve ? "verified" : "rejected",
        verified_at: approve ? nowIso : null,
      },
    });
    await supabaseRest(`jobs?company_id=eq.${encodeURIComponent(id)}`, {
      method: "PATCH",
      useServiceRole,
      body: { is_verified_employer: approve },
    });
    if (typeof body.requestId === "string" && body.requestId) {
      await supabaseRest(
        `employer_verification_requests?id=eq.${encodeURIComponent(body.requestId)}`,
        {
          method: "PATCH",
          useServiceRole,
          body: {
            status: approve ? "approved" : "rejected",
            reviewed_at: nowIso,
          },
        }
      );
    }
    await recordAuditLog({
      actorId: session.id === "admin-key-session" ? null : session.id,
      actorEmail: session.email,
      actorRole: "admin",
      action: approve ? "employer_verified" : "employer_verification_rejected",
      entityType: "company",
      entityId: id,
    });
    return NextResponse.json({ ok: true });
  }

  if (action === "expire_outdated_jobs") {
    await supabaseRest(
      `jobs?status=eq.approved&expires_at=lte.${encodeURIComponent(nowIso)}`,
      {
        method: "PATCH",
        useServiceRole,
        body: { status: "expired" },
      }
    );
    await recordAuditLog({
      actorId: session.id === "admin-key-session" ? null : session.id,
      actorEmail: session.email,
      actorRole: "admin",
      action: "expire_outdated_jobs_run",
      entityType: "jobs",
    });
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ ok: false, error: "Unsupported admin action." }, { status: 400 });
}
