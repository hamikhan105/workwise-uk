import Link from "next/link";
import {
  ArrowUpRight,
  Calculator,
  FileText,
  Gauge,
  ShieldAlert,
  Sparkles,
  ThermometerSun,
} from "lucide-react";
import { PLATFORM_TOOLS } from "@/config/site";

const TOOL_ICONS = {
  "cv-builder": FileText,
  "uae-gratuity-calculator": Calculator,
  "trir-ltifr-calculator": Gauge,
  "ats-checker": Sparkles,
  "risk-assessment-matrix": ShieldAlert,
  "heat-stress": ThermometerSun,
} as const;

/**
 * Light Sand (#D8CBB3 / #EAE2D3) editorial contrast section with high-contrast Charcoal (#1E1E1C) ink
 * and Electric Blue (#2F6BFF) links/buttons only — matching the Charcoal + Sand + Electric Blue system.
 */
export function ToolsSection() {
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
              Practical tools with{" "}
              <em className="font-serif font-normal italic">verified formulas.</em>
            </h2>
          </div>
          <Link
            href="/tools"
            className="text-sm font-semibold text-electric hover:text-electric-hover"
          >
            Open all tools →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PLATFORM_TOOLS.map((tool) => {
            const Icon =
              TOOL_ICONS[tool.slug as keyof typeof TOOL_ICONS] ?? Calculator;
            const isLive = tool.phase === 1;

            return (
              <Link
                key={tool.slug}
                href={tool.href}
                className={`group flex flex-col justify-between rounded-md border p-6 transition-all ${
                  isLive
                    ? "border-charcoal/20 bg-sand-light hover:border-electric"
                    : "border-charcoal/15 bg-sand/55 hover:border-charcoal/35"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded border border-charcoal/15 bg-charcoal text-sand">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                        isLive
                          ? "bg-charcoal text-sand"
                          : "border border-charcoal/20 bg-transparent text-charcoal/70"
                      }`}
                    >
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
                      {isLive ? "Launch tool" : "Roadmap"}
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
