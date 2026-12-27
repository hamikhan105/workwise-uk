import { NextRequest, NextResponse } from "next/server";
import { validateNewsletterInput } from "@/lib/validation";

export async function POST(request: NextRequest) {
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

  if (!validation.ok) {
    return NextResponse.json(
      { ok: false, error: validation.error ?? "Invalid input." },
      { status: 400 }
    );
  }

  // Do not claim a subscription was received until durable storage and a
  // real double-opt-in email delivery service are implemented and connected.
  return NextResponse.json(
    {
      ok: false,
      requiresSetup: true,
      error: "Newsletter sign-ups are temporarily paused. A secure subscriber database and confirmation-email service must be connected before subscriptions can be accepted.",
    },
    { status: 503 }
  );
}
