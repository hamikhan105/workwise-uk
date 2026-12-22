"use client";

export type AnalyticsEventType =
  | "page_view"
  | "apply_click"
  | "tool_use"
  | "affiliate_click";

export const CONSENT_STORAGE_KEY = "gulf-opportunities-cookie-consent";

export interface CookieConsentState {
  necessary: true;
  analytics: boolean;
  ads: boolean;
  updatedAt: string;
}

export function getCookieConsent(): CookieConsentState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CookieConsentState;
    if (typeof parsed.analytics === "boolean" && typeof parsed.ads === "boolean") {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveCookieConsent(analytics: boolean, ads: boolean): CookieConsentState {
  const state: CookieConsentState = {
    necessary: true,
    analytics,
    ads,
    updatedAt: new Date().toISOString(),
  };
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(state));
      window.dispatchEvent(new CustomEvent("gulf-consent-updated", { detail: state }));
    } catch {
      // Ignore storage errors in private browsing
    }
  }
  return state;
}

export function trackEvent(
  eventType: AnalyticsEventType,
  payload: {
    entityType?: string;
    entityId?: string;
    path?: string;
    metadata?: Record<string, string | number | boolean>;
  } = {}
): void {
  if (typeof window === "undefined") return;
  const consent = getCookieConsent();
  if (consent && !consent.analytics) {
    return;
  }

  const body = JSON.stringify({
    eventType,
    entityType: payload.entityType,
    entityId: payload.entityId,
    path: payload.path ?? window.location.pathname,
    metadata: payload.metadata ?? {},
  });

  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([body], { type: "application/json" });
      navigator.sendBeacon("/api/analytics", blob);
    } else {
      void fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
      });
    }
  } catch {
    // Non-blocking analytics
  }
}
