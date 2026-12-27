"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Info, ShieldAlert } from "lucide-react";
import { GCC_COUNTRIES } from "@/config/site";
import {
  GCC_SALARY_BENCHMARKS,
  SALARY_GUIDE_METADATA,
  type ExperienceBand,
} from "@/data/salary-guide";
import { TopicHeader } from "@/components/ui/section-header";

const CATEGORIES = Array.from(new Set(GCC_SALARY_BENCHMARKS.map((b) => b.category)));
const EXPERIENCE_BANDS: ExperienceBand[] = [
  "Entry (0–2 yrs)",
  "Mid (3–6 yrs)",
  "Senior (7+ yrs)",
];

export function SalaryGuideClient() {
  const [country, setCountry] = useState<string>("All");
  const [category, setCategory] = useState<string>("All");
  const [experience, setExperience] = useState<string>("All");

  const filtered = useMemo(() => {
    return GCC_SALARY_BENCHMARKS.filter((row) => {
      if (country !== "All" && row.country !== country) return false;
      if (category !== "All" && row.category !== category) return false;
      if (experience !== "All" && row.experience !== experience) return false;
      return true;
    });
  }, [country, category, experience]);

  // Country comparison snapshot for Mid-Level HSE roles across all 6 GCC nations
  const hseComparison = useMemo(
    () =>
      GCC_SALARY_BENCHMARKS.filter(
        (row) => row.category === "HSE & Safety" && row.experience === "Mid (3–6 yrs)"
      ),
    []
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="section-blue-3d rounded-2xl p-6 sm:p-8 lg:p-10">
        <TopicHeader
          as="h1"
          eyebrow={`Indicative GCC Compensation Reference · Updated ${SALARY_GUIDE_METADATA.lastUpdated}`}
          titlePrefix="GCC salary"
          highlightedTopic="guide."
          description={
            <>
              Compare estimated{" "}
              <strong className="font-bold text-gulfblue-deep dark:text-white">
                monthly compensation ranges
              </strong>{" "}
              across <strong className="font-bold text-gulfblue-deep dark:text-white">UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain</strong> in local currencies (
              <strong className="font-bold text-maroon dark:text-maroon-soft">AED, SAR, QAR, OMR, KWD, BHD</strong>) and USD reference equivalents.
            </>
          }
        />

        {/* Quick Country Maroon Tabs */}
        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter salary guide by country">
          <button
            type="button"
            role="tab"
            aria-selected={country === "All"}
            onClick={() => setCountry("All")}
            className={`rounded-lg px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider ${
              country === "All" ? "tab-maroon-3d-active" : "tab-maroon-3d"
            }`}
          >
            All 6 GCC
          </button>
          {GCC_COUNTRIES.map((c) => (
            <button
              key={c.code}
              type="button"
              role="tab"
              aria-selected={country === c.name}
              onClick={() => setCountry(c.name)}
              className={`rounded-lg px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider ${
                country === c.name ? "tab-maroon-3d-active" : "tab-maroon-3d"
              }`}
            >
              {c.name} ({c.currency})
            </button>
          ))}
        </div>

        {/* Prominent Estimate & Methodology Notice */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-500/35 bg-amber-500/10 p-5 text-xs leading-relaxed text-ink-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
          <div>
            <p className="font-bold text-ink">
              Estimated Market Benchmarks — Not Guaranteed Offers
            </p>
            <p className="mt-1">{SALARY_GUIDE_METADATA.sourceAndMethodology}</p>
          </div>
        </div>

        {/* 6-Country Side-by-Side Comparison (Mid-Level HSE) */}
        <section className="mt-8">
          <h2 className="text-xl font-bold text-gulfblue-deep dark:text-white">
            <span className="topic-highlight">6-Country Comparison:</span> Mid-Level HSE Roles (3–6 Years Experience — Estimated)
          </h2>
          <div className="perspective-stage mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {hseComparison.map((row) => (
              <div
                key={row.id}
                className="card-3d rounded-xl p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-base font-bold text-gulfblue-deep dark:text-white">{row.country}</span>
                  <span className="rounded-full bg-maroon-light px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-maroon dark:bg-maroon/30 dark:text-[#FFD6DE]">
                    {row.currency} · Estimate
                  </span>
                </div>
                <p className="mt-2.5 font-mono text-xl font-bold text-ink">
                  {row.monthlyMin.toLocaleString("en-US")}–{row.monthlyMax.toLocaleString("en-US")}{" "}
                  {row.currency}
                  <span className="text-xs font-normal text-ink-subtle"> / mo</span>
                </p>
                <p className="mt-1 font-mono text-xs font-semibold text-gulfblue-mid dark:text-blue-300">
                  Approx. ${row.usdApproxMin.toLocaleString("en-US")}–$
                  {row.usdApproxMax.toLocaleString("en-US")} USD / mo
                </p>
                <p className="mt-2 text-xs text-ink-muted">{row.notes}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Filter Controls */}
        <section
          aria-label="Filter salary estimates"
          className="mt-8 rounded-xl border border-gulfblue-border bg-surface/95 p-5 shadow-sm dark:border-hairline/20"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label htmlFor="sal-country" className="block text-xs font-bold text-gulfblue-deep dark:text-blue-100">
                GCC Country
              </label>
              <select
                id="sal-country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="mt-1 h-10 w-full rounded-lg border border-gulfblue-border bg-canvas px-3 text-sm text-ink focus:border-maroon focus:outline-none dark:border-hairline/25"
              >
                <option value="All">All 6 GCC Countries</option>
                {GCC_COUNTRIES.map((c) => (
                  <option key={c.code} value={c.name}>{c.name} ({c.currency})</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="sal-category" className="block text-xs font-bold text-gulfblue-deep dark:text-blue-100">
                Professional Sector
              </label>
              <select
                id="sal-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1 h-10 w-full rounded-lg border border-gulfblue-border bg-canvas px-3 text-sm text-ink focus:border-maroon focus:outline-none dark:border-hairline/25"
              >
                <option value="All">All Sectors</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="sal-exp" className="block text-xs font-bold text-gulfblue-deep dark:text-blue-100">
                Experience Level
              </label>
              <select
                id="sal-exp"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="mt-1 h-10 w-full rounded-lg border border-gulfblue-border bg-canvas px-3 text-sm text-ink focus:border-maroon focus:outline-none dark:border-hairline/25"
              >
                <option value="All">All Experience Levels</option>
                {EXPERIENCE_BANDS.map((exp) => (
                  <option key={exp} value={exp}>{exp}</option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Detailed Table */}
        <div className="mt-6 overflow-x-auto rounded-xl border border-gulfblue-border bg-surface shadow-sm dark:border-hairline/20">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-gulfblue-border bg-gulfblue-deep font-mono text-[11px] font-bold uppercase tracking-wider text-white">
              <tr>
                <th className="px-4 py-3.5">Country</th>
                <th className="px-4 py-3.5">Role &amp; Sector</th>
                <th className="px-4 py-3.5">Experience</th>
                <th className="px-4 py-3.5">Estimated Monthly Range</th>
                <th className="px-4 py-3.5">Approx. USD / Mo</th>
                <th className="px-4 py-3.5">Market Context</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gulfblue-border/60 dark:divide-hairline/15">
              {filtered.map((row) => (
                <tr key={row.id} className="transition-colors hover:bg-gulfblue-mist/70 dark:hover:bg-canvas/50">
                  <td className="px-4 py-3.5 font-bold text-gulfblue-deep dark:text-white">{row.country}</td>
                  <td className="px-4 py-3.5">
                    <p className="font-bold text-ink">{row.roleTitle}</p>
                    <p className="text-xs font-medium text-maroon dark:text-maroon-soft">{row.category}</p>
                  </td>
                  <td className="px-4 py-3.5 text-xs font-semibold text-ink-muted">{row.experience}</td>
                  <td className="px-4 py-3.5 font-mono text-xs font-bold text-gulfblue-deep dark:text-white">
                    {row.monthlyMin.toLocaleString("en-US")}–{row.monthlyMax.toLocaleString("en-US")}{" "}
                    {row.currency}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs font-semibold text-ink-muted">
                    ${row.usdApproxMin.toLocaleString("en-US")}–$
                    {row.usdApproxMax.toLocaleString("en-US")}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-ink-subtle">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 rounded-xl border border-gulfblue-border bg-surface p-5 text-xs text-ink-muted shadow-sm dark:border-hairline/20 sm:flex-row sm:items-center">
          <p className="flex items-start gap-2">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-maroon dark:text-maroon-soft" aria-hidden="true" />
            <span>
              Estimating end-of-service payout in the UAE? Remember statutory gratuity is calculated on{" "}
              <strong className="font-bold text-ink">basic salary only</strong> (excluding housing &amp; transport allowances).
            </span>
          </p>
          <Link
            href="/tools/uae-gratuity-calculator"
            className="tab-maroon-3d-active shrink-0 rounded-lg px-4 py-2 font-bold"
          >
            Open UAE Gratuity Calculator →
          </Link>
        </div>
      </div>
    </div>
  );
}
