"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, Mail } from "lucide-react";
import { validateNewsletterInput } from "@/lib/validation";
import { Button } from "@/components/ui/button";
import { TopicHeader } from "@/components/ui/section-header";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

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
      className="bg-canvas py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="section-blue-3d mx-auto max-w-3xl rounded-2xl p-6 sm:p-10">
            <TopicHeader
              headingId="newsletter-heading"
              eyebrow="Weekly GCC Career & HSE Brief"
              titlePrefix="Verified Gulf roles & safety updates,"
              highlightedTopic="zero spam."
              description={
                <>
                  Get curated{" "}
                  <strong className="font-bold text-gulfblue-deep dark:text-white">
                    UAE, Saudi Arabia, Qatar, Oman, Kuwait &amp; Bahrain
                  </strong>{" "}
                  job alerts plus new HSE calculator releases. Includes{" "}
                  <strong className="font-bold text-maroon dark:text-maroon-soft">one-click</strong>{" "}
                  <Link href="/newsletter/unsubscribe" className="font-bold text-gulfblue-mid underline underline-offset-2 hover:text-maroon">
                    unsubscribe
                  </Link>{" "}
                  anytime.
                </>
              }
            />

            {status.state === "success" ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-5"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <div className="space-y-1.5 text-sm">
                    <p className="font-bold text-ink">Subscription received</p>
                    <p className="text-ink-muted">{status.message}</p>
                    {status.note ? (
                      <p className="font-mono text-xs text-ink-subtle">{status.note}</p>
                    ) : null}
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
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
                  <div className="relative flex-1">
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <Mail
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gulfblue-mid"
                      aria-hidden="true"
                    />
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
                      className="h-12 w-full rounded-lg border border-gulfblue-border bg-surface pl-10 pr-4 text-sm text-ink shadow-sm placeholder:text-ink-subtle focus:border-maroon focus:outline-none disabled:opacity-60 dark:border-hairline/25"
                    />
                  </div>
                  <Button
                    type="submit"
                    variant="secondary"
                    size="lg"
                    disabled={status.state === "loading"}
                    className="h-12 sm:px-7"
                  >
                    {status.state === "loading" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Submitting...
                      </>
                    ) : (
                      "Subscribe Free"
                    )}
                  </Button>
                </div>

                <label className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-muted">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    disabled={status.state === "loading"}
                    className="mt-0.5 h-4 w-4 rounded border-gulfblue-border accent-maroon"
                  />
                  <span>
                    I agree to receive <strong className="font-semibold text-ink">Gulf Opportunities</strong> job &amp; safety email alerts and accept the{" "}
                    <Link href="/privacy" className="font-semibold text-gulfblue-mid underline hover:text-maroon">
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>

                {status.state === "error" ? (
                  <p role="alert" className="text-xs font-bold text-red-600 dark:text-red-400">
                    {status.message}
                  </p>
                ) : null}
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
