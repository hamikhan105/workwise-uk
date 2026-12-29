import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, getClientIp, verifySameOrigin } from "@/lib/security";
import { isSupabaseConfigured, supabaseRest } from "@/lib/supabase";
import {
  createSessionCookieValue,
  recordAuditLog,
  SESSION_COOKIE_NAME,
  sessionCookieOptions,
  supabaseAuthCall,
  type UserRole,
} from "@/lib/auth";

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "Invalid request origin." }, { status: 403 });
  }

  const ip = getClientIp(request);
  const limit = checkRateLimit("auth-login", ip, 12, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many sign-in attempts. Please wait a few minutes." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  // Optional break-glass admin access key login (server-verified timing-safe)
  if (typeof body.adminAccessKey === "string" && body.adminAccessKey.trim().length > 0) {
    const expectedKey = process.env.ADMIN_ACCESS_KEY;
    if (!expectedKey) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "ADMIN_ACCESS_KEY is not configured on the server. Configure Supabase Auth with an admin profile or set ADMIN_ACCESS_KEY in environment variables.",
        },
        { status: 503 }
      );
    }
    const provided = Buffer.from(body.adminAccessKey.trim());
    const expected = Buffer.from(expectedKey);
    if (
      provided.length !== expected.length ||
      !crypto.timingSafeEqual(provided, expected)
    ) {
      return NextResponse.json({ ok: false, error: "Invalid admin access key." }, { status: 401 });
    }

    const adminUser = {
      id: "admin-key-session",
      email: "admin@gulfopportunities.com",
      fullName: "Platform Administrator",
      role: "admin" as UserRole,
    };

    await recordAuditLog({
      actorEmail: adminUser.email,
      actorRole: "admin",
      action: "admin_key_login",
      entityType: "session",
    });

    const res = NextResponse.json({ ok: true, user: adminUser });
    res.cookies.set(
      SESSION_COOKIE_NAME,
      createSessionCookieValue(adminUser),
      sessionCookieOptions()
    );
    return res;
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!email || !password) {
    return NextResponse.json(
      { ok: false, error: "Email and password are required." },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        requiresSetup: true,
        error:
          "Supabase Auth is not connected yet. Configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in Vercel / .env.local to enable live sign-in.",
      },
      { status: 503 }
    );
  }

  const { data, error, status } = await supabaseAuthCall<{
    access_token: string;
    refresh_token?: string;
    user: {
      id: string;
      email?: string;
      user_metadata?: { full_name?: string; role?: string };
    };
  }>("token?grant_type=password", {
    method: "POST",
    body: { email, password },
  });

  if (error || !data?.access_token || !data?.user?.id) {
    return NextResponse.json(
      { ok: false, error: error || "Invalid email or password." },
      { status: status === 400 ? 401 : status }
    );
  }

  // Fetch authoritative role from public.profiles (never trust client-sent role)
  let role: UserRole =
    data.user.user_metadata?.role === "employer" ? "employer" : "job_seeker";
  let fullName = data.user.user_metadata?.full_name || email.split("@")[0] || "Member";

  const { data: profiles } = await supabaseRest<
    Array<{ role?: UserRole; full_name?: string | null }>
  >(`profiles?select=role,full_name&id=eq.${encodeURIComponent(data.user.id)}&limit=1`, {
    accessToken: data.access_token,
  });

  if (Array.isArray(profiles) && profiles[0]) {
    if (
      profiles[0].role === "admin" ||
      profiles[0].role === "employer" ||
      profiles[0].role === "job_seeker"
    ) {
      role = profiles[0].role;
    }
    if (profiles[0].full_name) {
      fullName = profiles[0].full_name;
    }
  }

  let companyId: string | null = null;
  if (role === "employer") {
    const { data: companies } = await supabaseRest<Array<{ id: string }>>(
      `companies?select=id&owner_id=eq.${encodeURIComponent(data.user.id)}&limit=1`,
      { accessToken: data.access_token }
    );
    companyId = companies?.[0]?.id ?? null;
  }

  const sessionPayload = {
    id: data.user.id,
    email: data.user.email || email,
    fullName,
    role,
    accessToken: data.access_token,
    refreshToken: data.refresh_token,
    companyId,
  };

  const res = NextResponse.json({
    ok: true,
    user: {
      id: sessionPayload.id,
      email: sessionPayload.email,
      fullName: sessionPayload.fullName,
      role: sessionPayload.role,
    },
  });
  res.cookies.set(
    SESSION_COOKIE_NAME,
    createSessionCookieValue(sessionPayload),
    sessionCookieOptions()
  );
  return res;
}
