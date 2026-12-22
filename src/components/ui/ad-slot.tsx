"use client";

import React, { useEffect, useState } from "react";
import { getCookieConsent } from "@/lib/analytics";

interface AdSlotProps {
  slotKey: string;
  label?: string;
  className?: string;
}

/**
 * Non-intrusive ad container.
 * - Never overlaps buttons, navbars, or interactive inputs.
 * - Only renders live AdSense when NEXT_PUBLIC_ADSENSE_CLIENT_ID is set AND user accepted ad cookies.
 * - Shows a subtle labeled preview container in development only.
 */
export function AdSlot({ slotKey, label = "Sponsored Placement", className = "" }: AdSlotProps) {
  const [adsAllowed, setAdsAllowed] = useState(false);
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
  const isDev = process.env.NODE_ENV !== "production";

  useEffect(() => {
    const sync = () => {
      const consent = getCookieConsent();
      setAdsAllowed(Boolean(consent?.ads));
    };
    sync();
    window.addEventListener("gulf-consent-updated", sync);
    return () => window.removeEventListener("gulf-consent-updated", sync);
  }, []);

  if (!clientId && !isDev) {
    return null;
  }

  return (
    <div
      data-ad-slot={slotKey}
      className={`no-print my-6 w-full rounded-md border border-dashed border-hairline/20 bg-surface/40 px-4 py-3 text-center ${className}`}
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">
        Advertisement · {label}
      </p>
      {clientId && adsAllowed ? (
        <p className="mt-1 text-xs text-ink-subtle">
          AdSense ready ({slotKey})
        </p>
      ) : (
        <p className="mt-1 text-xs text-ink-subtle">
          Reserved non-intrusive ad slot ({slotKey}) — activates after AdSense ID &amp; cookie consent.
        </p>
      )}
    </div>
  );
}
