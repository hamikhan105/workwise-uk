import { NextRequest, NextResponse } from "next/server";
import { normalizeText } from "@/lib/validation";
import { isSupabaseConfigured, supabaseRest } from "@/lib/supabase";

const VALID_REASONS = new Set(["scam_fee", "expired", "duplicate", "misleading", "other"]);

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  const jobSlug = normalizeText(typeof body.jobSlug === "string" ? body.jobSlug : "", 120);
  const reason = typeof body.reason === "string" && VALID_REASONS.has(body.reason) ? body.reason : "other";
  const details = normalizeText(typeof body.details === "string" ? body.details : "", 1000);
  const reporterEmail = normalizeText(typeof body.reporterEmail === "string" ? body.reporterEmail : "", 160);

  if (!jobSlug || details.length < 5) {
    return NextResponse.json(
      { ok: false, error: "Please include brief details so our moderation team can act." },
      { status: 400 }
    );
  }

  if (isSupabaseConfigured()) {
    await supabaseRest("job_reports", {
      method: "POST",
      body: {
        job_slug: jobSlug,
        reason,
        details,
        reporter_email: reporterEmail || null,
      },
    });
  }

  return NextResponse.json({
    ok: true,
    message: "Thank you. Your report has been logged for urgent moderation review.",
  });
}
