"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  Briefcase,
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  Filter,
  GraduationCap,
  MapPin,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import {
  CERTIFICATIONS_AND_LICENSES,
  EXPERIENCE_LEVELS,
  GCC_COUNTRIES,
  JOB_CATEGORIES,
  JOB_TYPES,
  QUALIFICATION_LEVELS,
} from "@/config/site";
import type { PlatformJob } from "@/lib/jobs-repository";
import { DevSampleBanner, EmptyState } from "@/components/ui/states";
import { Button, LinkButton } from "@/components/ui/button";
import { AdSlot } from "@/components/ui/ad-slot";
import { TopicHeader } from "@/components/ui/section-header";
import { Tilt3DCard } from "@/components/ui/tilt-3d-card";

interface JobsBoardProps {
  jobs: PlatformJob[];
  showDevSamples: boolean;
}

const PAGE_SIZE = 10;

const SALARY_OPTIONS = [
  { value: 0, label: "Any monthly salary" },
  { value: 500, label: "1,800+ AED / SAR ($500+)" },
  { value: 1000, label: "3,700+ AED / SAR ($1,000+)" },
  { value: 2000, label: "7,300+ AED / SAR ($2,000+)" },
  { value: 3500, label: "12,800+ AED / SAR ($3,500+)" },
  { value: 5000, label: "18,300+ AED / SAR ($5,000+)" },
];

const DATE_OPTIONS = [
  { value: "all", label: "Posted any time" },
  { value: "1", label: "Last 24 hours" },
  { value: "7", label: "Last 7 days" },
  { value: "30", label: "Last 30 days" },
];

