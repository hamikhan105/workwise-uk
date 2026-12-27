import { NextRequest, NextResponse } from "next/server";
import { recordAuditLog, requireRole } from "@/lib/auth";
import { isSupabaseConfigured, supabaseRest } from "@/lib/supabase";

/**
 * Authorized Employer / Admin CV Access Endpoint.
 * - Verifies caller is an authenticated Employer who owns the company tied to the application,
 *   or an authenticated Administrator.
 * - Generates a short-lived (60s) signed URL from Supabase private bucket `candidate-cvs`.
 * - Records every CV access in `audit_logs`.
 */
export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ applicationId: string }> }
) {
  const { session, error } = await requireRole(["employer", "admin"]);
  if (!session) {
    return NextResponse.json({ ok: false, error }, { status: 401 });
  }

  const { applicationId } = await context.params;
  if (!applicationId || applicationId.length > 80) {
    return NextResponse.json({ ok: false, error: "Invalid application ID." }, { status: 400 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!isSupabaseConfigured() || !supabaseUrl || !serviceKey) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Secure CV signed downloads require NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.",
      },
      { status: 503 }
    );
  }

  // Verify employer owns the company associated with this application
  let ownedCompanyId: string | null = null;
  if (session.role === "employer") {
    const companyRes = await supabaseRest<Array<{ id: string }>>(
      `companies?select=id&owner_id=eq.${encodeURIComponent(session.id)}&limit=1`,
      { useServiceRole: true }
    );
    ownedCompanyId = companyRes.data?.[0]?.id ?? null;
    if (!ownedCompanyId) {
      return NextResponse.json(
        { ok: false, error: "No employer company linked to your account." },
        { status: 403 }
      );
    }
  }

  const appRes = await supabaseRest<
    Array<{
      id: string;
      company_id?: string | null;
      cv_storage_path?: string | null;
      cv_filename?: string | null;
    }>
  >(
    `applications?select=id,company_id,cv_storage_path,cv_filename&id=eq.${encodeURIComponent(applicationId)}&limit=1`,
    { useServiceRole: true }
  );

  const app = appRes.data?.[0];
  if (!app) {
    return NextResponse.json({ ok: false, error: "Application not found." }, { status: 404 });
  }

  if (session.role === "employer" && app.company_id !== ownedCompanyId) {
    return NextResponse.json(
      { ok: false, error: "Forbidden: you can only view CVs for applications to your own jobs." },
      { status: 403 }
    );
  }

  if (!app.cv_storage_path) {
    return NextResponse.json(
      { ok: false, error: "No CV file is attached to this application." },
      { status: 404 }
    );
  }

  const signRes = await fetch(
    `${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/sign/candidate-cvs/${encodeURI(app.cv_storage_path)}`,
    {
      method: "POST",
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ expiresIn: 60 }),
      cache: "no-store",
    }
  );

  if (!signRes.ok) {
    return NextResponse.json(
      { ok: false, error: "Unable to generate signed CV URL from storage." },
      { status: 502 }
    );
  }

  const signJson = (await signRes.json()) as { signedURL?: string };
  if (!signJson.signedURL) {
    return NextResponse.json({ ok: false, error: "Signed URL missing." }, { status: 502 });
  }

  await recordAuditLog({
    actorId: session.id === "admin-key-session" ? null : session.id,
    actorEmail: session.email,
    actorRole: session.role,
    action: "candidate_cv_accessed",
    entityType: "application",
    entityId: app.id,
  });

  const fullSignedUrl = `${supabaseUrl.replace(/\/$/, "")}/storage/v1${signJson.signedURL}`;
  return NextResponse.json({
    ok: true,
    signedUrl: fullSignedUrl,
    fileName: app.cv_filename || "candidate-cv.pdf",
    expiresInSeconds: 60,
  });
}
