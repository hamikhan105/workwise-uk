import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, getClientIp, verifySameOrigin } from "@/lib/security";
import { isSupabaseConfigured, supabaseRest } from "@/lib/supabase";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "Invalid origin." }, { status: 403 });
  }

  const limit = checkRateLimit("newsletter-unsub", getClientIp(request), 10, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json({ ok: false, error: "Rate limit exceeded." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }

  if (isSupabaseConfigured()) {
    await supabaseRest(
      `newsletter_subscribers?email=eq.${encodeURIComponent(email)}`,
      {
        method: "PATCH",
        useServiceRole: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY),
        body: {
          status: "unsubscribed",
          unsubscribed_at: new Date().toISOString(),
        },
      }
    );
  }

  return NextResponse.json({
    ok: true,
    message: `${email} has been unsubscribed from Gulf Opportunities updates.`,
  });
}
