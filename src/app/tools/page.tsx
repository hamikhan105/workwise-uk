import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import { PLATFORM_TOOLS } from "@/config/site";

export const metadata: Metadata = {
  title: "Free Gulf HSE & Career Tools — CV Builder, UAE Gratuity & TRIR/LTIFR",
  description:
    "Free calculators and career tools for UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain HSE professionals. Transparent formulas, official sources, and instant PDF CV export.",
};

const PHASE_2_UPCOMING = [
  "ATS Keyword Checker for Gulf HSE Job Descriptions",
  "HSE Cover Letter Generator",
  "Gulf HSE Interview Question Bank (OSHA/IOSH/NEBOSH)",
  "Saudi, Qatar, Oman, Kuwait & Bahrain Gratuity Calculators",
  "GCC Salary & Currency Converter (AED, SAR, QAR, OMR, KWD, BHD)",
  "5×5 Risk Assessment Matrix & Control Hierarchy",
  "Job Safety Analysis (JSA) Generator",
  "Gulf Heat Stress / WBGT & Noise Exposure Calculators",
];

export default function ToolsIndexPage() {
  const liveTools = PLATFORM_TOOLS.filter((t) => t.phase === 1);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="border-b border-hairline/15 pb-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
          — Free Gulf HSE &amp; Career Utilities
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-sand-ink dark:text-sand sm:text-5xl">
          Free safety &amp; career tools,{" "}
          <em className="font-serif font-normal italic text-ink">transparently sourced.</em>
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
          Every calculator displays its exact formula, legal or safety standard source, and last-updated date. 100% free with zero paywalls.
        </p>
      </div>

      {/* Phase 1 Live Tools */}
      <section className="mt-10" aria-labelledby="live-tools-heading">
        <h2
          id="live-tools-heading"
          className="font-mono text-xs uppercase tracking-[0.16em] text-sand-ink dark:text-sand"
        >
          Phase 1 — Live &amp; Ready to Use
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
          {liveTools.map((tool) => (
            <Link
              key={tool.slug}
              href={tool.href}
              className="group flex flex-col justify-between rounded-md border border-hairline/20 bg-surface p-6 transition-colors hover:border-electric"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                    {tool.eyebrow}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-400">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    Live
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-semibold text-ink group-hover:text-electric">
                  {tool.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {tool.description}
                </p>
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

      {/* Phase 2 Roadmap */}
      <section
        id="roadmap"
        className="mt-14 rounded-md border border-hairline/20 bg-surface p-6 sm:p-8"
      >
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-sand-ink dark:text-sand">
          <Clock className="h-4 w-4" aria-hidden="true" />
          <span>Phase 2 Scheduled Tools</span>
        </div>
        <h2 className="mt-2 text-2xl font-semibold text-ink">
          Expanding across all 6 GCC countries &amp; field safety workflows
        </h2>
        <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {PHASE_2_UPCOMING.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 rounded border border-hairline/15 bg-canvas px-3.5 py-2.5 text-sm text-ink-muted"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sand" />
              {item}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
