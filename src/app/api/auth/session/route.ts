import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase";

export async function GET() {
  const session = await getSession();
  return NextResponse.json({
    ok: true,
    supabaseConfigured: isSupabaseConfigured(),
    user: session
      ? {
          id: session.id,
          email: session.email,
          fullName: session.fullName,
          role: session.role,
          companyId: session.companyId ?? null,
        }
      : null,
  });
}
