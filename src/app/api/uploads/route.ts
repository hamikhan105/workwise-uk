import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  createSessionCookieValue,
  requireRole,
  SESSION_COOKIE_NAME,
  sessionCookieOptions,
  supabaseAuthCall,
  type SessionData,
} from "@/lib/auth";
import {
  checkRateLimit,
  getClientIp,
  validateUploadedFile,
  verifySameOrigin,
  type UploadKind,
} from "@/lib/security";
import { isSupabaseConfigured, supabaseRest } from "@/lib/supabase";

type RefreshedAuth = {
  access_token?: string;
  refresh_token?: string;
  user?: { id?: string };
};

function withRefreshedSession(
  response: NextResponse,
  session: SessionData,
  original: SessionData
): NextResponse {
  if (
    session.accessToken !== original.accessToken ||
    session.refreshToken !== original.refreshToken
  ) {
    response.cookies.set(
      SESSION_COOKIE_NAME,
      createSessionCookieValue({
        id: session.id,
        email: session.email,
        fullName: session.fullName,
        role: session.role,
        accessToken: session.accessToken,
        refreshToken: session.refreshToken,
        companyId: session.companyId,
      }),
      sessionCookieOptions()
    );
  }
  return response;
}

function storageObjectUrl(
  supabaseUrl: string,
  bucket: string,
  path: string
): string {
  const encodedPath = path.split("/").map(encodeURIComponent).join("/");
  return `${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/${bucket}/${encodedPath}`;
}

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

  // The signed app cookie alone is not a Supabase identity. Storage policies
  // require the real Supabase Auth JWT so ownership is enforced by Postgres.
  if (!session.accessToken) {
    return NextResponse.json(
      {
        ok: false,
        requiresLogin: true,
        error: "Please sign in with your Supabase account again before uploading.",
      },
      { status: 401 }
    );
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!isSupabaseConfigured() || !supabaseUrl || !publishableKey) {
    return NextResponse.json(
      { ok: false, requiresSetup: true, error: "Supabase is not configured for file uploads." },
      { status: 503 }
    );
  }

  const formData = await request.formData().catch(() => null);
  if (!formData) {
    return NextResponse.json(
      { ok: false, error: "Expected multipart form data." },
      { status: 400 }
    );
  }

  const kindRaw = formData.get("kind");
  const kind: UploadKind =
    kindRaw === "avatar" || kindRaw === "company_logo" ? kindRaw : "cv";

  if (kind === "company_logo" && session.role !== "employer" && session.role !== "admin") {
    return NextResponse.json({ ok: false, error: "Employer role required." }, { status: 403 });
  }

  if (kind === "company_logo" && !session.companyId && session.role !== "admin") {
    return NextResponse.json(
      { ok: false, error: "No employer company is linked to this account. Complete your company profile first." },
      { status: 409 }
    );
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

  const bucket = kind === "cv" ? "candidate-cvs" : "profile-media";
  const storagePath = `${session.id}/${Date.now()}-${randomUUID()}-${validation.safeName}`;
  let activeSession = session;
  let accessToken = session.accessToken;

  const uploadObject = (token: string) =>
    fetch(storageObjectUrl(supabaseUrl, bucket, storagePath), {
      method: "POST",
      headers: {
        apikey: publishableKey,
        Authorization: `Bearer ${token}`,
        "Content-Type": file.type,
      },
      body: bytes,
      cache: "no-store",
    });

  let uploadRes = await uploadObject(accessToken);

  // Supabase access tokens expire before the app's longer-lived session
  // cookie. Refresh once, then persist the rotated token pair in the cookie.
  if (uploadRes.status === 401 && activeSession.refreshToken) {
    const refreshed = await supabaseAuthCall<RefreshedAuth>(
      "token?grant_type=refresh_token",
      {
        method: "POST",
        body: { refresh_token: activeSession.refreshToken },
      }
    );

    if (
      !refreshed.error &&
      refreshed.data?.access_token &&
      (!refreshed.data.user?.id || refreshed.data.user.id === session.id)
    ) {
      activeSession = {
        ...session,
        accessToken: refreshed.data.access_token,
        refreshToken: refreshed.data.refresh_token ?? session.refreshToken,
      };
      accessToken = refreshed.data.access_token;
      uploadRes = await uploadObject(accessToken);
    }
  }

  if (!uploadRes.ok) {
    const errText = await uploadRes.text();
    const status = uploadRes.status === 401 || uploadRes.status === 403 ? 401 : 502;
    const response = NextResponse.json(
      {
        ok: false,
        requiresLogin: status === 401,
        error:
          status === 401
            ? "Your Supabase session expired or does not have permission to upload. Please sign in again."
            : `Storage upload failed (${uploadRes.status}). ${errText.slice(0, 160)}`,
      },
      { status }
    );
    return withRefreshedSession(response, activeSession, session);
  }

  let metadataResult: { error: string | null } = { error: null };

  if (kind === "cv") {
    metadataResult = await supabaseRest("candidate_profiles?on_conflict=user_id", {
      method: "POST",
      accessToken,
      prefer: "resolution=merge-duplicates,return=minimal",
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
    metadataResult = await supabaseRest("candidate_profiles?on_conflict=user_id", {
      method: "POST",
      accessToken,
      prefer: "resolution=merge-duplicates,return=minimal",
      body: { user_id: session.id, avatar_url: publicUrl },
    });
  } else if (kind === "company_logo" && session.companyId) {
    const publicUrl = `${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/public/${bucket}/${storagePath}`;
    metadataResult = await supabaseRest(
      `companies?id=eq.${encodeURIComponent(session.companyId)}`,
      {
        method: "PATCH",
        accessToken,
        prefer: "return=minimal",
        body: { logo_url: publicUrl, updated_at: new Date().toISOString() },
      }
    );
  }

  if (metadataResult.error) {
    // Do not leave an unreferenced CV/image behind when its profile update fails.
    await fetch(storageObjectUrl(supabaseUrl, bucket, storagePath), {
      method: "DELETE",
      headers: {
        apikey: publishableKey,
        Authorization: `Bearer ${accessToken}`,
      },
      cache: "no-store",
    }).catch(() => undefined);

    const response = NextResponse.json(
      { ok: false, error: "File uploaded but profile details could not be saved. Please retry." },
      { status: 502 }
    );
    return withRefreshedSession(response, activeSession, session);
  }

  const response = NextResponse.json({
    ok: true,
    storagePath,
    fileName: validation.safeName,
    sizeBytes: bytes.byteLength,
    bucket,
  });
  return withRefreshedSession(response, activeSession, session);
}
