/**
 * Lightweight zero-dependency Supabase REST helper.
 * Uses a publishable/anon key for project identification and an optional
 * signed-in user's access token for row-level security.
 * Privileged service-role access remains server-only and optional.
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
  accessToken?: string;
  prefer?: string;
  /** Cache only explicitly selected public GET requests. */
  nextRevalidate?: number;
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

  if (options.accessToken) {
    headers.Authorization = `Bearer ${options.accessToken}`;
  } else if (!apiKey.startsWith("sb_")) {
    headers.Authorization = `Bearer ${apiKey}`;
  }

  if (options.prefer) {
    headers.Prefer = options.prefer;
  }

  try {
    const normalizedBaseUrl = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;
    const method = options.method ?? "GET";
    const cachePublicGet =
      method === "GET" &&
      typeof options.nextRevalidate === "number" &&
      !options.accessToken &&
      !options.useServiceRole;

    const response = await fetch(
      `${normalizedBaseUrl}/rest/v1/${pathWithQuery}`,
      {
        method,
        headers,
        body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
        ...(cachePublicGet
          ? { next: { revalidate: options.nextRevalidate } }
          : { cache: "no-store" as const }),
      }
    );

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
