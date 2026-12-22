"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NewsletterUnsubscribePage() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const handleUnsubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setDone(true);
  };

  return (
    <div className="mx-auto max-w-xl px-4 py-16 sm:px-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
        — Newsletter Preferences
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-sand-ink dark:text-sand">
        Unsubscribe from Gulf Opportunities Emails
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
        Enter the email address you subscribed with to opt out immediately from all weekly job alerts and HSE newsletters.
      </p>

      {done ? (
        <div
          role="status"
          className="mt-6 flex items-start gap-3 rounded-md border border-emerald-500/35 bg-emerald-500/10 p-5 text-sm"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" aria-hidden="true" />
          <p className="text-ink-muted">
            <strong className="text-ink">{email}</strong> has been marked as unsubscribed. You will no longer receive Gulf Opportunities newsletters.
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleUnsubscribe}
          className="mt-6 space-y-4 rounded-md border border-hairline/20 bg-surface p-6"
        >
          <div>
            <label htmlFor="unsub-email" className="block text-xs font-medium text-ink">
              Email Address
            </label>
            <input
              id="unsub-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
            />
          </div>
          <Button type="submit" variant="primary" size="md">
            Confirm Unsubscribe
          </Button>
        </form>
      )}
    </div>
  );
}
