"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, MapPin, ShieldCheck } from "lucide-react";
import { GCC_COUNTRIES } from "@/config/site";
import type { PlatformJob } from "@/lib/jobs-repository";
import { DevSampleBanner, EmptyState } from "@/components/ui/states";
import { LinkButton } from "@/components/ui/button";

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
      className="border-b border-hairline/15 bg-canvas py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
              — Gulf Job Board · 15 Sectors
            </p>
            <h2
              id="latest-jobs-heading"
              className="mt-2 text-3xl font-semibold tracking-tight text-sand-ink dark:text-sand sm:text-4xl"
            >
              Latest openings across the{" "}
              <em className="font-serif font-normal italic text-ink">Gulf.</em>
            </h2>
          </div>
          <Link
            href="/jobs"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-electric hover:text-electric-hover"
          >
            <span>Filter all jobs</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* 6 GCC Country Filter Buttons */}
        <div
          role="group"
          aria-label="Filter jobs by GCC country"
          className="mt-7 flex flex-wrap gap-2"
        >
          <button
            type="button"
            aria-pressed={selectedCountry === "all"}
            onClick={() => setSelectedCountry("all")}
            className={`rounded border px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
              selectedCountry === "all"
                ? "border-electric bg-electric text-white"
                : "border-hairline/20 bg-surface text-ink-muted hover:border-hairline/40 hover:text-ink"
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
                aria-pressed={active}
                onClick={() => setSelectedCountry(country.name)}
                className={`rounded border px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                  active
                    ? "border-electric bg-electric text-white"
                    : "border-hairline/20 bg-surface text-ink-muted hover:border-hairline/40 hover:text-ink"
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
              title={selectedCountry === "all" ? "No live Gulf job listings yet" : `No live listings in ${selectedCountry} yet`}
              description="This board only displays active, approved employer or authorized-feed vacancies. We do not present sample or unverified roles as real jobs. Employer publishing will open once secure job storage is connected."
              action={
                <LinkButton href="/contact" variant="outline" size="md">
                  Contact Employer Desk
                </LinkButton>
              }
            />
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {visibleJobs.map((job) => (
                <article
                  key={job.id}
                  className="group flex flex-col justify-between rounded-md border border-hairline/15 bg-surface p-5 transition-colors hover:border-electric/50"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded bg-surface-alt px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                          {job.categoryLabel}
                        </span>
                        {job.isFeatured ? (
                          <span className="rounded border border-sand/40 bg-sand/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-sand-ink dark:text-sand">
                            Featured
                          </span>
                        ) : null}
                      </div>
                      {job.isSample ? (
                        <span className="rounded border border-hairline/25 bg-canvas px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                          Sample Listing
                        </span>
                      ) : job.isVerifiedEmployer ? (
                        <span className="rounded border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                          Verified Employer
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-3 text-xl font-semibold leading-snug text-ink group-hover:text-electric">
                      <Link href={`/jobs/${job.slug}`}>{job.title}</Link>
                    </h3>

                    <p className="mt-1 text-sm text-ink-muted">{job.company}</p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {job.certificates.map((cert) => (
                        <span
                          key={cert}
                          className="inline-flex items-center gap-1 rounded border border-hairline/15 bg-canvas px-2 py-0.5 text-[11px] text-ink-muted"
                        >
                          <ShieldCheck className="h-3 w-3 text-sand-ink dark:text-sand" aria-hidden="true" />
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline/15 pt-4 text-xs text-ink-subtle">
                    <div className="flex flex-wrap items-center gap-4">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {job.city}, {job.country}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        {job.experienceLevel}
                      </span>
                    </div>
                    <span className="font-mono font-medium text-ink">
                      {job.salaryMin.toLocaleString("en-US")}–{job.salaryMax.toLocaleString("en-US")}{" "}
                      {job.salaryCurrency}/mo
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
