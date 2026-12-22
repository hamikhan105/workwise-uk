"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, Mail } from "lucide-react";
import { validateNewsletterInput } from "@/lib/validation";
import { Button } from "@/components/ui/button";

type SubmitStatus =
  | { state: "idle" }
  | { state: "loading" }
  | { state: "success"; message: string; note?: string }
  | { state: "error"; message: string };

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // Honeypot
  const [status, setStatus] = useState<SubmitStatus>({ state: "idle" });

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const check = validateNewsletterInput({ email, consent, website });
    if (!check.ok) {
      setStatus({ state: "error", message: check.error ?? "Please check your details." });
      return;
    }

    setStatus({ state: "loading" });

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: check.data?.email, consent: true, website }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        note?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        setStatus({
          state: "error",
          message: payload.error ?? "Could not process your subscription. Please try again.",
        });
        return;
      }

      setStatus({
        state: "success",
        message:
          payload.message ??
          "Subscription recorded. Every newsletter includes a one-click unsubscribe link.",
        note: payload.note,
      });
      setEmail("");
      setConsent(false);
    } catch {
      setStatus({
        state: "error",
        message: "Network error while submitting your request. Please try again shortly.",
      });
    }
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="bg-surface/40 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-md border border-hairline/20 bg-canvas p-6 sm:p-10">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-sand-ink dark:text-sand">
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Weekly GCC HSE Brief</span>
          </div>

          <h2
            id="newsletter-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            New Gulf HSE roles &amp; safety updates,{" "}
            <em className="font-serif font-normal italic text-sand-ink dark:text-sand">
              zero spam.
            </em>
          </h2>

          <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
            Receive verified UAE, Saudi, Qatar, Oman, Kuwait, and Bahrain HSE job alerts and new calculator releases. One-click{" "}
            <Link href="/newsletter/unsubscribe" className="text-electric underline underline-offset-2">
              unsubscribe
            </Link>{" "}
            anytime.
          </p>

          {status.state === "success" ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 rounded-md border border-emerald-500/35 bg-emerald-500/10 p-5"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500"
                  aria-hidden="true"
                />
                <div className="space-y-1.5 text-sm">
                  <p className="font-semibold text-ink">Subscription received</p>
                  <p className="text-ink-muted">{status.message}</p>
                  {status.note ? (
                    <p className="font-mono text-xs text-ink-subtle">{status.note}</p>
                  ) : null}
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="hidden" aria-hidden="true">
                <label htmlFor="newsletter-website">Leave this blank</label>
                <input
                  id="newsletter-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="flex-1">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={status.state === "loading"}
                    placeholder="you@example.com"
                    className="h-11 w-full rounded-md border border-hairline/25 bg-surface px-3.5 text-sm text-ink placeholder:text-ink-subtle focus:border-electric focus:outline-none disabled:opacity-60"
                  />
                </div>
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={status.state === "loading"}
                  className="h-11 sm:px-6"
                >
                  {status.state === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Submitting...
                    </>
                  ) : (
                    "Subscribe"
                  )}
                </Button>
              </div>

              <label className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-subtle">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  disabled={status.state === "loading"}
                  className="mt-0.5 h-4 w-4 rounded border-hairline/30 accent-electric"
                />
                <span>
                  I agree to receive Gulf Opportunities job &amp; safety email alerts and accept the{" "}
                  <Link href="/privacy" className="text-electric underline hover:text-electric-hover">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>

              {status.state === "error" ? (
                <p role="alert" className="text-xs font-medium text-red-400">
                  {status.message}
                </p>
              ) : null}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
