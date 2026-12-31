"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Briefcase, MapPin, ShieldCheck } from "lucide-react";
import { GCC_COUNTRIES } from "@/config/site";
import type { PlatformJob } from "@/lib/jobs-repository";
import { DevSampleBanner, EmptyState } from "@/components/ui/states";
import { LinkButton } from "@/components/ui/button";
import { TopicHeader } from "@/components/ui/section-header";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const JOB_IMAGE_BY_CATEGORY: Record<string, { src: string; alt: string }> = {
  "health-safety": { src: "/images/jobs-hse-safety.jpg", alt: "HSE safety professional at an industrial worksite" },
  "civil-engineering": { src: "/images/jobs-engineering-oilgas.jpg", alt: "Gulf engineering and infrastructure worksite" },
  "mechanical-engineering": { src: "/images/jobs-engineering-oilgas.jpg", alt: "Industrial mechanical engineering worksite" },
  "electrical-engineering": { src: "/images/jobs-engineering-oilgas.jpg", alt: "Industrial engineering and energy facility" },
  "oil-gas": { src: "/images/jobs-engineering-oilgas.jpg", alt: "Oil and gas engineering facility" },
  "construction": { src: "/images/jobs-hse-safety.jpg", alt: "Construction and site safety professionals" },
  "medical-healthcare": { src: "/images/jobs-healthcare-nursing.jpg", alt: "Healthcare professionals in a modern hospital" },
  "nursing": { src: "/images/jobs-healthcare-nursing.jpg", alt: "Nursing professionals in a hospital" },
  "plumbing-technical": { src: "/images/jobs-engineering-oilgas.jpg", alt: "Technical engineering and maintenance worksite" },
  "it-computer": { src: "/images/jobs-corporate-hiring.jpg", alt: "Professionals collaborating in a modern office" },
  "office-administration": { src: "/images/jobs-corporate-hiring.jpg", alt: "Business professionals in a modern office" },
};

interface LatestJobsSectionProps {
  jobs: PlatformJob[];
  showDevSamples: boolean;
}

