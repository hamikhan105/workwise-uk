import crypto from "crypto";
import type { NextRequest } from "next/server";

interface RateBucket {
  count: number;
  resetAt: number;
}

const rateBuckets = new Map<string, RateBucket>();

export function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "local";
}

export function checkRateLimit(
  namespace: string,
  ip: string,
  maxRequests = 15,
  windowMs = 10 * 60 * 1000
): { allowed: boolean; retryAfterSec: number } {
  const key = `${namespace}:${ip}`;
  const now = Date.now();
  const current = rateBuckets.get(key);

  if (!current || now >= current.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (current.count >= maxRequests) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }

  current.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

/**
 * Basic CSRF / Origin validation for browser-initiated mutating requests.
 * Rejects cross-site POST/PATCH/DELETE calls where Origin does not match Host.
 */
export function verifySameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // Non-browser clients or same-origin navigation without Origin header

  const host = request.headers.get("host");
  if (!host) return true;

  try {
    const parsedOrigin = new URL(origin);
    return parsedOrigin.host.toLowerCase() === host.toLowerCase();
  } catch {
    return false;
  }
}

export type UploadKind = "cv" | "avatar" | "company_logo";

const ALLOWED_UPLOADS: Record<
  UploadKind,
  { maxBytes: number; mimes: string[]; extensions: string[] }
> = {
  cv: {
    maxBytes: 5 * 1024 * 1024, // 5 MB
    mimes: [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ],
    extensions: [".pdf", ".docx"],
  },
  avatar: {
    maxBytes: 2 * 1024 * 1024, // 2 MB
    mimes: ["image/jpeg", "image/png", "image/webp"],
    extensions: [".jpg", ".jpeg", ".png", ".webp"],
  },
  company_logo: {
    maxBytes: 2 * 1024 * 1024, // 2 MB
    mimes: ["image/jpeg", "image/png", "image/webp"],
    extensions: [".jpg", ".jpeg", ".png", ".webp"],
  },
};

export function sanitizeFilename(name: string): string {
  const base = name.split(/[/\\]/).pop() || "upload";
  return base.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 100);
}

/**
 * Validates file type, extension, size, and binary magic header to block spoofed uploads.
 */
export function validateUploadedFile(
  kind: UploadKind,
  fileName: string,
  mimeType: string,
  buffer: Uint8Array
): { ok: true; safeName: string } | { ok: false; error: string } {
  const rules = ALLOWED_UPLOADS[kind];
  if (!buffer || buffer.byteLength === 0) {
    return { ok: false, error: "Uploaded file is empty." };
  }
  if (buffer.byteLength > rules.maxBytes) {
    const mb = Math.round(rules.maxBytes / (1024 * 1024));
    return { ok: false, error: `File exceeds the ${mb} MB maximum limit.` };
  }

  const safeName = sanitizeFilename(fileName);
  const lower = safeName.toLowerCase();
  const hasAllowedExt = rules.extensions.some((ext) => lower.endsWith(ext));
  if (!hasAllowedExt || !rules.mimes.includes(mimeType)) {
    return {
      ok: false,
      error:
        kind === "cv"
          ? "Only PDF (.pdf) and Word (.docx) CVs are accepted."
          : "Only JPG, PNG, or WebP images are accepted.",
    };
  }

  // Magic-byte verification
  const b0 = buffer[0];
  const b1 = buffer[1];
  const b2 = buffer[2];
  const b3 = buffer[3];

  if (mimeType === "application/pdf") {
    // %PDF
    if (!(b0 === 0x25 && b1 === 0x50 && b2 === 0x44 && b3 === 0x46)) {
      return { ok: false, error: "File contents do not match a valid PDF document." };
    }
  } else if (
    mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    // ZIP/OOXML PK\x03\x04
    if (!(b0 === 0x50 && b1 === 0x4b && b2 === 0x03 && b3 === 0x04)) {
      return { ok: false, error: "File contents do not match a valid DOCX document." };
    }
  } else if (mimeType === "image/png") {
    if (!(b0 === 0x89 && b1 === 0x50 && b2 === 0x4e && b3 === 0x47)) {
      return { ok: false, error: "Invalid PNG image signature." };
    }
  } else if (mimeType === "image/jpeg") {
    if (!(b0 === 0xff && b1 === 0xd8 && b2 === 0xff)) {
      return { ok: false, error: "Invalid JPEG image signature." };
    }
  } else if (mimeType === "image/webp") {
    // RIFF....WEBP
    if (!(b0 === 0x52 && b1 === 0x49 && b2 === 0x46 && b3 === 0x46)) {
      return { ok: false, error: "Invalid WebP image signature." };
    }
  }

  return { ok: true, safeName };
}

// Keep one random fallback per process so local/test sessions can be
// verified after signing. This value is never accepted in production.
const DEVELOPMENT_SESSION_SECRET = `gulf-opportunities-local-${crypto.randomBytes(32).toString("hex")}`;

function getSigningSecret(): string {
  const secret = process.env.AUTH_SESSION_SECRET;

  if (secret && secret.length >= 32) {
    return secret;
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "AUTH_SESSION_SECRET must be configured with at least 32 characters in production."
    );
  }

  return DEVELOPMENT_SESSION_SECRET;
}

export function signSessionPayload(payload: object): string {
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionPayload<T>(token: string | undefined): T | null {
  if (!token || !token.includes(".")) return null;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;

  const expected = crypto
    .createHmac("sha256", getSigningSecret())
    .update(encoded)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;

  try {
    return JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as T;
  } catch {
    return null;
  }
}
