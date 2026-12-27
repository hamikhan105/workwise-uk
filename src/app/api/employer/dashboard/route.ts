import { NextRequest, NextResponse } from "next/server";
import { recordAuditLog, requireRole } from "@/lib/auth";
import { isSupabaseConfigured, supabaseRest } from "@/lib/supabase";
import { verifySameOrigin } from "@/lib/security";
import { isValidHttpsUrl, normalizeText } from "@/lib/validation";

const VALID_APP_STATUSES = new Set([
  "submitted",
  "under_review",
  "shortlisted",
  "interview",
  "offered",
  "rejected",
]);

export async function GET() {
  const { session, error } = await requireRole(["employer", "admin"]);
  if (!session) {
    return NextResponse.json({ ok: false, error }, { status: 401 });
  }
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { ok: false, requiresSetup: true, error: "Supabase is not configured on the server." },
      { status: 503 }
    );
  }

  const useServiceRole = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);
  const uid = encodeURIComponent(session.id);

  const companyRes = await supabaseRest<Array<Record<string, unknown>>>(
    `companies?select=*&owner_id=eq.${uid}&limit=1`,
    { useServiceRole }
  );
  const company = companyRes.data?.[0] ?? null;
  const companyId = typeof company?.id === "string" ? company.id : null;

  const [jobsRes, appsRes, verifRes] = await Promise.all([
    companyId
      ? supabaseRest<Array<Record<string, unknown>>>(
          `jobs?select=*&or=(company_id.eq.${encodeURIComponent(companyId)},posted_by.eq.${uid})&order=created_at.desc`,
          { useServiceRole }
        )
      : supabaseRest<Array<Record<string, unknown>>>(
          `jobs?select=*&posted_by=eq.${uid}&order=created_at.desc`,
          { useServiceRole }
        ),
    companyId
      ? supabaseRest<Array<Record<string, unknown>>>(
          `applications?select=*&company_id=eq.${encodeURIComponent(companyId)}&order=created_at.desc`,
          { useServiceRole }
        )
      : Promise.resolve({ data: [], error: null }),
    companyId
      ? supabaseRest<Array<Record<string, unknown>>>(
          `employer_verification_requests?select=*&company_id=eq.${encodeURIComponent(companyId)}&order=created_at.desc&limit=5`,
          { useServiceRole }
        )
      : Promise.resolve({ data: [], error: null }),
  ]);

  const jobs = jobsRes.data ?? [];
  const applications = appsRes.data ?? [];

  return NextResponse.json({
    ok: true,
    company,
    jobs,
    applications,
    verificationRequests: verifRes.data ?? [],
    analytics: {
      totalJobs: jobs.length,
      activeJobs: jobs.filter((j) => j.status === "approved").length,
      pendingJobs: jobs.filter((j) => j.status === "pending").length,
      totalApplications: applications.length,
      shortlistedCount: applications.filter((a) => a.status === "shortlisted").length,
    },
  });
}

