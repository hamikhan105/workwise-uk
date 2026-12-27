import Link from "next/link";
import Image from "next/image";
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
import { TopicHeader } from "@/components/ui/section-header";
import { Tilt3DCard } from "@/components/ui/tilt-3d-card";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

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

const FEATURED_VISUAL_SECTORS = [
  {
    slug: "health-safety",
    badge: "Priority #1 Sector",
    title: "HSE & Occupational Safety",
    summary: "NEBOSH IGC, IOSH, OSHA 30 & ISO 45001 roles across GCC mega-projects.",
    image: "/images/jobs-hse-safety.jpg",
    alt: "Certified HSE Safety Engineer inspecting an industrial energy site in the Gulf",
  },
  {
    slug: "oil-gas",
    badge: "Energy & Mega-Projects",
    title: "Engineering, Oil & Gas",
    summary: "Civil, Mechanical, Electrical, Piping, NDT & EPC field leadership.",
    image: "/images/jobs-engineering-oilgas.jpg",
    alt: "Civil and mechanical engineers inspecting energy and pipeline infrastructure in the Middle East",
  },
  {
    slug: "medical-healthcare",
    badge: "Licensed Clinical Roles",
    title: "Healthcare & Nursing",
    summary: "DHA, DOH, MOH & SCFHS licensed doctors, ICU nurses & specialists.",
    image: "/images/jobs-healthcare-nursing.jpg",
    alt: "Doctor and registered nurse consulting in a sunlit modern Gulf hospital corridor",
  },
  {
    slug: "it-computer",
    badge: "Corporate & Digital",
    title: "IT, Finance & Management",
    summary: "Full-Stack Engineers, Cloud DevOps, Finance & HR professionals.",
    image: "/images/jobs-corporate-hiring.jpg",
    alt: "Professionals discussing career opportunities in a sunlit glass office in Dubai",
  },
] as const;

export function JobCategoriesSection() {
  return (
    <section
      aria-labelledby="categories-heading"
      className="bg-canvas py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="section-blue-3d rounded-2xl p-6 sm:p-8 lg:p-10">
            <TopicHeader
              headingId="categories-heading"
              eyebrow="15 High-Demand Gulf Job Sectors"
              titlePrefix="Browse Gulf careers by"
              highlightedTopic="industry."
              description={
                <>
                  Explore opportunities across{" "}
                  <strong className="font-bold text-gulfblue-deep dark:text-white">
                    HSE &amp; Safety, Civil, Mechanical, Electrical &amp; Environmental Engineering
                  </strong>
                  , Oil &amp; Gas, Construction,{" "}
                  <strong className="font-bold text-gulfblue-deep dark:text-white">
                    Healthcare, Nursing, IT, Logistics, Security, Hospitality, and Finance
                  </strong>{" "}
                  across all <strong className="font-bold text-maroon dark:text-maroon-soft">6 GCC nations</strong>.
                </>
              }
              action={
                <Link
                  href="/jobs"
                  className="tab-maroon-3d-active inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold"
                >
                  Explore all 15 sectors
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              }
            />

            {/* Featured Jobs-Related Photography 3D Showcase Strip */}
            <div className="perspective-stage mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {FEATURED_VISUAL_SECTORS.map((sector) => (
                <Tilt3DCard key={sector.slug} maxTilt={7} className="rounded-xl">
                  <Link
                    href={`/jobs?category=${sector.slug}`}
                    className="img-3d-frame group relative block aspect-[16/11] w-full overflow-hidden rounded-xl"
                  >
                    <Image
                      src={sector.image}
                      alt={sector.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#08214A]/95 via-[#08214A]/45 to-transparent transition-opacity duration-300 group-hover:opacity-90"
                    />
                    <div className="absolute left-3 top-3">
                      <span className="inline-flex items-center rounded-full border border-white/25 bg-maroon/95 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white shadow">
                        {sector.badge}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3">
                      <h3 className="flex items-center justify-between gap-2 text-base font-bold text-white">
                        <span>{sector.title}</span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-blue-200 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                          aria-hidden="true"
                        />
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-snug text-blue-100/90">
                        {sector.summary}
                      </p>
                    </div>
                  </Link>
                </Tilt3DCard>
              ))}
            </div>

            {/* 15 Interactive 3D Category Cards Grid */}
            <div className="perspective-stage mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {JOB_CATEGORIES.map((category) => {
                const Icon =
                  CATEGORY_ICONS[category.slug as keyof typeof CATEGORY_ICONS] ??
                  BriefcaseBusiness;

                return (
                  <Link
                    key={category.slug}
                    href={`/jobs?category=${category.slug}`}
                    className={`card-3d group flex flex-col justify-between rounded-xl p-4 ${
                      category.priority
                        ? "ring-2 ring-maroon/40 dark:ring-maroon-soft/45"
                        : ""
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-lg border shadow-sm transition-transform duration-300 group-hover:scale-110 ${
                            category.priority
                              ? "border-maroon bg-maroon text-white"
                              : "border-gulfblue-border bg-gulfblue-soft text-gulfblue-deep dark:border-hairline/25 dark:bg-canvas dark:text-blue-200"
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        {category.priority ? (
                          <span className="rounded-full bg-maroon-light px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-maroon dark:bg-maroon/30 dark:text-[#FFD6DE]">
                            Priority · HSE
                          </span>
                        ) : (
                          <ArrowUpRight
                            className="h-4 w-4 text-ink-subtle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-maroon"
                            aria-hidden="true"
                          />
                        )}
                      </div>

                      <h3 className="mt-3.5 text-base font-bold text-gulfblue-deep transition-colors group-hover:text-maroon dark:text-white dark:group-hover:text-maroon-soft">
                        {category.label}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-gulfblue-mid dark:text-blue-300">
                        {category.subtitle}
                      </p>

                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-subtle">
                        {category.sampleRoles.slice(0, 4).join(" · ")}
                      </p>
                    </div>

                    <div className="mt-3.5 flex items-center justify-between border-t border-gulfblue-border/70 pt-2.5 font-mono text-[11px] font-bold text-gulfblue-mid transition-colors group-hover:text-maroon dark:border-hairline/15 dark:text-blue-300">
                      <span>View roles</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Dedicated Certifications & Licenses Maroon Filter Bar */}
            <div className="mt-9 rounded-xl border border-gulfblue-border bg-surface/95 p-5 shadow-sm dark:border-hairline/20 sm:p-6">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-maroon dark:text-maroon-soft">
                    Filter by Certification or Professional License
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    Use <strong className="font-bold text-ink">NEBOSH, IOSH, OSHA, ASP/CSP, ISO 45001, DHA, DOH, MOH, SCFHS &amp; QCHP/DHP</strong> as precision filters to match accredited GCC vacancies immediately.
                  </p>
                </div>
                <Link
                  href="/certifications"
                  className="shrink-0 text-xs font-bold text-gulfblue-mid transition-colors hover:text-maroon hover:underline dark:text-blue-300"
                >
                  Browse HSE Certification Directory →
                </Link>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {CERTIFICATIONS_AND_LICENSES.map((credential) => (
                  <Link
                    key={credential}
                    href={`/jobs?certificate=${encodeURIComponent(credential)}`}
                    className="tab-maroon-3d rounded-lg px-3 py-1.5 text-xs font-bold"
                  >
                    {credential}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
