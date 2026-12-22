import { describe, expect, it } from "vitest";
import {
  buildJobSearchHref,
  normalizeText,
  validateNewsletterInput,
} from "@/lib/validation";

describe("normalizeText", () => {
  it("trims whitespace, collapses internal spaces, and caps length", () => {
    expect(normalizeText("  HSE   Officer   Dubai  ")).toBe(
      "HSE Officer Dubai"
    );
    expect(normalizeText("a".repeat(200), 10)).toHaveLength(10);
  });
});

describe("buildJobSearchHref", () => {
  it("returns /jobs when all search parameters are empty", () => {
    expect(buildJobSearchHref("   ", "")).toBe("/jobs");
  });

  it("encodes keyword, country, and category cleanly", () => {
    expect(buildJobSearchHref(" HSE Officer ", "UAE", "health-safety")).toBe(
      "/jobs?q=HSE+Officer&country=UAE&category=health-safety"
    );
  });
});

describe("validateNewsletterInput", () => {
  it("accepts a valid email with explicit double opt-in consent", () => {
    const result = validateNewsletterInput({
      email: "  Engineer@Example.com ",
      consent: true,
      website: "",
    });
    expect(result.ok).toBe(true);
    expect(result.data).toEqual({
      email: "engineer@example.com",
      consent: true,
    });
  });

  it("rejects missing or invalid emails", () => {
    expect(validateNewsletterInput({ email: "", consent: true }).ok).toBe(false);
    expect(
      validateNewsletterInput({ email: "not-an-email", consent: true }).ok
    ).toBe(false);
  });

  it("rejects submissions without explicit consent", () => {
    const result = validateNewsletterInput({
      email: "user@example.com",
      consent: false,
    });
    expect(result.ok).toBe(false);
    expect(result.error).toContain("double opt-in");
  });

  it("rejects honeypot spam submissions", () => {
    const result = validateNewsletterInput({
      email: "bot@example.com",
      consent: true,
      website: "https://spam.example",
    });
    expect(result.ok).toBe(false);
  });
});