export async function PUT(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "Invalid origin." }, { status: 403 });
  }
  const { session, error } = await requireRole(["employer", "admin"]);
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

  const name = normalizeText(typeof body.name === "string" ? body.name : "", 140);
  const website = typeof body.website === "string" ? body.website.trim() : "";
  if (name.length < 2) {
    return NextResponse.json({ ok: false, error: "Company name is required." }, { status: 400 });
  }
  if (website && !isValidHttpsUrl(website)) {
    return NextResponse.json(
      { ok: false, error: "Company website must be a valid https:// URL." },
      { status: 400 }
    );
  }

  const useServiceRole = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);
  const existing = await supabaseRest<Array<{ id: string }>>(
    `companies?select=id&owner_id=eq.${encodeURIComponent(session.id)}&limit=1`,
    { useServiceRole }
  );

  const updates = {
    name,
    website: website || null,
    country:
      typeof body.country === "string" &&
      ["UAE", "Saudi Arabia", "Qatar", "Oman", "Kuwait", "Bahrain"].includes(body.country)
        ? body.country
        : null,
    city: normalizeText(typeof body.city === "string" ? body.city : "", 80) || null,
    industry: normalizeText(typeof body.industry === "string" ? body.industry : "", 80) || null,
    company_size: normalizeText(typeof body.company_size === "string" ? body.company_size : "", 40) || null,
    description: normalizeText(typeof body.description === "string" ? body.description : "", 2000) || null,
    corporate_email: normalizeText(typeof body.corporate_email === "string" ? body.corporate_email : session.email, 160),
    updated_at: new Date().toISOString(),
  };

  if (existing.data?.[0]?.id) {
    const { error: patchErr } = await supabaseRest(
      `companies?id=eq.${encodeURIComponent(existing.data[0].id)}&owner_id=eq.${encodeURIComponent(session.id)}`,
      { method: "PATCH", useServiceRole, body: updates }
    );
    if (patchErr) {
      return NextResponse.json({ ok: false, error: patchErr }, { status: 500 });
    }
  } else {
    const slug = `${name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 50)}-${session.id.slice(0, 6)}`;
    const { error: createErr } = await supabaseRest("companies", {
      method: "POST",
      useServiceRole,
      body: {
        ...updates,
        owner_id: session.id,
        slug,
        is_verified: false,
        verification_status: "unverified",
      },
    });
    if (createErr) {
      return NextResponse.json({ ok: false, error: createErr }, { status: 500 });
    }
  }

  return NextResponse.json({ ok: true, message: "Company profile updated." });
}

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "Invalid origin." }, { status: 403 });
  }
  const { session, error } = await requireRole(["employer", "admin"]);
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

  // Submit employer verification request (never self-approves!)
  if (body.action === "request_verification") {
    const tradeLicenseRef = normalizeText(
      typeof body.tradeLicenseRef === "string" ? body.tradeLicenseRef : "",
      120
    );
    const corporateEmail = normalizeText(
      typeof body.corporateEmail === "string" ? body.corporateEmail : "",
      160
    );
    const notes = normalizeText(typeof body.notes === "string" ? body.notes : "", 1000);

    if (tradeLicenseRef.length < 3 || !corporateEmail.includes("@")) {
      return NextResponse.json(
        {
          ok: false,
          error: "Commercial registration / trade license number and corporate email are required.",
        },
        { status: 400 }
      );
    }

    const useServiceRole = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);
    const companies = await supabaseRest<Array<{ id: string }>>(
      `companies?select=id&owner_id=eq.${encodeURIComponent(session.id)}&limit=1`,
      { useServiceRole }
    );
    const companyId = companies.data?.[0]?.id;
    if (!companyId) {
      return NextResponse.json(
        { ok: false, error: "Save your company profile before requesting verification." },
        { status: 400 }
      );
    }

    await supabaseRest("employer_verification_requests", {
      method: "POST",
      useServiceRole,
      body: {
        company_id: companyId,
        submitted_by: session.id,
        trade_license_ref: tradeLicenseRef,
        corporate_email: corporateEmail,
        notes: notes || null,
        status: "pending",
      },
    });

    await supabaseRest(`companies?id=eq.${encodeURIComponent(companyId)}`, {
      method: "PATCH",
      useServiceRole,
      body: {
        verification_status: "pending",
        trade_license_ref: tradeLicenseRef,
        is_verified: false,
      },
    });

    await recordAuditLog({
      actorId: session.id,
      actorEmail: session.email,
      actorRole: session.role,
      action: "employer_verification_requested",
      entityType: "company",
      entityId: companyId,
    });

    return NextResponse.json({
      ok: true,
      message:
        "Verification request submitted to the Gulf Opportunities compliance desk. Your company will remain unverified until review is complete.",
    });
  }

  return NextResponse.json({ ok: false, error: "Unsupported employer action." }, { status: 400 });
}

