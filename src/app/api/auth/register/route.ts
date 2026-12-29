import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, getClientIp, verifySameOrigin } from "@/lib/security";
import { normalizeText } from "@/lib/validation";
import { isSupabaseConfigured, supabaseRest } from "@/lib/supabase";
import {
  createSessionCookieValue,
  SESSION_COOKIE_NAME,
  sessionCookieOptions,
  supabaseAuthCall,
  type UserRole,
} from "@/lib/auth";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "Invalid request origin." }, { status: 403 });
  }

  const ip = getClientIp(request);
  const limit = checkRateLimit("auth-register", ip, 8, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many registration attempts. Please try again shortly." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";
  const fullName = normalizeText(typeof body.fullName === "string" ? body.fullName : "", 120);
  const companyName = normalizeText(typeof body.companyName === "string" ? body.companyName : "", 140);
  // Self-registration is strictly restricted to job_seeker or employer (never admin!)
  const role: UserRole = body.role === "employer" ? "employer" : "job_seeker";

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }
  if (password.length < 8) {
    return NextResponse.json(
      { ok: false, error: "Password must be at least 8 characters long." },
      { status: 400 }
    );
  }
  if (fullName.length < 2) {
    return NextResponse.json({ ok: false, error: "Please enter your full name." }, { status: 400 });
  }
  if (role === "employer" && companyName.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Employer registration requires a company name." },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        requiresSetup: true,
        error:
          "Live account registration requires NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to be configured on the server. No fake account was created.",
      },
      { status: 503 }
    );
  }

  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://workwise-uk.vercel.app"
  ).replace(/\/$/, "");

  const { data, error, status } = await supabaseAuthCall<{
    user?: { id: string; email?: string };
    access_token?: string;
    refresh_token?: string;
    id?: string;
  }>("signup", {
    method: "POST",
    body: {
      email,
      password,
      data: {
        full_name: fullName,
        role,
        company_name: role === "employer" ? companyName : null,
      },
      options: {
        emailRedirectTo: `${siteUrl}/login`,
      },
    },
  });

  if (error) {
    return NextResponse.json({ ok: false, error }, { status: status >= 400 ? status : 400 });
  }

  const userId = data?.user?.id ?? data?.id;
  const canWriteWithService = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);

  if (userId && canWriteWithService) {
    await supabaseRest("profiles", {
      method: "POST",
      useServiceRole: true,
      prefer: "resolution=merge-duplicates",
      body: {
        id: userId,
        email,
        full_name: fullName,
        role,
        company_name: role === "employer" ? companyName : null,
      },
    });

    if (role === "job_seeker") {
      await supabaseRest("candidate_profiles", {
        method: "POST",
        useServiceRole: true,
        prefer: "resolution=merge-duplicates",
        body: { user_id: userId },
      });
    } else if (role === "employer") {
      const slug = `${companyName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
        .slice(0, 50)}-${userId.slice(0, 6)}`;
      await supabaseRest("companies", {
        method: "POST",
        useServiceRole: true,
        prefer: "resolution=merge-duplicates",
        body: {
          owner_id: userId,
          name: companyName,
          slug,
          corporate_email: email,
          is_verified: false,
          verification_status: "unverified",
        },
      });
    }
  }

  const response = NextResponse.json(
    {
      ok: true,
      requiresEmailVerification: !data?.access_token,
      user: userId ? { id: userId, email, fullName, role } : null,
      message: data?.access_token
        ? "Account created and signed in."
        : "Account created! Please verify your email address via the confirmation link sent to your inbox before signing in.",
    },
    { status: 201 }
  );

  if (data?.access_token && userId) {
    const cookieVal = createSessionCookieValue({
      id: userId,
      email,
      fullName,
      role,
      accessToken: data.access_token,
      refreshToken: data.refresh_token,
    });
    response.cookies.set(SESSION_COOKIE_NAME, cookieVal, sessionCookieOptions());
  }

  return response;
}
