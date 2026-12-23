import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { isSupabaseConfigured, supabaseRest } from "@/lib/supabase";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Sign in to export your data." }, { status: 401 });
  }

  const uid = encodeURIComponent(session.id);
  const useServiceRole = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);

  let dataBundle: Record<string, unknown> = {
    exportedAt: new Date().toISOString(),
    account: {
      id: session.id,
      email: session.email,
      fullName: session.fullName,
      role: session.role,
    },
  };

  if (isSupabaseConfigured()) {
    const [profileRes, savedRes, appsRes, alertsRes] = await Promise.all([
      supabaseRest(`candidate_profiles?select=*&user_id=eq.${uid}`, { useServiceRole }),
      supabaseRest(`candidate_saved_jobs?select=*&user_id=eq.${uid}`, { useServiceRole }),
      supabaseRest(`applications?select=*&candidate_id=eq.${uid}`, { useServiceRole }),
      supabaseRest(`job_alerts?select=*&user_id=eq.${uid}`, { useServiceRole }),
    ]);

    dataBundle = {
      ...dataBundle,
      candidateProfile: profileRes.data ?? [],
      savedJobs: savedRes.data ?? [],
      applications: appsRes.data ?? [],
      jobAlerts: alertsRes.data ?? [],
    };
  }

  return new NextResponse(JSON.stringify(dataBundle, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": `attachment; filename="gulf-opportunities-data-export.json"`,
    },
  });
}