export function JobsBoard({ jobs, showDevSamples }: JobsBoardProps) {
  const searchParams = useSearchParams();

  const [keyword, setKeyword] = useState(searchParams.get("q") ?? "");
  const [country, setCountry] = useState(searchParams.get("country") ?? "");
  const [city, setCity] = useState(searchParams.get("city") ?? "");
  const [category, setCategory] = useState(searchParams.get("category") ?? "");
  const [experience, setExperience] = useState(searchParams.get("experience") ?? "");
  const [qualification, setQualification] = useState(searchParams.get("qualification") ?? "");
  const [certificate, setCertificate] = useState(searchParams.get("certificate") ?? "");
  const [jobType, setJobType] = useState(searchParams.get("jobType") ?? "");
  const [minSalaryUsd, setMinSalaryUsd] = useState<number>(0);
  const [postedWithinDays, setPostedWithinDays] = useState<string>("all");
  const [page, setPage] = useState(1);

  const availableCities = useMemo(() => {
    if (!country) {
      return GCC_COUNTRIES.flatMap((c) => c.cities);
    }
    return GCC_COUNTRIES.find((c) => c.name === country)?.cities ?? [];
  }, [country]);

  const activeCategoryObj = useMemo(
    () => JOB_CATEGORIES.find((c) => c.slug === category) ?? null,
    [category]
  );

  const filteredJobs = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    const now = Date.now();

    return jobs.filter((job) => {
      if (q) {
        const haystack = [
          job.title,
          job.company,
          job.city,
          job.country,
          job.categoryLabel,
          job.qualification,
          job.contractType,
          job.referenceCode,
          ...job.certificates,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (country && job.country !== country) return false;
      if (city && job.city.toLowerCase() !== city.toLowerCase()) return false;
      if (category && job.category !== category) return false;
      if (experience && job.experienceLevel !== experience) return false;
      if (qualification && job.qualification !== qualification) return false;
      if (jobType && job.contractType !== jobType) return false;
      if (certificate && !job.certificates.includes(certificate)) return false;
      if (minSalaryUsd > 0 && job.salaryUsdMonthly < minSalaryUsd) return false;

      if (postedWithinDays !== "all") {
        const days = Number(postedWithinDays);
        const ageMs = now - Date.parse(job.postedAt);
        if (ageMs > days * 24 * 60 * 60 * 1000) return false;
      }

      return true;
    });
  }, [
    jobs,
    keyword,
    country,
    city,
    category,
    experience,
    qualification,
    jobType,
    certificate,
    minSalaryUsd,
    postedWithinDays,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedJobs = filteredJobs.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const resetFilters = () => {
    setKeyword("");
    setCountry("");
    setCity("");
    setCategory("");
    setExperience("");
    setQualification("");
    setCertificate("");
    setJobType("");
    setMinSalaryUsd(0);
    setPostedWithinDays("all");
    setPage(1);
  };

  const hasActiveFilters = Boolean(
    keyword ||
      country ||
      city ||
      category ||
      experience ||
      qualification ||
      certificate ||
      jobType ||
      minSalaryUsd > 0 ||
      postedWithinDays !== "all"
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      {/* Royal Blue 3D Banner Header with Job Photography */}
      <div className="section-blue-royal overflow-hidden rounded-2xl border border-blue-300/30 p-6 text-white sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <TopicHeader
              as="h1"
              dark
              eyebrow="15 GCC Job Sectors · 6 Gulf Countries"
              titlePrefix="Find Gulf jobs,"
              highlightedTopic="transparently."
              description={
                <>
                  Search vetted roles across{" "}
                  <strong className="font-bold text-white">
                    HSE &amp; Safety, Civil, Mechanical, Electrical &amp; Environmental Engineering
                  </strong>
                  , Oil &amp; Gas, Construction,{" "}
                  <strong className="font-bold text-white">
                    Healthcare, Nursing, HVAC, IT, Logistics, Security, Hospitality, and Finance
                  </strong>{" "}
                  in <strong className="font-bold text-white">UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain</strong>.
                </>
              }
            />
            <div className="mt-5 flex flex-wrap gap-3">
              <LinkButton href="/post-a-job" variant="secondary" size="md">
                Post a Job
              </LinkButton>
              <LinkButton
                href="/tools/cv-builder"
                variant="outline"
                size="md"
                className="border-blue-200/40 bg-white/10 text-white hover:border-white/75 hover:bg-white/20"
              >
                Build Free Gulf CV
              </LinkButton>
            </div>
          </div>

          <div className="perspective-stage hidden lg:col-span-4 lg:block">
            <Tilt3DCard maxTilt={6} className="rounded-xl">
              <div className="img-3d-frame relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-blue-200/35">
                <Image
                  src="/images/jobs-engineering-oilgas.jpg"
                  alt="Engineers inspecting modern industrial and energy projects across the GCC"
                  fill
                  sizes="32vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#08214A]/80 via-transparent to-transparent"
                />
                <span className="absolute bottom-2.5 left-3 rounded-full bg-maroon/95 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                  Zero Candidate Fees
                </span>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </div>

      {/* Zero-Fee Scam Warning Banner */}
      <div className="mt-6 flex items-start gap-3 rounded-xl border border-maroon/25 bg-maroon-light/65 p-4 text-xs leading-relaxed text-ink-muted shadow-sm dark:border-maroon-soft/30 dark:bg-maroon/20">
        <ShieldAlert
          className="mt-0.5 h-4 w-4 shrink-0 text-maroon dark:text-maroon-soft"
          aria-hidden="true"
        />
        <p>
          <strong className="font-bold text-maroon dark:text-[#FFD6DE]">Applicant Safety Notice:</strong>{" "}
          Gulf Opportunities <strong className="font-bold text-ink">never charges job seekers</strong>. Never pay recruitment, visa stamping, or medical fees to any employer or agent. Use the{" "}
          <strong className="font-bold text-ink">Report</strong> button on any job page if asked for money.
        </p>
      </div>

      {/* Quick 15-Sector Horizontal 3D Maroon Filter Tabs */}
      <div className="mt-6 flex flex-wrap gap-2" aria-label="Quick category filter">
        <button
          type="button"
          onClick={() => {
            setCategory("");
            setPage(1);
          }}
          className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
            category === "" ? "tab-maroon-3d-active" : "tab-maroon-3d"
          }`}
        >
          All 15 Sectors
        </button>
        {JOB_CATEGORIES.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => {
              setCategory(cat.slug);
              setPage(1);
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
              category === cat.slug ? "tab-maroon-3d-active" : "tab-maroon-3d"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Precision Blue 3D Filter Panel */}
      <section
        aria-label="Job filters"
        className="section-blue-3d mt-5 rounded-2xl p-5 sm:p-6"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-gulfblue-deep dark:text-blue-200">
            <Filter className="h-3.5 w-3.5 text-maroon" aria-hidden="true" />
            <span>
              Search &amp; Precision Filters (<strong>{filteredJobs.length}</strong> matching)
            </span>
          </div>
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-maroon hover:underline dark:text-maroon-soft"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset all filters
            </button>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {/* Keyword */}
          <div className="relative sm:col-span-2 lg:col-span-2">
            <label htmlFor="jobs-keyword" className="sr-only">
              Keyword
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gulfblue-mid"
              aria-hidden="true"
            />
            <input
              id="jobs-keyword"
              type="search"
              value={keyword}
              onChange={(e) => {
                setKeyword(e.target.value);
                setPage(1);
              }}
              placeholder="Role, skill, ref code, or company..."
              className="h-10 w-full rounded-lg border border-gulfblue-border bg-surface pl-9 pr-3 text-sm text-ink placeholder:text-ink-subtle focus:border-maroon focus:outline-none dark:border-hairline/25 dark:bg-canvas"
            />
          </div>

          {/* Country */}
          <div>
            <label htmlFor="jobs-country" className="sr-only">
              Country
            </label>
            <select
              id="jobs-country"
              value={country}
              onChange={(e) => {
                setCountry(e.target.value);
                setCity("");
                setPage(1);
              }}
              className="h-10 w-full rounded-lg border border-gulfblue-border bg-surface px-3 text-sm text-ink focus:border-maroon focus:outline-none dark:border-hairline/25 dark:bg-canvas"
            >
              <option value="">All 6 GCC Countries</option>
              {GCC_COUNTRIES.map((c) => (
                <option key={c.code} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* City */}
          <div>
            <label htmlFor="jobs-city" className="sr-only">
              City
            </label>
            <select
              id="jobs-city"
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                setPage(1);
              }}
              className="h-10 w-full rounded-lg border border-gulfblue-border bg-surface px-3 text-sm text-ink focus:border-maroon focus:outline-none dark:border-hairline/25 dark:bg-canvas"
            >
              <option value="">All Cities</option>
              {availableCities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Category */}
          <div>
            <label htmlFor="jobs-category" className="sr-only">
              Job Category
            </label>
            <select
              id="jobs-category"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setPage(1);
              }}
              className="h-10 w-full rounded-lg border border-gulfblue-border bg-surface px-3 text-sm text-ink focus:border-maroon focus:outline-none dark:border-hairline/25 dark:bg-canvas"
            >
              <option value="">All 15 Job Categories</option>
              {JOB_CATEGORIES.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          {/* Experience */}
          <div>
            <label htmlFor="jobs-experience" className="sr-only">
              Experience
            </label>
            <select
              id="jobs-experience"
              value={experience}
              onChange={(e) => {
                setExperience(e.target.value);
                setPage(1);
              }}
              className="h-10 w-full rounded-lg border border-gulfblue-border bg-surface px-3 text-sm text-ink focus:border-maroon focus:outline-none dark:border-hairline/25 dark:bg-canvas"
            >
              <option value="">Any Experience</option>
              {EXPERIENCE_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>

          {/* Qualification */}
          <div>
            <label htmlFor="jobs-qualification" className="sr-only">
              Qualification
            </label>
            <select
              id="jobs-qualification"
              value={qualification}
              onChange={(e) => {
                setQualification(e.target.value);
                setPage(1);
              }}
              className="h-10 w-full rounded-lg border border-gulfblue-border bg-surface px-3 text-sm text-ink focus:border-maroon focus:outline-none dark:border-hairline/25 dark:bg-canvas"
            >
              <option value="">Any Qualification</option>
              {QUALIFICATION_LEVELS.map((q) => (
                <option key={q} value={q}>
                  {q}
                </option>
              ))}
            </select>
          </div>

          {/* Certification */}
          <div>
            <label htmlFor="jobs-certificate" className="sr-only">
              Certification or License
            </label>
            <select
              id="jobs-certificate"
              value={certificate}
              onChange={(e) => {
                setCertificate(e.target.value);
                setPage(1);
              }}
              className="h-10 w-full rounded-lg border border-gulfblue-border bg-surface px-3 text-sm text-ink focus:border-maroon focus:outline-none dark:border-hairline/25 dark:bg-canvas"
            >
              <option value="">Any Certification / License</option>
              {CERTIFICATIONS_AND_LICENSES.map((cert) => (
                <option key={cert} value={cert}>
                  {cert}
                </option>
              ))}
            </select>
          </div>

          {/* Employment Type */}
          <div>
            <label htmlFor="jobs-type" className="sr-only">
              Employment Type
            </label>
            <select
              id="jobs-type"
              value={jobType}
              onChange={(e) => {
                setJobType(e.target.value);
                setPage(1);
              }}
              className="h-10 w-full rounded-lg border border-gulfblue-border bg-surface px-3 text-sm text-ink focus:border-maroon focus:outline-none dark:border-hairline/25 dark:bg-canvas"
            >
              <option value="">Any Employment Type</option>
              {JOB_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          {/* Salary + Date Posted */}
          <div className="grid grid-cols-2 gap-2">
            <select
              aria-label="Minimum Salary"
              value={minSalaryUsd}
              onChange={(e) => {
                setMinSalaryUsd(Number(e.target.value));
                setPage(1);
              }}
              className="h-10 w-full rounded-lg border border-gulfblue-border bg-surface px-2 text-xs text-ink focus:border-maroon focus:outline-none dark:border-hairline/25 dark:bg-canvas"
            >
              {SALARY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <select
              aria-label="Posted Date"
              value={postedWithinDays}
              onChange={(e) => {
                setPostedWithinDays(e.target.value);
                setPage(1);
              }}
              className="h-10 w-full rounded-lg border border-gulfblue-border bg-surface px-2 text-xs text-ink focus:border-maroon focus:outline-none dark:border-hairline/25 dark:bg-canvas"
            >
              {DATE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {activeCategoryObj ? (
          <div className="mt-4 border-t border-gulfblue-border/75 pt-3">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-gulfblue-deep dark:text-blue-200">
              Common {activeCategoryObj.label} Roles (Click to search):
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {activeCategoryObj.sampleRoles.map((roleName) => (
                <button
                  key={roleName}
                  type="button"
                  onClick={() => {
                    setKeyword(roleName);
                    setPage(1);
                  }}
                  className="tab-maroon-3d rounded-md px-2.5 py-1 text-[11px] font-bold"
                >
                  {roleName}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </section>

      <AdSlot slotKey="jobs_inline" label="Jobs Directory Slot" />

      {showDevSamples ? (
        <DevSampleBanner context="GCC sample job listings (never shown as verified employers)" />
      ) : null}

      {/* Results */}
      {paginatedJobs.length === 0 ? (
        <EmptyState
          title="No active Gulf jobs match your current filters"
          description="We only publish real, non-expired employer submissions or authorized feed listings once approved. Widen your filters or post a vacancy directly."
          action={
            hasActiveFilters ? (
              <Button type="button" variant="outline" size="md" onClick={resetFilters}>
                Clear all filters
              </Button>
            ) : (
              <LinkButton href="/post-a-job" variant="secondary" size="md">
                Post a Job
              </LinkButton>
            )
          }
        />
      ) : (
        <>
          <div className="perspective-stage space-y-4">
            {paginatedJobs.map((job) => (
              <article
                key={job.id}
                className="card-3d rounded-xl p-5 sm:p-6"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-gulfblue-soft px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-gulfblue-deep dark:bg-surface-alt dark:text-blue-200">
                        {job.categoryLabel}
                      </span>
                      <span className="rounded-md border border-gulfblue-border/80 bg-canvas px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted dark:border-hairline/20">
                        {job.contractType}
                      </span>
                      <span className="font-mono text-[10px] text-ink-subtle">
                        Ref: <strong>{job.referenceCode}</strong>
                      </span>
                      {job.isFeatured ? (
                        <span className="rounded-md border border-maroon/30 bg-maroon-light px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-maroon dark:border-maroon-soft/35 dark:bg-maroon/30 dark:text-[#FFD6DE]">
                          Featured
                        </span>
                      ) : null}
                      {job.isSample ? (
                        <span className="rounded-md border border-amber-500/35 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                          Sample Preview
                        </span>
                      ) : job.isVerifiedEmployer ? (
                        <span className="rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                          Verified Employer
                        </span>
                      ) : null}
                    </div>

                    <h2 className="mt-2.5 text-xl font-bold text-gulfblue-deep sm:text-2xl dark:text-white">
                      <Link href={`/jobs/${job.slug}`} className="transition-colors hover:text-maroon dark:hover:text-maroon-soft">
                        {job.title}
                      </Link>
                    </h2>

                    <p className="mt-1 text-sm font-semibold text-ink-muted">
                      {job.company} · <span className="font-normal text-ink-subtle">{job.sourceName}</span>
                    </p>

                    <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-ink-subtle">
                      {job.summary}
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded-md border border-gulfblue-border/75 bg-canvas px-2.5 py-0.5 text-xs font-medium text-ink-muted dark:border-hairline/20">
                        <GraduationCap className="h-3.5 w-3.5 text-gulfblue-mid" aria-hidden="true" />
                        {job.qualification}
                      </span>
                      {job.certificates.map((cert) => (
                        <span
                          key={cert}
                          className="inline-flex items-center gap-1 rounded-md border border-gulfblue-border/75 bg-canvas px-2.5 py-0.5 text-xs font-semibold text-gulfblue-deep dark:border-hairline/20 dark:text-blue-100"
                        >
                          <ShieldCheck
                            className="h-3.5 w-3.5 text-maroon dark:text-maroon-soft"
                            aria-hidden="true"
                          />
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col items-start gap-2 border-t border-gulfblue-border/70 pt-4 sm:items-end sm:border-t-0 sm:pt-0">
                    {job.salaryMax > 0 ? (
                      <p className="rounded-lg bg-gulfblue-soft px-3 py-1 font-mono text-sm font-bold text-gulfblue-deep dark:bg-surface-alt dark:text-white">
                        {job.salaryMin.toLocaleString("en-US")}–
                        {job.salaryMax.toLocaleString("en-US")} {job.salaryCurrency}
                        <span className="text-xs font-normal text-ink-subtle"> / mo</span>
                      </p>
                    ) : (
                      <p className="font-mono text-xs text-ink-subtle">Salary not disclosed</p>
                    )}
                    <div className="flex flex-wrap gap-3 text-xs text-ink-muted sm:justify-end">
                      <span className="inline-flex items-center gap-1 font-semibold text-ink">
                        <MapPin className="h-3.5 w-3.5 text-gulfblue-mid" aria-hidden="true" />
                        {job.city}, {job.country}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Briefcase className="h-3.5 w-3.5 text-gulfblue-mid" aria-hidden="true" />
                        {job.experienceLevel}
                      </span>
                    </div>
                    <p className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-subtle">
                      <CalendarClock className="h-3 w-3" aria-hidden="true" />
                      Deadline <strong>{job.expiresAt.slice(0, 10)}</strong>
                    </p>
                    <LinkButton href={`/jobs/${job.slug}`} variant="secondary" size="sm" className="mt-1">
                      View Details
                    </LinkButton>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {totalPages > 1 ? (
            <nav
              aria-label="Job results pagination"
              className="mt-8 flex items-center justify-between border-t border-gulfblue-border pt-6 text-xs font-semibold text-ink-muted"
            >
              <span>
                Page <strong>{safePage}</strong> of <strong>{totalPages}</strong> ({filteredJobs.length} roles)
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="tab-maroon-3d inline-flex items-center gap-1 rounded-lg px-3.5 py-1.5 font-bold disabled:opacity-40"
                >
                  <ChevronLeft className="h-3.5 w-3.5" /> Previous
                </button>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="tab-maroon-3d inline-flex items-center gap-1 rounded-lg px-3.5 py-1.5 font-bold disabled:opacity-40"
                >
                  Next <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </nav>
          ) : null}
        </>
      )}
    </div>
  );
}
