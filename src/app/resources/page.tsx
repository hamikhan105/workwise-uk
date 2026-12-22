"use client";

import React from "react";
import Link from "next/link";
import { ExternalLink, Info, ShieldCheck } from "lucide-react";
import { SAMPLE_AFFILIATE_RESOURCES } from "@/data/gulf-samples";
import { trackEvent } from "@/lib/analytics";

export default function ResourcesPage() {
  const handleOutboundClick = (slug: string, isSponsored: boolean) => {
    trackEvent("affiliate_click", {
      entityType: "affiliate",
      entityId: slug,
      metadata: { sponsored: isSponsored },
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="border-b border-hairline/15 pb-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
          — Accredited HSE Courses &amp; Official Directories
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-sand-ink dark:text-sand sm:text-5xl">
          Trusted HSE resources &amp;{" "}
          <em className="font-serif font-normal italic text-ink">accredited training.</em>
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
          Always confirm your training institute directly on the official OSHA, IOSH, or NEBOSH verification portals before paying tuition.
        </p>
      </div>

      {/* Prominent Affiliate Disclosure */}
      <div className="mt-6 flex items-start gap-3 rounded-md border border-sand/30 bg-surface p-5 text-xs leading-relaxed text-ink-muted">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-sand-ink dark:text-sand" aria-hidden="true" />
        <div className="space-y-1">
          <p className="font-semibold text-ink">Affiliate &amp; Accreditation Disclosure</p>
          <p>
            Some course partner links on this page may earn Gulf Opportunities a referral commission at no extra cost to you. All paid or affiliate links are tagged with{" "}
            <code className="rounded bg-canvas px-1 py-0.5 font-mono text-[11px]">rel=&quot;sponsored&quot;</code>{" "}
            and restricted strictly to accredited learning partners. Gulf Opportunities is independent and uses no official OSHA, IOSH, or NEBOSH logos without written permission.
          </p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {SAMPLE_AFFILIATE_RESOURCES.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-md border border-hairline/20 bg-surface p-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded bg-surface-alt px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  {item.category}
                </span>
                {item.isSponsored ? (
                  <span className="rounded border border-amber-500/40 bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] uppercase text-amber-300">
                    Sponsored Affiliate Link
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] uppercase text-emerald-400">
                    <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                    Official Portal
                  </span>
                )}
              </div>

              <h2 className="mt-3 text-xl font-semibold text-ink">{item.title}</h2>
              <p className="mt-1 text-xs font-medium text-sand-ink dark:text-sand">
                {item.providerName} · {item.accreditationInfo}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {item.description}
              </p>
            </div>

            <div className="mt-5 border-t border-hairline/15 pt-4">
              <a
                href={item.targetUrl}
                target="_blank"
                rel={item.isSponsored ? "sponsored noopener noreferrer" : "noopener noreferrer"}
                onClick={() => handleOutboundClick(item.slug, item.isSponsored)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric hover:text-electric-hover"
              >
                {item.isSponsored ? "Visit Accredited Partner" : "Open Official Directory"}
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 rounded-md border border-hairline/15 bg-surface p-6 text-sm text-ink-muted">
        <p className="font-semibold text-ink">Phase 2 Certification Comparison Guides Coming Next</p>
        <p className="mt-1.5">
          Full side-by-side guides covering OSHA, IOSH, and NEBOSH levels, exam fees, study duration, and GCC salary benchmarks are scheduled in Phase 2. In the meantime, read our{" "}
          <Link
            href="/blog/nebosh-igc-vs-iosh-vs-osha-30-gulf-hse-careers"
            className="text-electric underline"
          >
            NEBOSH IGC vs IOSH vs OSHA 30 overview
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
