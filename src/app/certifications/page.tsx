import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, ExternalLink, Info, ShieldCheck } from "lucide-react";
import { HSE_CERTIFICATIONS } from "@/data/certifications";
import { LinkButton } from "@/components/ui/button";
import { TopicHeader } from "@/components/ui/section-header";
import { Tilt3DCard } from "@/components/ui/tilt-3d-card";

export const metadata: Metadata = {
  title: "HSE Certifications Directory — NEBOSH, IOSH, OSHA, ASP/CSP, ISO 45001 & More",
  description:
    "Complete neutral guide to 10 major HSE certifications recognized across UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain — with eligibility, exam formats, and official awarding body links.",
  alternates: { canonical: "/certifications" },
};

export default function CertificationsDirectoryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      {/* Blue 3D Visual Header Banner */}
      <div className="section-blue-royal overflow-hidden rounded-2xl border border-blue-300/30 p-6 text-white sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <TopicHeader
              as="h1"
              dark
              eyebrow="Official Awarding Body Reference · 10 HSE Credentials"
              titlePrefix="HSE certifications"
              highlightedTopic="directory."
              description={
                <>
                  Accurate, vendor-neutral career guides covering{" "}
                  <strong className="font-bold text-white">
                    NEBOSH IGC, NEBOSH Diploma, IOSH Managing Safely, OSHA 10/30, OSHA 510/511, ASP/CSP, ISO 45001
                  </strong>
                  , First Aid, Fire Safety, and Risk Assessment for <strong className="font-bold text-white">GCC safety careers</strong>.
                </>
              }
            />
            <div className="mt-5">
              <LinkButton href="/jobs?category=health-safety" variant="secondary" size="md">
                Browse HSE Jobs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
            </div>
          </div>

          <div className="perspective-stage hidden lg:col-span-4 lg:block">
            <Tilt3DCard maxTilt={6} className="rounded-xl">
              <div className="img-3d-frame relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-blue-200/35">
                <Image
                  src="/images/jobs-hse-safety.jpg"
                  alt="Certified HSE Safety Engineer performing an industrial site safety inspection"
                  fill
                  sizes="32vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#08214A]/80 via-transparent to-transparent"
                />
                <span className="absolute bottom-2.5 left-3 rounded-full bg-maroon/95 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                  10 Official Guides
                </span>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </div>

      {/* Mandatory Independent Information Disclaimer */}
      <div className="mt-6 flex items-start gap-3 rounded-xl border border-gulfblue-border bg-gulfblue-mist/85 p-5 text-xs leading-relaxed text-ink-muted shadow-sm dark:border-hairline/25 dark:bg-surface">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-maroon dark:text-maroon-soft" aria-hidden="true" />
        <div>
          <p className="font-bold text-gulfblue-deep dark:text-white">
            Independent Directory — Not an Accredited Training Provider
          </p>
          <p className="mt-1">
            Gulf Opportunities does <strong className="font-bold text-ink">not</strong> sell or issue{" "}
            <strong className="font-bold text-ink">NEBOSH, IOSH, OSHA, BCSP, or ISO</strong> qualifications. Always verify any local or online training institute directly on the official awarding organization&apos;s partner directory before paying tuition fees.
          </p>
        </div>
      </div>

      {/* 10 Certification Cards inside Blue 3D Section */}
      <section className="section-blue-3d mt-8 rounded-2xl p-5 sm:p-8">
        <div className="perspective-stage grid grid-cols-1 gap-5 md:grid-cols-2">
          {HSE_CERTIFICATIONS.map((cert) => (
            <article
              key={cert.slug}
              className="card-3d group flex flex-col justify-between rounded-xl p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-maroon px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
                    <Award className="h-3.5 w-3.5 text-[#F6C85F]" aria-hidden="true" />
                    {cert.code}
                  </span>
                  <span className="rounded-md border border-gulfblue-border bg-gulfblue-soft px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-gulfblue-deep dark:border-hairline/20 dark:bg-canvas dark:text-blue-200">
                    {cert.level}
                  </span>
                </div>

                <h2 className="mt-3.5 text-xl font-bold leading-snug text-gulfblue-deep transition-colors group-hover:text-maroon dark:text-white dark:group-hover:text-maroon-soft">
                  <Link href={`/certifications/${cert.slug}`}>{cert.title}</Link>
                </h2>

                <p className="mt-1 text-xs font-bold text-gulfblue-mid dark:text-blue-300">
                  {cert.awardingBody}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{cert.overview}</p>

                <div className="mt-4 rounded-lg border border-gulfblue-border/80 bg-gulfblue-mist/70 p-3.5 text-xs text-ink-muted dark:border-hairline/15 dark:bg-canvas">
                  <p>
                    <strong className="font-bold text-gulfblue-deep dark:text-white">GCC Market Recognition:</strong>{" "}
                    {cert.gccRecognition}
                  </p>
                  <p className="mt-1.5">
                    <strong className="font-bold text-gulfblue-deep dark:text-white">Typical Duration:</strong>{" "}
                    {cert.typicalDuration}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gulfblue-border/75 pt-4 text-xs dark:border-hairline/15">
                <Link
                  href={`/certifications/${cert.slug}`}
                  className="inline-flex items-center gap-1 font-bold text-maroon transition-colors hover:text-gulfblue-deep dark:text-maroon-soft"
                >
                  Full Syllabus, Exam &amp; Eligibility
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <a
                  href={cert.officialLinks[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-gulfblue-mid hover:text-gulfblue-deep hover:underline dark:text-blue-300"
                >
                  Official Body
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Quick Cross-Link to Learning Center */}
      <section className="section-blue-royal mt-10 rounded-2xl border border-blue-300/30 p-6 text-white sm:p-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-blue-200">
              <ShieldCheck className="h-4 w-4 text-[#F6C85F]" aria-hidden="true" />
              Free Study &amp; Field Prep
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-white">
              Preparing for an{" "}
              <span className="topic-highlight-dark">HSE exam or GCC safety interview?</span>
            </h2>
            <p className="mt-2 text-sm text-blue-100/90">
              Explore our <strong className="font-bold text-white">HSE Learning Center</strong> for Safety Officer interview Q&amp;A, Risk Assessment,{" "}
              <strong className="font-bold text-white">PTW &amp; RAMS guides</strong>, and interactive safety calculators.
            </p>
          </div>
          <LinkButton href="/learning" variant="secondary" size="lg">
            Open HSE Learning Center
          </LinkButton>
        </div>
      </section>
    </div>
  );
}
