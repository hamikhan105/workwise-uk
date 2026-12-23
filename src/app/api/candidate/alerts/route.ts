import { NextRequest, NextResponse } from "next/server";
import { requireRole } from "@/lib/auth";
import { isSupabaseConfigured, supabaseRest } from "@/lib/supabase";
import { verifySameOrigin } from "@/lib/security";
import { normalizeText } from "@/lib/validation";

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "Invalid origin." }, { status: 403 });
  }
  const { session, error } = await requireRole(["job_seeker", "admin"]);
  if (!session) {
    return NextResponse.json({ ok: false, error }, { status: 401 });
  }
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ ok: false, error: "Supabase not configured." }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  const keyword = normalizeText(typeof body.keyword === "string" ? body.keyword : "", 80) || null;
  const country =
    typeof body.country === "string" &&
    ["UAE", "Saudi Arabia", "Qatar", "Oman", "Kuwait", "Bahrain"].includes(body.country)
      ? body.country
      : null;
  const category = normalizeText(typeof body.category === "string" ? body.category : "", 60) || null;
  const frequency = body.frequency === "daily" ? "daily" : "weekly";

  if (!keyword && !country && !category) {
    return NextResponse.json(
      { ok: false, error: "Specify at least a keyword, country, or sector for your job alert." },
      { status: 400 }
    );
  }

  const { error: dbErr } = await supabaseRest("job_alerts", {
    method: "POST",
    useServiceRole: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY),
    body: {
      user_id: session.id,
      keyword,
      country,
      category,
      frequency,
      is_active: true,
    },
  });

  if (dbErr) {
    return NextResponse.json({ ok: false, error: dbErr }, { status: 500 });
  }

  return NextResponse.json({ ok: true, message: "Job alert saved." }, { status: 201 });
}

export async function DELETE(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "Invalid origin." }, { status: 403 });
  }
  const { session, error } = await requireRole(["job_seeker", "admin"]);
  if (!session) {
    return NextResponse.json({ ok: false, error }, { status: 401 });
  }
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ ok: false, error: "Supabase not configured." }, { status: 503 });
  }

  const id = request.nextUrl.searchParams.get("id")?.trim() || "";
  if (!id) {
    return NextResponse.json({ ok: false, error: "Alert id required." }, { status: 400 });
  }

  const { error: dbErr } = await supabaseRest(
    `job_alerts?id=eq.${encodeURIComponent(id)}&user_id=eq.${encodeURIComponent(session.id)}`,
    {
      method: "DELETE",
      useServiceRole: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY),
    }
  );

  if (dbErr) {
    return NextResponse.json({ ok: false, error: dbErr }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
