"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Calculator,
  FileText,
  MapPin,
  Search,
  ShieldCheck,
} from "lucide-react";
import { GCC_COUNTRIES } from "@/config/site";
import { buildJobSearchHref } from "@/lib/validation";
import { Button, LinkButton } from "@/components/ui/button";

export function HeroSection() {
  const router = useRouter();
  const [keyword, setKeyword] = useState("");
  const [country, setCountry] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push(buildJobSearchHref(keyword, country));
  };

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-hairline/15 bg-charcoal text-sand-light"
    >
      {/* Darkened architectural construction crane & Gulf skyline backdrop (right side) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-editorial-grid opacity-55" />
        <svg
          viewBox="0 0 960 640"
          preserveAspectRatio="xMaxYMid slice"
          className="absolute right-0 top-0 h-full w-full max-w-[920px] opacity-35"
          fill="none"
        >
          <defs>
            <linearGradient id="heroSkyFade" x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0%" stopColor="#0A1D34" stopOpacity="1" />
              <stop offset="48%" stopColor="#0A1D34" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#D8B35A" stopOpacity="0.16" />
            </linearGradient>
            <linearGradient id="heroBottomFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0A1D34" stopOpacity="0.2" />
              <stop offset="80%" stopColor="#0A1D34" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#0A1D34" stopOpacity="1" />
            </linearGradient>
          </defs>
          <rect width="960" height="640" fill="url(#heroSkyFade)" />
          {/* Industrial tower cranes & Gulf high-rise steel lattice silhouettes */}
          <g stroke="#D8B35A" strokeOpacity="0.34" strokeWidth="1.5">
            {/* Main tower crane mast */}
            <path d="M570 620V130M592 620V130" />
            <path d="M570 150L592 172M592 150L570 172M570 194L592 216M592 194L570 216M570 238L592 260M592 238L570 260M570 282L592 304M592 282L570 304M570 326L592 348M592 326L570 348M570 370L592 392M592 370L570 392M570 414L592 436M592 414L570 436" />
            {/* Crane jib & counter-jib */}
            <path d="M350 155H845M350 173H845M581 95L365 155M581 95L820 155" />
            <path d="M400 155L418 173M440 155L458 173M480 155L498 173M520 155L538 173M620 155L638 173M660 155L678 173M700 155L718 173M740 155L758 173M780 155L798 173" />
            {/* Suspended hoist cables */}
            <path d="M745 173V310M751 173V310" strokeDasharray="3 3" />
            {/* High-rise Gulf spire & industrial framework */}
            <path d="M700 620V250L718 190L736 250V620" fill="#061426" fillOpacity="0.6" />
            <path d="M718 190V110" />
            <path d="M785 620V295H865V620" fill="#061426" fillOpacity="0.65" />
            <path d="M785 335H865M785 375H865M785 415H865M785 455H865M785 495H865" strokeOpacity="0.22" />
            {/* Secondary industrial tower */}
            <path d="M430 620V340H515V620" fill="#061426" fillOpacity="0.55" />
            <path d="M430 380H515M430 420H515M430 460H515M430 500H515" strokeOpacity="0.2" />
            {/* Power/safety lines sweeping across */}
            <path d="M290 280Q560 325 960 235" strokeOpacity="0.22" />
            <path d="M270 320Q570 368 960 288" strokeOpacity="0.18" />
          </g>
          <rect width="960" height="640" fill="url(#heroBottomFade)" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-16 lg:px-8 lg:pb-20 lg:pt-20">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-sand/50" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-sand/85">
                HSE Career &amp; Safety Platform · 6 GCC Countries
              </span>
            </div>

            <h1
              id="hero-heading"
              className="font-sans text-4xl font-semibold leading-[1.06] tracking-tight text-sand sm:text-5xl lg:text-[4rem]"
            >
              Your Gulf career,{" "}
              <em className="font-serif font-normal italic text-sand-light">
                built safely.
              </em>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-sand/80 sm:text-lg">
              Explore 15 GCC career sectors led by Health &amp; Safety (NEBOSH, IOSH, OSHA, CSP), Engineering, Oil &amp; Gas, Healthcare, Nursing, and IT across UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain — with official certification guides and free safety tools.
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <LinkButton href="/jobs" variant="primary" size="lg">
                Find GCC Jobs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton
                href="/certifications"
                variant="outline"
                size="lg"
                className="border-sand/30 bg-charcoal-surface/85 text-sand-light hover:border-sand/60 hover:bg-charcoal-elevated"
              >
                HSE Certifications
              </LinkButton>
              <LinkButton
                href="/tools"
                variant="outline"
                size="lg"
                className="border-sand/30 bg-charcoal-surface/85 text-sand-light hover:border-sand/60 hover:bg-charcoal-elevated"
              >
                Safety Tools
              </LinkButton>
            </div>

            {/* Compact GCC Job Search Bar */}
            <form
              onSubmit={handleSubmit}
              role="search"
              aria-label="Search Gulf HSE jobs"
              className="mt-7 rounded-md border border-sand/20 bg-charcoal-surface/90 p-2 backdrop-blur"
            >
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                <div className="relative sm:col-span-5">
                  <label htmlFor="hero-job-keyword" className="sr-only">
                    Job title, certificate, or skill
                  </label>
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-sand/60"
                    aria-hidden="true"
                  />
                  <input
                    id="hero-job-keyword"
                    type="text"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder="HSE Officer, Civil Engineer, DHA Nurse, Electrician..."
                    className="h-10 w-full rounded border border-transparent bg-charcoal/85 pl-9 pr-3 text-sm text-sand-light placeholder:text-sand/50 focus:border-electric focus:outline-none"
                  />
                </div>

                <div className="relative sm:col-span-4">
                  <label htmlFor="hero-job-country" className="sr-only">
                    GCC Country
                  </label>
                  <MapPin
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-sand/60"
                    aria-hidden="true"
                  />
                  <select
                    id="hero-job-country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="h-10 w-full rounded border border-transparent bg-charcoal/85 pl-9 pr-3 text-sm text-sand-light focus:border-electric focus:outline-none"
                  >
                    <option value="">All 6 GCC Countries</option>
                    {GCC_COUNTRIES.map((c) => (
                      <option key={c.code} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-3">
                  <Button type="submit" variant="primary" size="md" className="h-10 w-full">
                    Search
                  </Button>
                </div>
              </div>
            </form>

            {/* Factual 3-Column Stats Row (No fake stats or inflated claims) */}
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-sand/15 pt-6 sm:gap-6">
              <div>
                <dd className="font-sans text-2xl font-semibold tracking-tight text-sand sm:text-3xl">
                  15 Sectors
                </dd>
                <dt className="mt-1 text-xs leading-snug text-sand/65">
                  HSE, Engineering, Oil &amp; Gas, Nursing, IT &amp; more
                </dt>
              </div>
              <div>
                <dd className="font-sans text-2xl font-semibold tracking-tight text-sand sm:text-3xl">
                  6 GCC
                </dd>
                <dt className="mt-1 text-xs leading-snug text-sand/65">
                  UAE, KSA, Qatar, Oman, Kuwait &amp; Bahrain
                </dt>
              </div>
              <div>
                <dd className="font-sans text-2xl font-semibold tracking-tight text-sand sm:text-3xl">
                  0 Fees
                </dd>
                <dt className="mt-1 text-xs leading-snug text-sand/65">
                  Always free for job seekers &amp; anti-scam vetted
                </dt>
              </div>
            </dl>
          </div>

          {/* Right floating data card — modeled on the VOLTA telemetry panel */}
          <div className="lg:col-span-5 lg:pt-8">
            <div className="rounded-md border border-sand/20 bg-charcoal-deep/90 p-5 shadow-2xl backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-sand/15 pb-3.5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-sand/65">
                    GCC Professional Toolkit
                  </p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight text-sand-light">
                    OSHA · IOSH · NEBOSH
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded border border-sand/25 bg-charcoal-surface px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-sand">
                  <span className="h-1.5 w-1.5 rounded-full bg-electric" />
                  Resource hub
                </span>
              </div>

              {/* Clean Electric Blue safety KPI curve */}
              <div className="mt-4 rounded border border-sand/15 bg-charcoal/85 p-3.5">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-sand/65">
                  <span>Illustrative KPI visual · no live data</span>
                  <span className="text-sand">200k / 1M Hrs</span>
                </div>
                <svg
                  viewBox="0 0 320 76"
                  className="mt-2.5 h-16 w-full"
                  role="img"
                  aria-label="Illustrative KPI trend — not live data"
                >
                  <defs>
                    <linearGradient id="gulfBlueArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#D8B35A" stopOpacity="0.38" />
                      <stop offset="100%" stopColor="#D8B35A" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <line x1="0" y1="20" x2="320" y2="20" stroke="#D8B35A" strokeOpacity="0.1" />
                  <line x1="0" y1="45" x2="320" y2="45" stroke="#D8B35A" strokeOpacity="0.1" />
                  <line x1="0" y1="68" x2="320" y2="68" stroke="#D8B35A" strokeOpacity="0.14" />
                  <path
                    d="M0 64 L54 58 L112 52 L170 40 L235 28 L320 14 L320 74 L0 74 Z"
                    fill="url(#gulfBlueArea)"
                  />
                  <path
                    d="M0 64 L54 58 L112 52 L170 40 L235 28 L320 14"
                    fill="none"
                    stroke="#D8B35A"
                    strokeWidth="2.2"
                  />
                  <circle cx="170" cy="40" r="3" fill="#D8B35A" />
                  <circle cx="320" cy="14" r="3.5" fill="#D8B35A" stroke="#D8B35A" strokeWidth="1.5" />
                </svg>
                <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-sand/55">
                  <span>UAE Law 33</span>
                  <span>OSHA 1904</span>
                  <span>IOGP 1M</span>
                </div>
              </div>

              {/* 3 quick-launch Resource hub tool tiles */}
              <div className="mt-3.5 grid grid-cols-3 gap-2">
                <Link
                  href="/tools/cv-builder"
                  className="group rounded border border-sand/15 bg-charcoal-surface/80 p-2.5 transition-colors hover:border-electric"
                >
                  <FileText className="h-4 w-4 text-electric" aria-hidden="true" />
                  <p className="mt-2 text-xs font-medium text-sand-light group-hover:text-electric-soft">
                    CV Builder
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-sand/60">PDF Export</p>
                </Link>

                <Link
                  href="/tools/uae-gratuity-calculator"
                  className="group rounded border border-sand/15 bg-charcoal-surface/80 p-2.5 transition-colors hover:border-electric"
                >
                  <Calculator className="h-4 w-4 text-electric" aria-hidden="true" />
                  <p className="mt-2 text-xs font-medium text-sand-light group-hover:text-electric-soft">
                    UAE Gratuity
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-sand/60">Art. 51</p>
                </Link>

                <Link
                  href="/tools/trir-ltifr-calculator"
                  className="group rounded border border-sand/15 bg-charcoal-surface/80 p-2.5 transition-colors hover:border-electric"
                >
                  <ShieldCheck className="h-4 w-4 text-electric" aria-hidden="true" />
                  <p className="mt-2 text-xs font-medium text-sand-light group-hover:text-electric-soft">
                    TRIR / LTIFR
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-sand/60">HSE KPI</p>
                </Link>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-sand/15 pt-3 text-[11px] text-sand/65">
                <span>Formula &amp; official source on every tool</span>
                <Link
                  href="/disclaimer"
                  className="font-mono uppercase tracking-wider text-electric-soft hover:underline"
                >
                  Trust Rules →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Partner / Standards Strip (honest, zero fake partners or unauthorized logos) */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-sand/15 pt-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-sand/55">
            Covering GCC HSE Markets
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.16em] text-sand/75">
            <span>UAE</span>
            <span>Saudi Arabia</span>
            <span>Qatar</span>
            <span>Oman</span>
            <span>Kuwait</span>
            <span>Bahrain</span>
          </div>
          <Link
            href="/resources"
            className="text-xs font-medium text-electric-soft hover:underline"
          >
            Verify accredited training partners →
          </Link>
        </div>
      </div>
    </section>
  );
}
