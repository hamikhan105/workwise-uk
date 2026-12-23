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
      className="border-b border-charcoal/15 bg-sand-soft py-16 text-charcoal sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-charcoal/70">
              — Free GCC Safety &amp; Career Tools
            </p>
            <h2
              id="tools-heading"
              className="mt-2 text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl"
            >
              Interactive HSE tools with{" "}
              <em className="font-serif font-normal italic">transparent formulas.</em>
            </h2>
          </div>
          <Link
            href="/tools"
            className="text-sm font-semibold text-electric hover:text-electric-hover"
          >
            Open all {PLATFORM_TOOLS.length} live tools →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredTools.map((tool) => {
            const Icon =
              TOOL_ICONS[tool.slug as keyof typeof TOOL_ICONS] ?? Calculator;

            return (
              <Link
                key={tool.slug}
                href={tool.href}
                className="group flex flex-col justify-between rounded-md border border-charcoal/20 bg-sand-light p-6 transition-all hover:border-electric"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded border border-charcoal/15 bg-charcoal text-sand">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="rounded bg-charcoal px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-sand">
                      {tool.badge}
                    </span>
                  </div>

                  <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.15em] text-charcoal/65">
                    {tool.eyebrow}
                  </p>
                  <h3 className="mt-1.5 text-xl font-semibold text-charcoal group-hover:text-electric">
                    {tool.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                    {tool.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-charcoal/15 pt-4">
                  <ul className="flex flex-wrap gap-1.5">
                    {tool.highlights.map((item) => (
                      <li
                        key={item}
                        className="rounded bg-charcoal/10 px-2 py-0.5 text-[11px] text-charcoal/85"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3.5 flex items-center justify-between text-xs">
                    <span className="font-mono text-[10px] text-charcoal/65">
                      Updated: {tool.lastUpdated}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-electric">
                      Launch tool
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
