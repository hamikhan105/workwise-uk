import { NextRequest, NextResponse } from "next/server";
import { validateContactInput } from "@/lib/validation";
import { isSupabaseConfigured, supabaseRest } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  const check = validateContactInput({
    name: typeof body.name === "string" ? body.name : "",
    email: typeof body.email === "string" ? body.email : "",
    subject: typeof body.subject === "string" ? body.subject : "",
    message: typeof body.message === "string" ? body.message : "",
    type:
      body.type === "write_for_us" ||
      body.type === "service_inquiry" ||
      body.type === "data_deletion"
        ? body.type
        : "contact",
    website: typeof body.website === "string" ? body.website : "",
  });

  if (!check.ok || !check.data) {
    return NextResponse.json({ ok: false, error: check.error }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        requiresSetup: true,
        error: "The contact form is temporarily unavailable because secure message storage is not connected. Please contact us using the email addresses shown on this page.",
      },
      { status: 503 }
    );
  }

  const { error } = await supabaseRest("contact_messages", {
    method: "POST",
    body: check.data,
  });

  if (error) {
    return NextResponse.json(
      { ok: false, error: "We could not save your message. Please email our support desk instead." },
      { status: 503 }
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Your message has been securely saved for review by the Gulf Opportunities team.",
  }, { status: 201 });
}
