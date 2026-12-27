import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PLATFORM_TOOLS } from "@/config/site";
import { TopicHeader } from "@/components/ui/section-header";

export const metadata: Metadata = {
  title: "Free Gulf Safety & Career Tools — Risk Assessment, TRIR/LTIFR, Checklists & CV Builder",
  description:
    "7 free interactive safety and career tools for GCC professionals: 5×5 Risk Assessment Calculator, TRIR/LTIFR Calculator, Safety Observation Tracker, PPE/Fire/Height/Manual Handling Checklists, HSE Templates, CV Builder, and UAE Gratuity Calculator.",
  alternates: { canonical: "/tools" },
};

export default function ToolsIndexPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="section-blue-3d rounded-2xl p-6 sm:p-8 lg:p-10">
        <TopicHeader
          as="h1"
          eyebrow={`Free Gulf HSE & Career Utilities · ${PLATFORM_TOOLS.length} Live Tools`}
          titlePrefix="Free safety & career tools,"
          highlightedTopic="transparently sourced."
          description={
            <>
              Every calculator and checklist displays its{" "}
              <strong className="font-bold text-gulfblue-deep dark:text-white">
                exact formula or safety standard reference
              </strong>
              , runs directly in your browser with{" "}
              <strong className="font-bold text-maroon dark:text-maroon-soft">zero paywalls</strong>, and supports crisp{" "}
              <strong className="font-bold text-gulfblue-deep dark:text-white">print-to-PDF output</strong>.
            </>
          }
        />

        <section aria-label="Live tools" className="perspective-stage mt-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PLATFORM_TOOLS.map((tool) => (
              <Link
                key={tool.slug}
                href={tool.href}
                className="card-3d group flex flex-col justify-between rounded-xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-gulfblue-mid dark:text-blue-300">
                      {tool.eyebrow}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-maroon px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
                      <CheckCircle2 className="h-3 w-3 text-[#F6C85F]" aria-hidden="true" />
                      {tool.badge}
                    </span>
                  </div>

                  <h2 className="mt-3 text-xl font-bold text-gulfblue-deep transition-colors group-hover:text-maroon dark:text-white dark:group-hover:text-maroon-soft">
                    {tool.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {tool.description}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {tool.highlights.map((h) => (
                      <li
                        key={h}
                        className="rounded-md border border-gulfblue-border/75 bg-gulfblue-soft px-2.5 py-0.5 text-[11px] font-bold text-gulfblue-deep dark:border-hairline/20 dark:bg-canvas dark:text-blue-200"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-gulfblue-border/75 pt-4 text-xs dark:border-hairline/15">
                  <p className="text-ink-subtle">
                    <strong className="font-semibold text-ink">Source:</strong> {tool.sourceLabel}
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="font-mono text-[10px] text-ink-subtle">
                      Updated <strong>{tool.lastUpdated}</strong>
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-maroon dark:text-maroon-soft">
                      Open tool
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
