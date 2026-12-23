import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, ExternalLink, Info, ShieldCheck } from "lucide-react";
import { HSE_CERTIFICATIONS } from "@/data/certifications";
import { LinkButton } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "HSE Certifications Directory — NEBOSH, IOSH, OSHA, ASP/CSP, ISO 45001 & More",
  description:
    "Complete neutral guide to 10 major HSE certifications recognized across UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain — with eligibility, exam formats, and official awarding body links.",
  alternates: { canonical: "/certifications" },
};

export default function CertificationsDirectoryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-hairline/15 pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
            — Official Awarding Body Reference · 10 HSE Credentials
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-sand-ink dark:text-sand sm:text-5xl">
            HSE certifications{" "}
            <em className="font-serif font-normal italic text-ink">directory.</em>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
            Accurate, vendor-neutral guides covering NEBOSH IGC, NEBOSH Diploma, IOSH Managing Safely, OSHA 10/30, OSHA 510/511, ASP/CSP, ISO 45001, First Aid, Fire Safety, and Risk Assessment for GCC safety careers.
          </p>
        </div>
        <LinkButton href="/jobs?category=health-safety" variant="primary" size="md">
          Browse HSE Jobs
        </LinkButton>
      </div>

      {/* Mandatory Independent Information Disclaimer */}
      <div className="mt-6 flex items-start gap-3 rounded-md border border-sand/35 bg-surface p-5 text-xs leading-relaxed text-ink-muted">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-sand-ink dark:text-sand" aria-hidden="true" />
        <div>
          <p className="font-semibold text-ink">Independent Directory — Not an Accredited Training Provider</p>
          <p className="mt-1">
            Gulf Opportunities does <strong>not</strong> sell or issue NEBOSH, IOSH, OSHA, BCSP, or ISO qualifications. Always verify any local or online training institute directly on the official awarding organization&apos;s partner directory before paying tuition fees.
          </p>
        </div>
      </div>

      {/* 10 Certification Cards */}
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {HSE_CERTIFICATIONS.map((cert) => (
          <article
            key={cert.slug}
            className="flex flex-col justify-between rounded-md border border-hairline/20 bg-surface p-6 transition-colors hover:border-electric/60"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded bg-surface-alt px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink">
                  <Award className="h-3.5 w-3.5 text-sand-ink dark:text-sand" aria-hidden="true" />
                  {cert.code}
                </span>
                <span className="rounded border border-hairline/20 bg-canvas px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                  {cert.level}
                </span>
              </div>

              <h2 className="mt-3 text-xl font-semibold leading-snug text-ink">
                <Link href={`/certifications/${cert.slug}`} className="hover:text-electric">
                  {cert.title}
                </Link>
              </h2>

              <p className="mt-1 text-xs font-medium text-sand-ink dark:text-sand">
                {cert.awardingBody}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{cert.overview}</p>

              <div className="mt-4 rounded border border-hairline/15 bg-canvas p-3 text-xs text-ink-muted">
                <p>
                  <strong className="text-ink">GCC Market Recognition:</strong> {cert.gccRecognition}
                </p>
                <p className="mt-1">
                  <strong className="text-ink">Typical Duration:</strong> {cert.typicalDuration}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline/15 pt-4 text-xs">
              <Link
                href={`/certifications/${cert.slug}`}
                className="inline-flex items-center gap-1 font-semibold text-electric hover:text-electric-hover"
              >
                Full Syllabus, Exam &amp; Eligibility
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <a
                href={cert.officialLinks[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink-subtle hover:text-ink"
              >
                Official Body
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Quick Cross-Link to Learning Center */}
      <section className="mt-12 rounded-md border border-hairline/20 bg-surface p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-sand-ink dark:text-sand">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Free Study &amp; Field Prep
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-ink">
              Preparing for an HSE exam or GCC safety interview?
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Explore our HSE Learning Center for Safety Officer interview Q&amp;A, Risk Assessment, PTW, RAMS guides, and interactive calculators.
            </p>
          </div>
          <LinkButton href="/learning" variant="primary" size="md">
            Open HSE Learning Center
          </LinkButton>
        </div>
      </section>
    </div>
  );
}