export function LatestJobsSection({
  jobs,
  showDevSamples,
}: LatestJobsSectionProps) {
  const [selectedCountry, setSelectedCountry] = useState<string>("all");

  const visibleJobs = useMemo(() => {
    const list =
      selectedCountry === "all"
        ? jobs
        : jobs.filter((job) => job.country === selectedCountry);
    return list.slice(0, 6);
  }, [jobs, selectedCountry]);

  return (
    <section
      aria-labelledby="latest-jobs-heading"
      className="bg-canvas py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="section-blue-3d rounded-2xl p-6 sm:p-8 lg:p-10">
            <TopicHeader
              headingId="latest-jobs-heading"
              eyebrow="Gulf Job Board · 15 Active Sectors"
              titlePrefix="Latest openings across the"
              highlightedTopic="Gulf."
              description={
                <>
                  Filter active openings by country. Every listing is screened for{" "}
                  <strong className="font-bold text-gulfblue-deep dark:text-white">
                    zero candidate fees
                  </strong>{" "}
                  and clear <strong className="font-bold text-gulfblue-deep dark:text-white">qualification &amp; salary transparency</strong>.
                </>
              }
              action={
                <Link
                  href="/jobs"
                  className="btn-3d inline-flex items-center gap-1.5 rounded-lg border border-gulfblue-mid bg-gulfblue px-4 py-2 text-xs font-bold text-white hover:bg-gulfblue-deep"
                >
                  <span>Filter all jobs</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              }
            />

            {/* 6 GCC Country Filter Tabs (3D Maroon Tabs) */}
            <div
              role="tablist"
              aria-label="Filter jobs by GCC country"
              className="mt-7 flex flex-wrap gap-2.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCountry === "all"}
                onClick={() => setSelectedCountry("all")}
                className={`rounded-lg px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider ${
                  selectedCountry === "all" ? "tab-maroon-3d-active" : "tab-maroon-3d"
                }`}
              >
                All GCC
              </button>
              {GCC_COUNTRIES.map((country) => {
                const active = selectedCountry === country.name;
                return (
                  <button
                    key={country.code}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCountry(country.name)}
                    className={`rounded-lg px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider ${
                      active ? "tab-maroon-3d-active" : "tab-maroon-3d"
                    }`}
                  >
                    {country.name}
                  </button>
                );
              })}
            </div>

            <div className="mt-7">
              {showDevSamples ? (
                <DevSampleBanner context="15-sector Gulf sample job listings" />
              ) : null}

              {visibleJobs.length === 0 ? (
                <EmptyState
                  title="No active openings in this country yet"
                  description="We only publish employer-submitted, admin-verified, or permitted-feed listings with active expiry dates. Employers can post roles directly."
                  action={
                    <LinkButton href="/post-a-job" variant="secondary" size="md">
                      Post a Gulf Job
                    </LinkButton>
                  }
                />
              ) : (
                <div className="perspective-stage grid grid-cols-1 gap-5 md:grid-cols-2">
                  {visibleJobs.map((job) => {
                    const visual = JOB_IMAGE_BY_CATEGORY[job.category] ?? JOB_IMAGE_BY_CATEGORY["office-administration"];
                    return (
                    <article
                      key={job.id}
                      className="card-3d group flex flex-col justify-between rounded-xl p-5 sm:p-6"
                    >
                      <div>
                        <div className="relative mb-4 h-36 overflow-hidden rounded-lg border border-gulfblue-border/70 sm:h-40">
                          <Image src={visual.src} alt={visual.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#23120f]/65 via-transparent to-transparent" />
                          <span className="absolute bottom-2 left-3 rounded-full border border-white/30 bg-black/45 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">{job.categoryLabel}</span>
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="rounded-md bg-gulfblue-soft px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-gulfblue-deep dark:bg-surface-alt dark:text-blue-200">
                              {job.categoryLabel}
                            </span>
                            {job.isFeatured ? (
                              <span className="rounded-md border border-maroon/30 bg-maroon-light px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-maroon dark:border-maroon-soft/35 dark:bg-maroon/30 dark:text-[#FFD6DE]">
                                Featured
                              </span>
                            ) : null}
                          </div>
                          {job.isSample ? (
                            <span className="rounded-md border border-hairline/25 bg-canvas px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-subtle">
                              Sample Listing
                            </span>
                          ) : job.isVerifiedEmployer ? (
                            <span className="rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                              Verified Employer
                            </span>
                          ) : null}
                        </div>

                        <h3 className="mt-3 text-xl font-bold leading-snug text-gulfblue-deep transition-colors group-hover:text-maroon dark:text-white dark:group-hover:text-maroon-soft">
                          <Link href={`/jobs/${job.slug}`}>{job.title}</Link>
                        </h3>

                        <p className="mt-1 text-sm font-semibold text-ink-muted">{job.company}</p>

                        <div className="mt-3.5 flex flex-wrap gap-1.5">
                          {job.certificates.map((cert) => (
                            <span
                              key={cert}
                              className="inline-flex items-center gap-1 rounded-md border border-gulfblue-border/80 bg-canvas px-2.5 py-0.5 text-[11px] font-semibold text-gulfblue-deep dark:border-hairline/20 dark:text-blue-100"
                            >
                              <ShieldCheck className="h-3 w-3 text-maroon dark:text-maroon-soft" aria-hidden="true" />
                              {cert}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gulfblue-border/75 pt-4 text-xs text-ink-subtle dark:border-hairline/15">
                        <div className="flex flex-wrap items-center gap-4 font-medium">
                          <span className="inline-flex items-center gap-1 text-ink-muted">
                            <MapPin className="h-3.5 w-3.5 text-gulfblue-mid" aria-hidden="true" />
                            <strong className="font-semibold text-ink">
                              {job.city}, {job.country}
                            </strong>
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Briefcase className="h-3.5 w-3.5 text-gulfblue-mid" aria-hidden="true" />
                            {job.experienceLevel}
                          </span>
                        </div>
                        <span className="rounded-md bg-gulfblue-soft px-2.5 py-1 font-mono text-xs font-bold text-gulfblue-deep dark:bg-surface-alt dark:text-white">
                          {job.salaryMin.toLocaleString("en-US")}–{job.salaryMax.toLocaleString("en-US")}{" "}
                          {job.salaryCurrency}/mo
                        </span>
                      </div>
                    </article>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
