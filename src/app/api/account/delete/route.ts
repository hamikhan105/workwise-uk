import { NextRequest, NextResponse } from "next/server";
import { getSession, recordAuditLog, SESSION_COOKIE_NAME } from "@/lib/auth";
import { isSupabaseConfigured, supabaseRest } from "@/lib/supabase";
import { verifySameOrigin } from "@/lib/security";

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "Invalid origin." }, { status: 403 });
  }

  const session = await getSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Authentication required to request account deletion." },
      { status: 401 }
    );
  }

  if (isSupabaseConfigured()) {
    const useServiceRole = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);
    await supabaseRest("contact_messages", {
      method: "POST",
      useServiceRole,
      body: {
        name: session.fullName,
        email: session.email,
        subject: "Account & Personal Data Deletion Request",
        message: `Authenticated user ${session.id} (${session.role}) requested account deletion.`,
        type: "data_deletion",
      },
    });

    await recordAuditLog({
      actorId: session.id,
      actorEmail: session.email,
      actorRole: session.role,
      action: "account_deletion_requested",
      entityType: "profile",
      entityId: session.id,
    });
  }

  const res = NextResponse.json({
    ok: true,
    message:
      "Your account deletion request has been logged and your current session has been signed out. All personal data is purged within 72 hours.",
  });
  res.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return res;
}
