"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Mail, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  const contactStorageReady = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [type, setType] = useState<"contact" | "write_for_us" | "service_inquiry" | "data_deletion">("contact");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot
  const [status, setStatus] = useState<
    | { state: "idle" }
    | { state: "loading" }
    | { state: "success"; text: string }
    | { state: "error"; text: string }
  >({ state: "idle" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ state: "loading" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, type, subject, message, website }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok || !data.ok) {
        setStatus({ state: "error", text: data.error ?? "Please check your inputs." });
        return;
      }
      setStatus({
        state: "success",
        text: data.message ?? "Your message has been sent.",
      });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus({ state: "error", text: "Network error sending message. Please try again." });
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
        — Support, Partnerships &amp; Data Requests
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-sand-ink dark:text-sand sm:text-5xl">
        Contact{" "}
        <em className="font-serif font-normal italic text-ink">Gulf Opportunities.</em>
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
        Reach us for employer listings, scam reports, accredited training partnerships, calculator feedback, or account/data deletion requests.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-4">
          <div className="rounded-md border border-hairline/20 bg-surface p-5 text-sm">
            <p className="flex items-center gap-2 font-semibold text-ink">
              <Mail className="h-4 w-4 text-sand-ink dark:text-sand" aria-hidden="true" />
              Email Desks
            </p>
            <p className="mt-2 text-xs text-ink-muted">
              General &amp; Support:{" "}
              <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="text-electric hover:underline">
                {SITE_CONFIG.supportEmail}
              </a>
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              Employers &amp; Partners:{" "}
              <a href={`mailto:${SITE_CONFIG.businessEmail}`} className="text-electric hover:underline">
                {SITE_CONFIG.businessEmail}
              </a>
            </p>
          </div>

          <div className="rounded-md border border-hairline/20 bg-surface p-5 text-sm">
            <p className="flex items-center gap-2 font-semibold text-ink">
              <MapPin className="h-4 w-4 text-sand-ink dark:text-sand" aria-hidden="true" />
              Coverage
            </p>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              {SITE_CONFIG.location}
              <br />
              Serving UAE, Saudi Arabia, Qatar, Oman, Kuwait &amp; Bahrain.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8">
          {!contactStorageReady ? (
            <div role="status" className="rounded-xl border border-sand/50 bg-surface p-6 shadow-sm sm:p-8">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-sand-ink dark:text-sand" aria-hidden="true" />
                <div>
                  <h2 className="text-base font-semibold text-ink">Contact form temporarily unavailable</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    Secure message storage is not connected yet. Please use the email addresses below; this page will not collect or submit your message until storage is ready.
                  </p>
                  <div className="mt-4 flex flex-col gap-2 text-sm">
                    <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="font-semibold text-electric hover:underline">
                      General support: {SITE_CONFIG.supportEmail}
                    </a>
                    <a href={`mailto:${SITE_CONFIG.businessEmail}`} className="font-semibold text-electric hover:underline">
                      Employers: {SITE_CONFIG.businessEmail}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ) : status.state === "success" ? (
            <div
              role="status"
              className="rounded-md border border-emerald-500/35 bg-emerald-500/10 p-6"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-ink">Message Sent</p>
                  <p className="mt-1 text-sm text-ink-muted">{status.text}</p>
                </div>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-md border border-hairline/20 bg-surface p-6 sm:p-8"
            >
              <div className="hidden" aria-hidden="true">
                <input
                  type="text"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-ink">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-ink">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-type" className="block text-xs font-medium text-ink">
                    Inquiry Type
                  </label>
                  <select
                    id="contact-type"
                    value={type}
                    onChange={(e) =>
                      setType(
                        e.target.value as
                          | "contact"
                          | "write_for_us"
                          | "service_inquiry"
                          | "data_deletion"
                      )
                    }
                    className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                  >
                    <option value="contact">General / Scam Report / Support</option>
                    <option value="service_inquiry">Employer Hiring / Sponsorship / Services</option>
                    <option value="write_for_us">Guest HSE Article Pitch</option>
                    <option value="data_deletion">Account &amp; Personal Data Deletion</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-medium text-ink">
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="How can we help?"
                    className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-ink">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Include job links, company details, or your request..."
                  className="mt-1.5 w-full rounded border border-hairline/25 bg-canvas p-3 text-sm text-ink"
                />
              </div>

              {status.state === "error" ? (
                <p role="alert" className="text-xs font-medium text-red-400">
                  {status.text}
                </p>
              ) : null}

              <Button type="submit" variant="primary" size="md" disabled={status.state === "loading"}>
                {status.state === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  "Send Message"
                )}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
