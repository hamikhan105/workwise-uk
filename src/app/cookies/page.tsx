"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { getCookieConsent, saveCookieConsent } from "@/lib/analytics";
import { Button } from "@/components/ui/button";

export default function CookiesPage() {
  const [analytics, setAnalytics] = useState(true);
  const [ads, setAds] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const existing = getCookieConsent();
    if (existing) {
      setAnalytics(existing.analytics);
      setAds(existing.ads);
    }
  }, []);

  const handleSave = () => {
    saveCookieConsent(analytics, ads);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
        — Cookie Preferences · Last Updated 2026-12-20
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-sand-ink dark:text-sand sm:text-5xl">
        Cookie Policy &amp; Controls
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
        Control which optional cookies and browser storage preferences are enabled on Gulf Opportunities.
      </p>

      <div className="mt-8 space-y-4 rounded-md border border-hairline/20 bg-surface p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-hairline/15 pb-4">
          <div>
            <h2 className="text-sm font-semibold text-ink">Strictly Necessary Storage</h2>
            <p className="mt-1 text-xs text-ink-muted">
              Required for theme selection, cookie preferences, and local CV Builder drafts. Always active.
            </p>
          </div>
          <span className="rounded bg-canvas px-2.5 py-1 font-mono text-[10px] uppercase text-ink-muted">
            Always On
          </span>
        </div>

        <label className="flex cursor-pointer items-start justify-between gap-4 border-b border-hairline/15 pb-4">
          <div>
            <span className="block text-sm font-semibold text-ink">Analytics Cookies</span>
            <span className="mt-1 block text-xs text-ink-muted">
              Helps us measure anonymous page visits, tool usage, apply clicks, and affiliate link clicks.
            </span>
          </div>
          <input
            type="checkbox"
            checked={analytics}
            onChange={(e) => setAnalytics(e.target.checked)}
            className="mt-1 h-4 w-4 accent-electric"
          />
        </label>

        <label className="flex cursor-pointer items-start justify-between gap-4 pb-2">
          <div>
            <span className="block text-sm font-semibold text-ink">Advertising Cookies (AdSense)</span>
            <span className="mt-1 block text-xs text-ink-muted">
              Enables non-intrusive ad slots so all GCC job search and safety tools stay 100% free.
            </span>
          </div>
          <input
            type="checkbox"
            checked={ads}
            onChange={(e) => setAds(e.target.checked)}
            className="mt-1 h-4 w-4 accent-electric"
          />
        </label>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button type="button" variant="primary" size="md" onClick={handleSave}>
            Save Cookie Preferences
          </Button>
          {saved ? (
            <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Preferences saved
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
