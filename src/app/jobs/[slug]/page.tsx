import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Briefcase,
  Building2,
  CalendarClock,
  CheckCircle2,
  GraduationCap,
  MapPin,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { SAMPLE_GULF_JOBS } from "@/data/gulf-samples";
import { filterActiveUniqueJobs } from "@/lib/validation";
import { JobDetailActions } from "@/components/jobs/job-detail-actions";
import { DevSampleBanner } from "@/components/ui/states";
import { SITE_CONFIG } from "@/config/site";

export function generateStaticParams() {
  return filterActiveUniqueJobs(SAMPLE_GULF_JOBS).map((job) => ({
    slug: job.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = filterActiveUniqueJobs(SAMPLE_GULF_JOBS).find((j) => j.slug === slug);
  if (!job) return { title: "Job Not Found" };

  return {
    title: `${job.title} — ${job.city}, ${job.country}`,
    description: `${job.summary} Salary: ${job.salaryMin.toLocaleString()}–${job.salaryMax.toLocaleString()} ${job.salaryCurrency}/month.`,
  };
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const activeJobs = filterActiveUniqueJobs(SAMPLE_GULF_JOBS);
  const job = activeJobs.find((j) => j.slug === slug);

  if (!job) {
    notFound();
  }

  const jobPostingSchema = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: `${job.summary} ${job.responsibilities.join(" ")}`,
    datePosted: job.postedAt,
    validThrough: job.expiresAt,
    employmentType: job.contractType.toUpperCase().replace("-", "_"),
    hiringOrganization: {
      "@type": "Organization",
      name: job.company,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.city,
        addressCountry: job.country,
      },
    },
    baseSalary: {
      "@type": "MonetaryAmount",
      currency: job.salaryCurrency,
      value: {
        "@type": "QuantitativeValue",
        minValue: job.salaryMin,
        maxValue: job.salaryMax,
        unitText: "MONTH",
      },
    },
    url: `${SITE_CONFIG.domain}/jobs/${job.slug}`,
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingSchema) }}
      />

      <Link
        href="/jobs"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-electric hover:text-electric-hover"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Gulf HSE Jobs
      </Link>

      {job.isSample ? (
        <div className="mt-5">
          <DevSampleBanner context="sample job detail page" />
        </div>
      ) : null}

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Main Job Content */}
        <article className="space-y-8 lg:col-span-8">
          <header className="rounded-md border border-hairline/20 bg-surface p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-surface-alt px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                {job.categoryLabel}
              </span>
              <span className="rounded border border-hairline/20 bg-canvas px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                Source: {job.sourceName}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-sand-ink dark:text-sand sm:text-4xl">
              {job.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="h-4 w-4" aria-hidden="true" />
                {job.company}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {job.city}, {job.country}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                {job.experienceLevel} · {job.contractType}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                {job.qualification}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarClock className="h-4 w-4" aria-hidden="true" />
                Expires {job.expiresAt.slice(0, 10)}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {job.certificates.map((cert) => (
                <span
                  key={cert}
                  className="inline-flex items-center gap-1.5 rounded border border-hairline/20 bg-canvas px-2.5 py-1 text-xs font-medium text-ink"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-sand-ink dark:text-sand" aria-hidden="true" />
                  {cert}
                </span>
              ))}
            </div>
          </header>

          {/* Anti-scam warning */}
          <div className="rounded-md border border-amber-500/35 bg-amber-500/10 p-5">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
              <div className="space-y-1 text-xs leading-relaxed text-ink-muted">
                <p className="font-semibold text-ink">Scam Prevention Warning</p>
                <p>
                  Never pay any recruiter or employer for a visa, medical check, air ticket, or offer letter processing. Gulf Opportunities is 100% free for job seekers. If this listing asks for money, click <strong>Report Listing</strong> immediately.
                </p>
              </div>
            </div>
          </div>

          <section className="rounded-md border border-hairline/15 bg-surface p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-sand-ink dark:text-sand">
              Role Overview
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{job.summary}</p>

            <h2 className="mt-7 text-xl font-semibold text-sand-ink dark:text-sand">
              Key Responsibilities
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-ink-muted">
              {job.responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sand-ink dark:text-sand" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h2 className="mt-7 text-xl font-semibold text-sand-ink dark:text-sand">
              Certifications &amp; Requirements
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-ink-muted">
              {job.requirements.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sand-ink dark:text-sand" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h2 className="mt-7 text-xl font-semibold text-sand-ink dark:text-sand">
              Package &amp; Benefits
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-ink-muted">
              {job.benefits.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sand-ink dark:text-sand" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </article>

        {/* Right Sticky Action Card */}
        <aside className="space-y-5 lg:col-span-4">
          <div className="sticky top-24 space-y-5 rounded-md border border-hairline/20 bg-surface p-6">
            <div className="border-b border-hairline/15 pb-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                Estimated Monthly Package
              </p>
              <p className="mt-1 font-mono text-2xl font-semibold text-ink">
                {job.salaryMin.toLocaleString("en-US")}–{job.salaryMax.toLocaleString("en-US")}{" "}
                {job.salaryCurrency}
              </p>
              <p className="mt-1 text-xs text-ink-subtle">
                Posted {job.postedAt.slice(0, 10)} · Expires {job.expiresAt.slice(0, 10)}
              </p>
            </div>

            <JobDetailActions
              jobId={job.id}
              jobSlug={job.slug}
              jobTitle={job.title}
              applyUrl={job.applyUrl}
            />

            <div className="border-t border-hairline/15 pt-4 text-xs leading-relaxed text-ink-subtle">
              <p className="font-semibold text-ink-muted">Prepare before applying:</p>
              <ul className="mt-2 space-y-1.5">
                <li>
                  <Link href="/tools/cv-builder" className="text-electric hover:underline">
                    → Build an ATS Gulf HSE CV (PDF)
                  </Link>
                </li>
                <li>
                  <Link href="/tools/uae-gratuity-calculator" className="text-electric hover:underline">
                    → Estimate UAE end-of-service gratuity
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
