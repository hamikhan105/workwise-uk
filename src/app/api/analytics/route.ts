import { NextRequest, NextResponse } from "next/server";
import { isSupabaseConfigured, supabaseRest } from "@/lib/supabase";

const ALLOWED_EVENTS = new Set([
  "page_view",
  "apply_click",
  "tool_use",
  "affiliate_click",
]);

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const eventType = typeof body.eventType === "string" ? body.eventType : "";
  if (!ALLOWED_EVENTS.has(eventType)) {
    return NextResponse.json({ ok: false, error: "Unsupported event type." }, { status: 400 });
  }

  const path = typeof body.path === "string" ? body.path.slice(0, 200) : "/";
  const entityType = typeof body.entityType === "string" ? body.entityType.slice(0, 40) : null;
  const entityId = typeof body.entityId === "string" ? body.entityId.slice(0, 120) : null;

  if (isSupabaseConfigured()) {
    await supabaseRest("analytics_events", {
      method: "POST",
      body: {
        event_type: eventType,
        entity_type: entityType,
        entity_id: entityId,
        path,
        metadata: typeof body.metadata === "object" && body.metadata ? body.metadata : {},
      },
    });
  }

  return NextResponse.json({ ok: true }, { status: 202 });
}
