import { cookies } from "next/headers";
import { isSupabaseConfigured, supabaseRest } from "@/lib/supabase";
import { signSessionPayload, verifySessionPayload } from "@/lib/security";

export type UserRole = "job_seeker" | "employer" | "admin";

export interface SessionData {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  accessToken?: string;
  refreshToken?: string;
  companyId?: string | null;
  exp: number;
}

export const SESSION_COOKIE_NAME = "go_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export function createSessionCookieValue(user: Omit<SessionData, "exp">): string {
  return signSessionPayload({
    ...user,
    exp: Date.now() + SESSION_TTL_MS,
  });
}

export async function getSession(): Promise<SessionData | null> {
  const store = await cookies();
  const raw = store.get(SESSION_COOKIE_NAME)?.value;
  const parsed = verifySessionPayload<SessionData>(raw);
  if (!parsed) return null;
  if (typeof parsed.exp !== "number" || parsed.exp < Date.now()) {
    return null;
  }
  return parsed;
}

export async function requireRole(
  allowedRoles: UserRole[]
): Promise<{ session: SessionData | null; error: string | null }> {
  const session = await getSession();
  if (!session) {
    return { session: null, error: "Authentication required. Please sign in." };
  }
  if (!allowedRoles.includes(session.role)) {
    return {
      session: null,
      error: "You do not have permission to perform this action.",
    };
  }
  return { session, error: null };
}

export async function supabaseAuthCall<T>(
  endpoint: string,
  options: {
    method?: "GET" | "POST" | "PUT";
    body?: unknown;
    accessToken?: string;
  } = {}
): Promise<{ data: T | null; error: string | null; status: number }> {
  const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!baseUrl || !anonKey) {
    return {
      data: null,
      error:
        "Supabase Auth is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to your environment variables.",
      status: 503,
    };
  }

  const headers: Record<string, string> = {
    apikey: anonKey,
    "Content-Type": "application/json",
  };
  if (options.accessToken) {
    headers.Authorization = `Bearer ${options.accessToken}`;
  }

  try {
    const res = await fetch(`${baseUrl.replace(/\/$/, "")}/auth/v1/${endpoint}`, {
      method: options.method ?? "POST",
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      cache: "no-store",
    });

    const json = (await res.json().catch(() => null)) as Record<string, unknown> | null;
    if (!res.ok) {
      const msg =
        (typeof json?.msg === "string" && json.msg) ||
        (typeof json?.error_description === "string" && json.error_description) ||
        (typeof json?.error === "string" && json.error) ||
        `Authentication request failed (HTTP ${res.status}).`;
      return { data: null, error: msg, status: res.status };
    }

    return { data: json as T, error: null, status: res.status };
  } catch (err) {
    return {
      data: null,
      error: err instanceof Error ? err.message : "Network error contacting Supabase Auth.",
      status: 502,
    };
  }
}

export async function recordAuditLog(entry: {
  actorId?: string | null;
  actorEmail?: string | null;
  actorRole: string;
  action: string;
  entityType: string;
  entityId?: string | null;
  metadata?: Record<string, unknown>;
}): Promise<void> {
  if (!isSupabaseConfigured()) return;
  await supabaseRest("audit_logs", {
    method: "POST",
    useServiceRole: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY),
    body: {
      actor_id: entry.actorId ?? null,
      actor_email: entry.actorEmail ?? null,
      actor_role: entry.actorRole,
      action: entry.action,
      entity_type: entry.entityType,
      entity_id: entry.entityId ?? null,
      metadata: entry.metadata ?? {},
    },
  });
}

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 7 * 24 * 60 * 60,
  };
}
