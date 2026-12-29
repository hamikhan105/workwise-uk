import { NextRequest, NextResponse } from "next/server";
import { requireRole } from "@/lib/auth";
import {
  checkRateLimit,
  getClientIp,
  validateUploadedFile,
  verifySameOrigin,
  type UploadKind,
} from "@/lib/security";
import { isSupabaseConfigured, supabaseRest } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "Invalid origin." }, { status: 403 });
  }
  const limit = checkRateLimit("file-upload", getClientIp(request), 10, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json({ ok: false, error: "Upload rate limit exceeded." }, { status: 429 });
  }

  const { session, error } = await requireRole(["job_seeker", "employer", "admin"]);
  if (!session) {
    return NextResponse.json({ ok: false, error }, { status: 401 });
  }

  const formData = await request.formData().catch(() => null);
  if (!formData) {
    return NextResponse.json({ ok: false, error: "Expected multipart form data." }, { status: 400 });
  }

  const kindRaw = formData.get("kind");
  const kind: UploadKind =
    kindRaw === "avatar" || kindRaw === "company_logo" ? kindRaw : "cv";

  if (kind === "company_logo" && session.role !== "employer" && session.role !== "admin") {
    return NextResponse.json({ ok: false, error: "Employer role required." }, { status: 403 });
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ ok: false, error: "No file provided." }, { status: 400 });
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  const validation = validateUploadedFile(kind, file.name, file.type, bytes);
  if (!validation.ok) {
    return NextResponse.json({ ok: false, error: validation.error }, { status: 400 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!isSupabaseConfigured() || !supabaseUrl || !serviceKey) {
    return NextResponse.json(
      {
        ok: false,
        requiresSetup: true,
        error:
          "File validated successfully, but secure cloud storage requires NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, and storage buckets ('candidate-cvs', 'profile-media') to be configured.",
      },
      { status: 503 }
    );
  }

  const bucket = kind === "cv" ? "candidate-cvs" : "profile-media";
  const storagePath = `${session.id}/${Date.now()}-${validation.safeName}`;

  // New Supabase sb_secret_ keys are API keys, not JWTs. They belong only
  // in the apikey header. Legacy service_role JWTs still need Authorization.
  const storageHeaders: Record<string, string> = {
    apikey: serviceKey,
    "Content-Type": file.type,
    "x-upsert": "true",
  };
  if (!serviceKey.startsWith("sb_")) {
    storageHeaders.Authorization = `Bearer ${serviceKey}`;
  }

  const uploadRes = await fetch(
    `${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/${bucket}/${storagePath}`,
    {
      method: "POST",
      headers: storageHeaders,
      body: bytes,
    }
  );

  if (!uploadRes.ok) {
    const errText = await uploadRes.text();
    return NextResponse.json(
      {
        ok: false,
        error: `Storage upload failed (${uploadRes.status}). Ensure bucket "${bucket}" exists in Supabase Storage. ${errText.slice(0, 120)}`,
      },
      { status: 502 }
    );
  }

  if (kind === "cv") {
    await supabaseRest("candidate_profiles", {
      method: "POST",
      useServiceRole: true,
      prefer: "resolution=merge-duplicates",
      body: {
        user_id: session.id,
        cv_storage_path: storagePath,
        cv_filename: validation.safeName,
        cv_mime_type: file.type,
        cv_size_bytes: bytes.byteLength,
        cv_uploaded_at: new Date().toISOString(),
      },
    });
  } else if (kind === "avatar") {
    const publicUrl = `${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/public/${bucket}/${storagePath}`;
    await supabaseRest("candidate_profiles", {
      method: "POST",
      useServiceRole: true,
      prefer: "resolution=merge-duplicates",
      body: { user_id: session.id, avatar_url: publicUrl },
    });
  } else if (kind === "company_logo" && session.companyId) {
    const publicUrl = `${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/public/${bucket}/${storagePath}`;
    await supabaseRest(`companies?id=eq.${encodeURIComponent(session.companyId)}`, {
      method: "PATCH",
      useServiceRole: true,
      body: { logo_url: publicUrl, updated_at: new Date().toISOString() },
    });
  }

  return NextResponse.json({
    ok: true,
    storagePath,
    fileName: validation.safeName,
    sizeBytes: bytes.byteLength,
  });
}
