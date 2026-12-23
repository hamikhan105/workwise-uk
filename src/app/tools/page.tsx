import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PLATFORM_TOOLS } from "@/config/site";

export const metadata: Metadata = {
  title: "Free Gulf Safety & Career Tools — Risk Assessment, TRIR/LTIFR, Checklists & CV Builder",
  description:
    "7 free interactive safety and career tools for GCC professionals: 5×5 Risk Assessment Calculator, TRIR/LTIFR Calculator, Safety Observation Tracker, PPE/Fire/Height/Manual Handling Checklists, HSE Templates, CV Builder, and UAE Gratuity Calculator.",
  alternates: { canonical: "/tools" },
};

export default function ToolsIndexPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="border-b border-hairline/15 pb-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
          — Free Gulf HSE &amp; Career Utilities · {PLATFORM_TOOLS.length} Live Tools
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-sand-ink dark:text-sand sm:text-5xl">
          Free safety &amp; career tools,{" "}
          <em className="font-serif font-normal italic text-ink">transparently sourced.</em>
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
          Every calculator and checklist displays its exact formula or safety standard reference, runs directly in your browser with zero paywalls, and supports clean print-to-PDF output.
        </p>
      </div>

      <section aria-label="Live tools" className="mt-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PLATFORM_TOOLS.map((tool) => (
            <Link
              key={tool.slug}
              href={tool.href}
              className="group flex flex-col justify-between rounded-md border border-hairline/20 bg-surface p-6 transition-colors hover:border-electric"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink-subtle">
                    {tool.eyebrow}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    {tool.badge}
                  </span>
                </div>

                <h2 className="mt-3 text-xl font-semibold text-ink group-hover:text-electric">
                  {tool.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {tool.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {tool.highlights.map((h) => (
                    <li
                      key={h}
                      className="rounded border border-hairline/15 bg-canvas px-2 py-0.5 text-[11px] text-ink-muted"
                    >
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-hairline/15 pt-4 text-xs">
                <p className="text-ink-subtle">Source: {tool.sourceLabel}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-mono text-[10px] text-ink-subtle">
                    Updated {tool.lastUpdated}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-electric">
                    Open tool
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
