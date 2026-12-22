import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  Cpu,
  Flame,
  HardHat,
  HeartPulse,
  Shield,
  ShieldCheck,
  TrendingUp,
  Truck,
  UtensilsCrossed,
  Wrench,
} from "lucide-react";
import { CERTIFICATIONS_AND_LICENSES, JOB_CATEGORIES } from "@/config/site";

const CATEGORY_ICONS = {
  "health-safety": ShieldCheck,
  engineering: HardHat,
  "medical-healthcare": HeartPulse,
  construction: Building2,
  "plumbing-technical": Wrench,
  "oil-gas": Flame,
  "it-computer": Cpu,
  "driving-transport": Truck,
  "hotel-hospitality": UtensilsCrossed,
  security: Shield,
  "office-administration": BriefcaseBusiness,
  "sales-marketing": TrendingUp,
} as const;

export function JobCategoriesSection() {
  return (
    <section
      aria-labelledby="categories-heading"
      className="border-b border-hairline/15 bg-canvas py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
              — 12 Main Gulf Job Sectors
            </p>
            <h2
              id="categories-heading"
              className="mt-2 text-3xl font-semibold tracking-tight text-sand-ink dark:text-sand sm:text-4xl"
            >
              Browse jobs by{" "}
              <em className="font-serif font-normal italic text-ink">industry.</em>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-ink-muted">
              From Health &amp; Safety (HSE / OSH) and Engineering to Medical, Construction, Oil &amp; Gas, Trades, and IT across all 6 GCC countries.
            </p>
          </div>
          <Link
            href="/jobs"
            className="text-sm font-medium text-electric hover:text-electric-hover"
          >
            Explore all 12 sectors →
          </Link>
        </div>

        {/* 12 Category Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {JOB_CATEGORIES.map((category) => {
            const Icon =
              CATEGORY_ICONS[category.slug as keyof typeof CATEGORY_ICONS] ??
              BriefcaseBusiness;

            return (
              <Link
                key={category.slug}
                href={`/jobs?category=${category.slug}`}
                className={`group flex flex-col justify-between rounded-md border p-5 transition-all ${
                  category.priority
                    ? "border-sand/45 bg-surface hover:border-electric"
                    : "border-hairline/15 bg-surface/80 hover:border-electric/60"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded border border-hairline/20 bg-canvas text-sand-ink dark:text-sand">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    {category.priority ? (
                      <span className="rounded bg-sand/20 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-sand-ink dark:text-sand">
                        Priority · HSE
                      </span>
                    ) : (
                      <ArrowUpRight
                        className="h-4 w-4 text-ink-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-electric"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <h3 className="mt-4 text-lg font-semibold text-ink group-hover:text-electric">
                    {category.label}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-sand-ink dark:text-sand">
                    {category.subtitle}
                  </p>

                  <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-ink-subtle">
                    {category.sampleRoles.slice(0, 5).join(" · ")}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-hairline/15 pt-3 font-mono text-[11px] text-electric">
                  <span>View {category.label} jobs</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Dedicated Certifications & Licenses Filter Bar (Strictly Filters, NOT Main Categories) */}
        <div className="mt-10 rounded-md border border-hairline/20 bg-surface p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-sand-ink dark:text-sand">
                Filter by Certification or License
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                NEBOSH, IOSH, OSHA, DHA, DOH, MOH, SCFHS &amp; QCHP/DHP act as precision search filters across job sectors.
              </p>
            </div>
            <Link
              href="/jobs"
              className="shrink-0 text-xs font-medium text-electric hover:underline"
            >
              Open full filter panel →
            </Link>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {CERTIFICATIONS_AND_LICENSES.map((credential) => (
              <Link
                key={credential}
                href={`/jobs?certificate=${encodeURIComponent(credential)}`}
                className="rounded border border-hairline/20 bg-canvas px-2.5 py-1 text-xs text-ink-muted transition-colors hover:border-electric hover:text-electric"
              >
                {credential}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
