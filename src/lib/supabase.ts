/**
 * Lightweight zero-dependency Supabase REST helper.
 * Works immediately without extra npm packages when NEXT_PUBLIC_SUPABASE_URL
 * and NEXT_PUBLIC_SUPABASE_ANON_KEY are configured in `.env.local`.
 * Never exposes SUPABASE_SERVICE_ROLE_KEY to browser code.
 */

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

interface SupabaseRestOptions {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
  useServiceRole?: boolean;
  prefer?: string;
}

export async function supabaseRest<T>(
  pathWithQuery: string,
  options: SupabaseRestOptions = {}
): Promise<{ data: T | null; error: string | null }> {
  const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!baseUrl || !anonKey) {
    return { data: null, error: "Supabase not configured" };
  }

  let apiKey = anonKey;
  if (options.useServiceRole) {
    if (typeof window !== "undefined") {
      throw new Error("SUPABASE_SERVICE_ROLE_KEY must never be accessed client-side.");
    }
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!serviceKey) {
      return { data: null, error: "Service role key not configured" };
    }
    apiKey = serviceKey;
  }

  const headers: Record<string, string> = {
    apikey: apiKey,
    "Content-Type": "application/json",
  };

  // New Supabase sb_publishable_ / sb_secret_ keys are API keys, not JWTs.
  // Send them only in the apikey header. Legacy anon/service_role keys are JWTs
  // and retain the Authorization header for backwards compatibility.
  if (!apiKey.startsWith("sb_")) {
    headers.Authorization = `Bearer ${apiKey}`;
  }

  if (options.prefer) {
    headers.Prefer = options.prefer;
  }

  try {
    const normalizedBaseUrl = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;
    const response = await fetch(`${normalizedBaseUrl}/rest/v1/${pathWithQuery}`, {
      method: options.method ?? "GET",
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      cache: "no-store",
    });

    if (!response.ok) {
      const text = await response.text();
      return { data: null, error: `Supabase HTTP ${response.status}: ${text.slice(0, 200)}` };
    }

    if (response.status === 204) {
      return { data: null, error: null };
    }

    const data = (await response.json()) as T;
    return { data, error: null };
  } catch (err) {
    return {
      data: null,
      error: err instanceof Error ? err.message : "Network error communicating with Supabase",
    };
  }
}
