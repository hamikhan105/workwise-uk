import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  Cog,
  Cpu,
  Flame,
  HardHat,
  HeartPulse,
  Leaf,
  Shield,
  ShieldCheck,
  Stethoscope,
  Truck,
  UtensilsCrossed,
  Wrench,
  Zap,
} from "lucide-react";
import { CERTIFICATIONS_AND_LICENSES, JOB_CATEGORIES } from "@/config/site";

const CATEGORY_ICONS = {
  "health-safety": ShieldCheck,
  "civil-engineering": HardHat,
  "mechanical-engineering": Cog,
  "electrical-engineering": Zap,
  "oil-gas": Flame,
  construction: Building2,
  "medical-healthcare": HeartPulse,
  nursing: Stethoscope,
  "plumbing-technical": Wrench,
  "it-computer": Cpu,
  "driving-transport": Truck,
  security: Shield,
  "hotel-hospitality": UtensilsCrossed,
  "environmental-engineering": Leaf,
  "office-administration": BriefcaseBusiness,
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
              — 15 Main Gulf Job Sectors
            </p>
            <h2
              id="categories-heading"
              className="mt-2 text-3xl font-semibold tracking-tight text-sand-ink dark:text-sand sm:text-4xl"
            >
              Browse jobs by{" "}
              <em className="font-serif font-normal italic text-ink">industry.</em>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-ink-muted">
              Covering HSE &amp; Safety, Civil, Mechanical, Electrical &amp; Environmental Engineering, Oil &amp; Gas, Construction, Healthcare, Nursing, HVAC, IT, Logistics, Security, Hospitality, and Finance across all 6 GCC nations.
            </p>
          </div>
          <Link
            href="/jobs"
            className="text-sm font-medium text-electric hover:text-electric-hover"
          >
            Explore all 15 sectors →
          </Link>
        </div>

        {/* 15 Category Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {JOB_CATEGORIES.map((category) => {
            const Icon =
              CATEGORY_ICONS[category.slug as keyof typeof CATEGORY_ICONS] ??
              BriefcaseBusiness;

            return (
              <Link
                key={category.slug}
                href={`/jobs?category=${category.slug}`}
                className={`group flex flex-col justify-between rounded-md border p-4 transition-all ${
                  category.priority
                    ? "border-sand/45 bg-surface hover:border-electric"
                    : "border-hairline/15 bg-surface/80 hover:border-electric/60"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded border border-hairline/20 bg-canvas text-sand-ink dark:text-sand">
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

                  <h3 className="mt-3.5 text-base font-semibold text-ink group-hover:text-electric">
                    {category.label}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-sand-ink dark:text-sand">
                    {category.subtitle}
                  </p>

                  <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-ink-subtle">
                    {category.sampleRoles.slice(0, 4).join(" · ")}
                  </p>
                </div>

                <div className="mt-3.5 flex items-center justify-between border-t border-hairline/15 pt-2.5 font-mono text-[11px] text-electric">
                  <span>View roles</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Dedicated Certifications & Licenses Filter Bar */}
        <div className="mt-10 rounded-md border border-hairline/20 bg-surface p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-sand-ink dark:text-sand">
                Filter by Certification or License
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                NEBOSH, IOSH, OSHA, ASP/CSP, ISO 45001, DHA, DOH, MOH, SCFHS &amp; QCHP/DHP act as precision search filters across job sectors.
              </p>
            </div>
            <Link
              href="/certifications"
              className="shrink-0 text-xs font-medium text-electric hover:underline"
            >
              Browse HSE Certification Directory →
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
