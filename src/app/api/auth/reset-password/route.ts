import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, getClientIp, verifySameOrigin } from "@/lib/security";
import { isSupabaseConfigured } from "@/lib/supabase";
import { supabaseAuthCall } from "@/lib/auth";

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "Invalid origin." }, { status: 403 });
  }

  const limit = checkRateLimit("auth-reset", getClientIp(request), 5, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many reset requests. Please try again later." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!email || !email.includes("@")) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Password reset requires Supabase Auth credentials (NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY).",
      },
      { status: 503 }
    );
  }

  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://workwise-uk.vercel.app"
  ).replace(/\/$/, "");

  await supabaseAuthCall("recover", {
    method: "POST",
    body: {
      email,
      redirect_to: `${siteUrl}/login?mode=reset`,
    },
  });

  // Always return neutral response to prevent account enumeration
  return NextResponse.json({
    ok: true,
    message:
      "If an account exists for that email address, a password reset link has been sent.",
  });
}
