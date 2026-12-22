import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { validateNewsletterInput } from "@/lib/validation";
import { isSupabaseConfigured, supabaseRest } from "@/lib/supabase";

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = ipHits.get(ip);

  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }

  if (entry.count >= RATE_MAX_REQUESTS) {
    return false;
  }

  entry.count += 1;
  return true;
}

export async function POST(request: NextRequest) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const clientIp = forwardedFor ? forwardedFor.split(",")[0].trim() : "local";

  if (!checkRateLimit(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many subscription requests. Please wait a few minutes and try again.",
      },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const validation = validateNewsletterInput({
    email: typeof body.email === "string" ? body.email : "",
    consent: body.consent === true,
    website: typeof body.website === "string" ? body.website : "",
  });

  if (!validation.ok || !validation.data) {
    return NextResponse.json(
      { ok: false, error: validation.error ?? "Invalid input." },
      { status: 400 }
    );
  }

  const rawToken = crypto.randomBytes(24).toString("hex");
  const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");

  if (isSupabaseConfigured()) {
    await supabaseRest("newsletter_subscribers", {
      method: "POST",
      body: {
        email: validation.data.email,
        confirm_token_hash: tokenHash,
        status: "pending",
      },
    });
  }

  const smtpConfigured = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER);

  return NextResponse.json(
    {
      ok: true,
      status: "pending_confirmation",
      message: `We have registered ${validation.data.email} for weekly Gulf HSE updates. You can unsubscribe anytime at /newsletter/unsubscribe.`,
      note: smtpConfigured
        ? "Confirmation email queued."
        : `Preview mode: connect SMTP & Supabase in .env.local to send live double opt-in emails (ref: ${tokenHash.slice(0, 8)}).`,
    },
    { status: 202 }
  );
}
