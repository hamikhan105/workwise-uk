"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, ShieldCheck } from "lucide-react";
import { getCookieConsent, saveCookieConsent } from "@/lib/analytics";
import { Button } from "@/components/ui/button";

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const existing = getCookieConsent();
    if (!existing) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const handleAcceptAll = () => {
    saveCookieConsent(true, true);
    setVisible(false);
  };

  const handleEssentialOnly = () => {
    saveCookieConsent(false, false);
    setVisible(false);
  };

  return (
    <aside
      aria-label="Cookie consent"
      className="no-print fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-3xl rounded-md border border-hairline/25 bg-surface/95 p-4 shadow-2xl backdrop-blur-md sm:p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded border border-hairline/20 bg-canvas text-sand-ink dark:text-sand">
            <Cookie className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="space-y-1 text-xs leading-relaxed text-ink-muted">
            <p className="font-semibold text-ink">
              Privacy &amp; Cookie Preferences
            </p>
            <p>
              We use strictly necessary storage for theme preferences and optional analytics/ad cookies to keep Gulf Opportunities free. CV Builder data stays 100% in your browser.{" "}
              <Link href="/cookies" className="text-electric underline underline-offset-2 hover:text-electric-hover">
                Cookie Policy
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Button type="button" variant="outline" size="sm" onClick={handleEssentialOnly}>
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Essential only
          </Button>
          <Button type="button" variant="primary" size="sm" onClick={handleAcceptAll}>
            Accept all
          </Button>
        </div>
      </div>
    </aside>
  );
}