export async function PATCH(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "Invalid origin." }, { status: 403 });
  }
  const { session, error } = await requireRole(["employer", "admin"]);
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

  const useServiceRole = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);
  const companies = await supabaseRest<Array<{ id: string }>>(
    `companies?select=id&owner_id=eq.${encodeURIComponent(session.id)}&limit=1`,
    { useServiceRole }
  );
  const companyId = companies.data?.[0]?.id;

  if (body.action === "update_application") {
    const appId = typeof body.applicationId === "string" ? body.applicationId : "";
    const status = typeof body.status === "string" ? body.status : "";
    if (!appId || !VALID_APP_STATUSES.has(status) || !companyId) {
      return NextResponse.json({ ok: false, error: "Invalid application status update." }, { status: 400 });
    }

    const { error: patchErr } = await supabaseRest(
      `applications?id=eq.${encodeURIComponent(appId)}&company_id=eq.${encodeURIComponent(companyId)}`,
      {
        method: "PATCH",
        useServiceRole,
        body: {
          status,
          employer_notes:
            typeof body.notes === "string" ? normalizeText(body.notes, 1000) : undefined,
          updated_at: new Date().toISOString(),
        },
      }
    );

    if (patchErr) {
      return NextResponse.json({ ok: false, error: patchErr }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  }

  if (body.action === "expire_job" || body.action === "update_job") {
    const jobId = typeof body.jobId === "string" ? body.jobId : "";
    if (!jobId) {
      return NextResponse.json({ ok: false, error: "jobId is required." }, { status: 400 });
    }

    const patchBody =
      body.action === "expire_job"
        ? { status: "expired", expires_at: new Date().toISOString() }
        : {
            ...(typeof body.title === "string" && body.title.trim().length >= 5
              ? { title: normalizeText(body.title, 140) }
              : {}),
            ...(typeof body.city === "string" && body.city.trim().length >= 2
              ? { city: normalizeText(body.city, 80) }
              : {}),
            ...(typeof body.salaryMin === "number" && body.salaryMin >= 0
              ? { salary_min: body.salaryMin }
              : {}),
            ...(typeof body.salaryMax === "number" && body.salaryMax >= 0
              ? { salary_max: body.salaryMax }
              : {}),
            ...(typeof body.expiresAt === "string" && !Number.isNaN(Date.parse(body.expiresAt))
              ? { expires_at: new Date(body.expiresAt).toISOString() }
              : {}),
          };

    const ownershipFilter = companyId
      ? `id=eq.${encodeURIComponent(jobId)}&or=(company_id.eq.${encodeURIComponent(companyId)},posted_by.eq.${encodeURIComponent(session.id)})`
      : `id=eq.${encodeURIComponent(jobId)}&posted_by=eq.${encodeURIComponent(session.id)}`;

    const { error: jobErr } = await supabaseRest(`jobs?${ownershipFilter}`, {
      method: "PATCH",
      useServiceRole,
      body: patchBody,
    });

    if (jobErr) {
      return NextResponse.json({ ok: false, error: jobErr }, { status: 500 });
    }
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ ok: false, error: "Unsupported patch action." }, { status: 400 });
}

export async function DELETE(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "Invalid origin." }, { status: 403 });
  }
  const { session, error } = await requireRole(["employer", "admin"]);
  if (!session) {
    return NextResponse.json({ ok: false, error }, { status: 401 });
  }
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ ok: false, error: "Supabase not configured." }, { status: 503 });
  }

  const jobId = request.nextUrl.searchParams.get("jobId")?.trim() || "";
  if (!jobId) {
    return NextResponse.json({ ok: false, error: "jobId required." }, { status: 400 });
  }

  const useServiceRole = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);
  const { error: delErr } = await supabaseRest(
    `jobs?id=eq.${encodeURIComponent(jobId)}&posted_by=eq.${encodeURIComponent(session.id)}`,
    { method: "DELETE", useServiceRole }
  );

  if (delErr) {
    return NextResponse.json({ ok: false, error: delErr }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
