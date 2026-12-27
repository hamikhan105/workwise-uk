import Link from "next/link";
import {
  ArrowUpRight,
  Calculator,
  ClipboardCheck,
  Eye,
  FileCheck2,
  FileText,
  Gauge,
  ShieldAlert,
} from "lucide-react";
import { PLATFORM_TOOLS } from "@/config/site";
import { TopicHeader } from "@/components/ui/section-header";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const TOOL_ICONS = {
  "risk-assessment-calculator": ShieldAlert,
  "trir-ltifr-calculator": Gauge,
  "safety-observation-tracker": Eye,
  "safety-checklists": ClipboardCheck,
  "hse-templates": FileCheck2,
  "cv-builder": FileText,
  "uae-gratuity-calculator": Calculator,
} as const;

export function ToolsSection() {
  const featuredTools = PLATFORM_TOOLS.slice(0, 6);

  return (
    <section
      aria-labelledby="tools-heading"
      className="border-y border-gulfblue-border bg-gradient-to-b from-gulfblue-soft via-gulfblue-ice/75 to-gulfblue-soft py-16 text-gulfblue-deep dark:border-hairline/20 dark:from-[#0C1D3B] dark:via-[#10264C] dark:to-[#0C1D3B] dark:text-blue-50 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <TopicHeader
            headingId="tools-heading"
            eyebrow="Free GCC Safety & Career Utilities"
            titlePrefix="Interactive HSE tools with"
            highlightedTopic="transparent formulas."
            description={
              <>
                Every calculator, checklist, and template runs{" "}
                <strong className="font-bold text-gulfblue-deep dark:text-white">
                  100% free in your browser
                </strong>{" "}
                with visible <strong className="font-bold text-gulfblue-deep dark:text-white">ISO 45001, OSHA, IOGP &amp; MOHRE references</strong> and clean PDF export.
              </>
            }
            action={
              <Link
                href="/tools"
                className="tab-maroon-3d-active inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold"
              >
                Open all {PLATFORM_TOOLS.length} live tools
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="perspective-stage mt-9 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredTools.map((tool) => {
              const Icon =
                TOOL_ICONS[tool.slug as keyof typeof TOOL_ICONS] ?? Calculator;

              return (
                <Link
                  key={tool.slug}
                  href={tool.href}
                  className="card-3d group flex flex-col justify-between rounded-xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-gulfblue-deep/20 bg-gradient-to-br from-gulfblue to-gulfblue-deep text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:from-maroon group-hover:to-maroon-hover">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-maroon px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
                        {tool.badge}
                      </span>
                    </div>

                    <p className="mt-4 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-gulfblue-mid dark:text-blue-300">
                      {tool.eyebrow}
                    </p>
                    <h3 className="mt-1.5 text-xl font-bold text-gulfblue-deep transition-colors group-hover:text-maroon dark:text-white dark:group-hover:text-maroon-soft">
                      {tool.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {tool.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-gulfblue-border/75 pt-4 dark:border-hairline/15">
                    <ul className="flex flex-wrap gap-1.5">
                      {tool.highlights.map((item) => (
                        <li
                          key={item}
                          className="rounded-md border border-gulfblue-border/70 bg-gulfblue-soft px-2.5 py-0.5 text-[11px] font-bold text-gulfblue-deep dark:border-hairline/20 dark:bg-surface-alt dark:text-blue-200"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3.5 flex items-center justify-between text-xs">
                      <span className="font-mono text-[10px] text-ink-subtle">
                        Updated: <strong>{tool.lastUpdated}</strong>
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold text-maroon dark:text-maroon-soft">
                        Launch tool
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
