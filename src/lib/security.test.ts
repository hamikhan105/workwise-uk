import { describe, expect, it } from "vitest";
import {
  checkRateLimit,
  sanitizeFilename,
  signSessionPayload,
  validateUploadedFile,
  verifySessionPayload,
} from "./security";

describe("Security Helpers", () => {
  it("signs and verifies session payloads and rejects tampered tokens", () => {
    const token = signSessionPayload({ id: "u1", role: "job_seeker", exp: Date.now() + 60000 });
    const verified = verifySessionPayload<{ id: string; role: string }>(token);
    expect(verified?.id).toBe("u1");
    expect(verified?.role).toBe("job_seeker");

    const tampered = `${token.slice(0, -4)}xxxx`;
    expect(verifySessionPayload(tampered)).toBeNull();
  });

  it("validates PDF magic bytes and rejects spoofed extensions", () => {
    const validPdf = new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34]);
    const okRes = validateUploadedFile("cv", "resume.pdf", "application/pdf", validPdf);
    expect(okRes.ok).toBe(true);

    const fakePdf = new Uint8Array([0x3c, 0x73, 0x63, 0x72, 0x69, 0x70, 0x74]);
    const badRes = validateUploadedFile("cv", "evil.pdf", "application/pdf", fakePdf);
    expect(badRes.ok).toBe(false);
  });

  it("sanitizes path traversal characters from uploaded filenames", () => {
    expect(sanitizeFilename("../../etc/passwd.pdf")).toBe("passwd.pdf");
  });

  it("enforces sliding-window rate limits per namespace and IP", () => {
    const ns = `test-${Date.now()}`;
    expect(checkRateLimit(ns, "1.2.3.4", 2, 60000).allowed).toBe(true);
    expect(checkRateLimit(ns, "1.2.3.4", 2, 60000).allowed).toBe(true);
    expect(checkRateLimit(ns, "1.2.3.4", 2, 60000).allowed).toBe(false);
  });
});
