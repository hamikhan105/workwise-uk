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
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="border-b border-hairline/15 pb-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
          — Indicative GCC Compensation Reference · Updated {SALARY_GUIDE_METADATA.lastUpdated}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-sand-ink dark:text-sand sm:text-5xl">
          GCC salary{" "}
          <em className="font-serif font-normal italic text-ink">guide.</em>
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
          Compare estimated monthly compensation ranges across UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain in local currencies (AED, SAR, QAR, OMR, KWD, BHD) and USD reference equivalents.
        </p>
      </div>

      {/* Prominent Estimate & Methodology Notice */}
      <div className="mt-6 flex items-start gap-3 rounded-md border border-amber-500/35 bg-amber-500/10 p-5 text-xs leading-relaxed text-ink-muted">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
        <div>
          <p className="font-semibold text-ink">
            Estimated Market Benchmarks — Not Guaranteed Offers
          </p>
          <p className="mt-1">{SALARY_GUIDE_METADATA.sourceAndMethodology}</p>
        </div>
      </div>

      {/* 6-Country Side-by-Side Comparison (Mid-Level HSE) */}
      <section className="mt-8">
        <h2 className="text-xl font-semibold text-sand-ink dark:text-sand">
          6-Country Comparison: Mid-Level HSE Roles (3–6 Years Experience — Estimated)
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hseComparison.map((row) => (
            <div
              key={row.id}
              className="rounded-md border border-hairline/20 bg-surface p-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-ink">{row.country}</span>
                <span className="rounded bg-canvas px-2 py-0.5 font-mono text-[10px] uppercase text-ink-subtle">
                  {row.currency} · Estimate
                </span>
              </div>
              <p className="mt-2 font-mono text-xl font-semibold text-ink">
                {row.monthlyMin.toLocaleString("en-US")}–{row.monthlyMax.toLocaleString("en-US")}{" "}
                {row.currency}
                <span className="text-xs font-normal text-ink-subtle"> / mo</span>
              </p>
              <p className="mt-1 font-mono text-xs text-ink-subtle">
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
        className="mt-10 rounded-md border border-hairline/20 bg-surface p-5"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label htmlFor="sal-country" className="block text-xs font-medium text-ink">
              GCC Country
            </label>
            <select
              id="sal-country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
            >
              <option value="All">All 6 GCC Countries</option>
              {GCC_COUNTRIES.map((c) => (
                <option key={c.code} value={c.name}>{c.name} ({c.currency})</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="sal-category" className="block text-xs font-medium text-ink">
              Professional Sector
            </label>
            <select
              id="sal-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
            >
              <option value="All">All Sectors</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="sal-exp" className="block text-xs font-medium text-ink">
              Experience Level
            </label>
            <select
              id="sal-exp"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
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
      <div className="mt-6 overflow-x-auto rounded-md border border-hairline/20 bg-surface">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-hairline/20 bg-canvas font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
            <tr>
              <th className="px-4 py-3">Country</th>
              <th className="px-4 py-3">Role &amp; Sector</th>
              <th className="px-4 py-3">Experience</th>
              <th className="px-4 py-3">Estimated Monthly Range</th>
              <th className="px-4 py-3">Approx. USD / Mo</th>
              <th className="px-4 py-3">Market Context</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline/15">
            {filtered.map((row) => (
              <tr key={row.id} className="hover:bg-canvas/50">
                <td className="px-4 py-3.5 font-medium text-ink">{row.country}</td>
                <td className="px-4 py-3.5">
                  <p className="font-semibold text-ink">{row.roleTitle}</p>
                  <p className="text-xs text-ink-subtle">{row.category}</p>
                </td>
                <td className="px-4 py-3.5 text-xs text-ink-muted">{row.experience}</td>
                <td className="px-4 py-3.5 font-mono text-xs font-semibold text-ink">
                  {row.monthlyMin.toLocaleString("en-US")}–{row.monthlyMax.toLocaleString("en-US")}{" "}
                  {row.currency}
                </td>
                <td className="px-4 py-3.5 font-mono text-xs text-ink-muted">
                  ${row.usdApproxMin.toLocaleString("en-US")}–$
                  {row.usdApproxMax.toLocaleString("en-US")}
                </td>
                <td className="px-4 py-3.5 text-xs text-ink-subtle">{row.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 flex flex-col justify-between gap-4 rounded-md border border-hairline/20 bg-surface p-5 text-xs text-ink-muted sm:flex-row sm:items-center">
        <p className="flex items-start gap-2">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-sand-ink dark:text-sand" aria-hidden="true" />
          <span>
            Estimating end-of-service payout in the UAE? Remember statutory gratuity is calculated on <strong>basic salary only</strong> (excluding housing &amp; transport allowances).
          </span>
        </p>
        <Link
          href="/tools/uae-gratuity-calculator"
          className="shrink-0 font-semibold text-electric hover:underline"
        >
          Open UAE Gratuity Calculator →
        </Link>
      </div>
    </div>
  );
}
