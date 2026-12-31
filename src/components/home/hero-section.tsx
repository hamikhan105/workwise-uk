"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Award,
  Briefcase,
  Calculator,
  FileText,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { GCC_COUNTRIES } from "@/config/site";
import { buildJobSearchHref } from "@/lib/validation";
import { Button, LinkButton } from "@/components/ui/button";
import { Tilt3DCard } from "@/components/ui/tilt-3d-card";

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
      className="section-blue-royal relative overflow-hidden border-b border-white/15 text-white"
    >
      {/* Subtle 3D Atmospheric Grid & Ambient Glow Orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-editorial-grid opacity-50" />
        <div className="absolute inset-0 bg-hero-atmosphere" />\n        <Image src="/images/hero-gulf-careers.jpg" alt="" aria-hidden="true" fill priority sizes="100vw" className="pointer-events-none object-cover object-center opacity-[0.13] mix-blend-screen" />
        <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-orange-200/15 blur-3xl" />
        <div className="absolute -right-24 bottom-8 h-80 w-80 rounded-full bg-orange-300/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8 lg:pb-20 lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <div className="topic-badge-dark">
              <Sparkles className="h-3.5 w-3.5 text-[#F6C85F]" aria-hidden="true" />
              <span>GCC Careers &amp; HSE Safety Platform · 6 Gulf Nations</span>
            </div>

            <h1
              id="hero-heading"
              className="mt-5 font-sans text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]"
            >
              Build your{" "}
              <span className="topic-highlight-dark">
                <em className="font-serif font-normal italic">Gulf career</em>
              </span>{" "}
              with confidence.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-blue-100/95 sm:text-lg">
              Discover verified roles across{" "}
              <strong className="font-bold text-white">15 high-demand GCC job sectors</strong> — led by{" "}
              <strong className="font-bold text-white">Health &amp; Safety (NEBOSH, IOSH, OSHA, CSP)</strong>,{" "}
              <strong className="font-bold text-white">Engineering, Oil &amp; Gas, Healthcare, Nursing, and IT</strong>{" "}
              in <strong className="font-bold text-white">UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain</strong> — backed by official certification guides and{" "}
              <strong className="font-bold text-white">100% free safety tools</strong>.
            </p>

            {/* Primary CTA Buttons on the porcelain + burnt-red visual system */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <LinkButton href="/jobs" variant="secondary" size="lg">
                Find GCC Jobs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton
                href="/certifications"
                variant="outline"
                size="lg"
                className="border-blue-200/40 bg-white/10 text-white backdrop-blur-sm hover:border-white/70 hover:bg-white/20"
              >
                HSE Certifications
              </LinkButton>
              <LinkButton
                href="/tools"
                variant="outline"
                size="lg"
                className="border-blue-200/40 bg-white/10 text-white backdrop-blur-sm hover:border-white/70 hover:bg-white/20"
              >
                Free Safety Tools
              </LinkButton>
            </div>

            {/* 3D Elevated Compact GCC Job Search Bar */}
            <form
              onSubmit={handleSubmit}
              role="search"
              aria-label="Search Gulf jobs"
              className="mt-7 rounded-xl border border-white/20 bg-[#351313]/88 p-2.5 shadow-[0_18px_36px_-14px_rgba(0,0,0,0.5)] backdrop-blur-md"
            >
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                <div className="relative sm:col-span-5">
                  <label htmlFor="hero-job-keyword" className="sr-only">
                    Job title, certificate, or skill
                  </label>
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-200/80"
                    aria-hidden="true"
                  />
                  <input
                    id="hero-job-keyword"
                    type="text"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder="HSE Officer, Civil Engineer, DHA Nurse..."
                    className="h-11 w-full rounded-lg border border-white/20 bg-[#4D1515]/90 pl-9 pr-3 text-sm text-white placeholder:text-blue-200/65 transition-colors focus:border-maroon-soft focus:outline-none"
                  />
                </div>

                <div className="relative sm:col-span-4">
                  <label htmlFor="hero-job-country" className="sr-only">
                    GCC Country
                  </label>
                  <MapPin
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-200/80"
                    aria-hidden="true"
                  />
                  <select
                    id="hero-job-country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="h-11 w-full rounded-lg border border-blue-200/25 bg-[#0A2654]/90 pl-9 pr-3 text-sm text-white transition-colors focus:border-maroon-soft focus:outline-none"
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
                  <Button
                    type="submit"
                    variant="secondary"
                    size="md"
                    className="h-11 w-full font-bold"
                  >
                    Search Jobs
                  </Button>
                </div>
              </div>
            </form>

            {/* Factual 3-Column Stats Row with Bold Clarity */}
            <dl className="mt-9 grid grid-cols-3 gap-4 border-t border-blue-200/25 pt-6 sm:gap-6">
              <div className="rounded-lg border border-blue-200/15 bg-white/5 p-3 backdrop-blur-sm">
                <dd className="font-sans text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  15 Sectors
                </dd>
                <dt className="mt-1 text-xs leading-snug text-blue-100/85">
                  <strong className="text-white">HSE, Engineering</strong>, Oil &amp; Gas, Nursing &amp; IT
                </dt>
              </div>
              <div className="rounded-lg border border-blue-200/15 bg-white/5 p-3 backdrop-blur-sm">
                <dd className="font-sans text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  6 GCC
                </dd>
                <dt className="mt-1 text-xs leading-snug text-blue-100/85">
                  <strong className="text-white">UAE, KSA, Qatar</strong>, Oman, Kuwait &amp; Bahrain
                </dt>
              </div>
              <div className="rounded-lg border border-blue-200/15 bg-white/5 p-3 backdrop-blur-sm">
                <dd className="font-sans text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  0 Fees
                </dd>
                <dt className="mt-1 text-xs leading-snug text-blue-100/85">
                  <strong className="text-white">100% free</strong> for job seekers &amp; anti-scam vetted
                </dt>
              </div>
            </dl>
          </div>

          {/* Right Interactive 3D Visual Card with Real Gulf Careers Photo */}
          <div className="perspective-stage lg:col-span-5">
            <Tilt3DCard maxTilt={6} className="rounded-2xl">
              <div className="rounded-2xl border border-white/20 bg-[#351313]/92 p-4 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.65)] backdrop-blur-md sm:p-5">
                {/* 3D Framed Gulf Workplace Photograph */}
                <div className="img-3d-frame relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-blue-200/30">
                  <Image
                    src="/images/hero-gulf-careers.jpg"
                    alt="Gulf HSE safety officer and civil engineers reviewing project blueprints at a modern GCC construction site"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 44vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#351313]/90 via-[#351313]/20 to-transparent"
                  />

                  {/* Top Floating Pill Badge */}
                  <div className="animate-float-3d-slow absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-maroon/95 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white shadow-lg">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#F6C85F]" aria-hidden="true" />
                    Anti-Scam Verified Portal
                  </div>

                  {/* Bottom Photo Caption Overlay */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-200">
                        Active GCC Career Hub
                      </p>
                      <p className="mt-0.5 text-base font-bold text-white sm:text-lg">
                        HSE · Engineering · Energy · Healthcare
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-blue-200/35 bg-black/75 px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-white">
                      <Briefcase className="h-3 w-3 text-blue-200" aria-hidden="true" />
                      Live Board
                    </span>
                  </div>
                </div>

                {/* Quick Credentials Highlight Strip */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/15 bg-[#4D1515]/90 px-3.5 py-2.5">
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-[#F6C85F]" aria-hidden="true" />
                    <span className="text-xs font-bold text-white">
                      NEBOSH · IOSH · OSHA · DHA
                    </span>
                  </div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-200">
                    Official Awarding Links
                  </span>
                </div>

                {/* 3 Quick-Launch 3D Tool Tiles */}
                <div className="mt-3.5 grid grid-cols-3 gap-2.5">
                  <Link
                    href="/tools/cv-builder"
                    className="btn-3d group rounded-lg border border-white/20 bg-white/10 p-3 hover:border-white/60 hover:bg-black/65"
                  >
                    <FileText className="h-4 w-4 text-blue-200 group-hover:text-white" aria-hidden="true" />
                    <p className="mt-2 text-xs font-bold text-white">CV Builder</p>
                    <p className="mt-0.5 font-mono text-[10px] text-blue-200/80 group-hover:text-white/90">
                      ATS PDF Free
                    </p>
                  </Link>

                  <Link
                    href="/tools/uae-gratuity-calculator"
                    className="btn-3d group rounded-lg border border-blue-200/25 bg-gulfblue/75 p-3 hover:border-maroon-soft hover:bg-maroon/90"
                  >
                    <Calculator className="h-4 w-4 text-blue-200 group-hover:text-white" aria-hidden="true" />
                    <p className="mt-2 text-xs font-bold text-white">UAE Gratuity</p>
                    <p className="mt-0.5 font-mono text-[10px] text-blue-200/80 group-hover:text-white/90">
                      Law Art. 51
                    </p>
                  </Link>

                  <Link
                    href="/tools/trir-ltifr-calculator"
                    className="btn-3d group rounded-lg border border-blue-200/25 bg-gulfblue/75 p-3 hover:border-maroon-soft hover:bg-maroon/90"
                  >
                    <ShieldCheck className="h-4 w-4 text-blue-200 group-hover:text-white" aria-hidden="true" />
                    <p className="mt-2 text-xs font-bold text-white">TRIR / LTIFR</p>
                    <p className="mt-0.5 font-mono text-[10px] text-blue-200/80 group-hover:text-white/90">
                      HSE KPIs
                    </p>
                  </Link>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-blue-200/20 pt-3 text-[11px] text-blue-100/85">
                  <span>
                    <strong className="text-white">Transparent formulas</strong> &amp; official sources
                  </span>
                  <Link
                    href="/disclaimer"
                    className="font-mono font-semibold uppercase tracking-wider text-blue-200 transition-colors hover:text-white hover:underline"
                  >
                    Trust Rules →
                  </Link>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>

        {/* Bottom 6 GCC Markets Strip */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-blue-200/20 pt-5">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-blue-200/90">
            Covering All 6 GCC Markets
          </span>
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white">
            {["UAE", "Saudi Arabia", "Qatar", "Oman", "Kuwait", "Bahrain"].map((nation) => (
              <Link
                key={nation}
                href={`/jobs?country=${encodeURIComponent(nation)}`}
                className="rounded-full border border-white/25 bg-black/15 px-3 py-1 transition-all duration-200 hover:-translate-y-0.5 hover:border-maroon-soft hover:bg-maroon"
              >
                {nation}
              </Link>
            ))}
          </div>
          <Link
            href="/resources"
            className="text-xs font-bold text-blue-200 transition-colors hover:text-white hover:underline"
          >
            Verify accredited training partners →
          </Link>
        </div>
      </div>
    </section>
  );
}
