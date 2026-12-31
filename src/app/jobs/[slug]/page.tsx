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
import { getActiveJobBySlug } from "@/lib/jobs-repository";
import { JobDetailActions } from "@/components/jobs/job-detail-actions";
import { DevSampleBanner } from "@/components/ui/states";
import { SITE_CONFIG } from "@/config/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = await getActiveJobBySlug(slug);
  if (!job) return { title: "Job Not Found" };

  return {
    title: `${job.title} — ${job.city}, ${job.country}`,
    description: `${job.summary} ${
      job.salaryMax > 0
        ? `Salary: ${job.salaryMin.toLocaleString()}–${job.salaryMax.toLocaleString()} ${job.salaryCurrency}/month.`
        : ""
    }`.trim(),
    alternates: { canonical: `/jobs/${job.slug}` },
    robots: job.isSample ? { index: false, follow: true } : { index: true, follow: true },
  };
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = await getActiveJobBySlug(slug);

  if (!job) {
    notFound();
  }

  const baseUrl = SITE_CONFIG.domain.replace(/\/$/, "");
  const isEligibleForJobSchema =
    !job.isSample &&
    job.status === "approved" &&
    Date.parse(job.expiresAt) > Date.now();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
      { "@type": "ListItem", position: 2, name: "GCC Jobs", item: `${baseUrl}/jobs` },
      { "@type": "ListItem", position: 3, name: job.title, item: `${baseUrl}/jobs/${job.slug}` },
    ],
  };

  const jobPostingSchema = isEligibleForJobSchema
    ? {
        "@context": "https://schema.org",
        "@type": "JobPosting",
        title: job.title,
        description: `${job.summary} ${job.responsibilities.join(" ")}`.trim(),
        identifier: {
          "@type": "PropertyValue",
          name: SITE_CONFIG.name,
          value: job.referenceCode,
        },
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
        ...(job.salaryMax > 0
          ? {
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
            }
          : {}),
        directApply: false,
      }
    : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {jobPostingSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingSchema) }}
        />
      ) : null}

      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-ink-subtle">
        <Link href="/jobs" className="inline-flex items-center gap-1.5 text-ink-muted hover:text-electric">
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to GCC Jobs
        </Link>
        <span>/</span>
        <span className="text-ink">{job.country}</span>
        <span>/</span>
        <span className="truncate text-ink">{job.title}</span>
      </nav>

      {job.isSample ? (
        <DevSampleBanner context="sample job detail preview (excluded from Google JobPosting indexing)" />
      ) : null}
      {Date.parse(job.expiresAt) <= Date.now() ? (
        <div role="status" className="mb-6 rounded-lg border border-amber-500/35 bg-amber-500/10 p-4 text-sm text-ink-muted">
          This vacancy has expired. You can review its details, but applications are closed. Browse current openings in the <Link href="/jobs" className="font-semibold underline">GCC jobs directory</Link>.
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Main Job Details */}
        <article className="space-y-8 lg:col-span-8">
          <header className="border-b border-hairline/15 pb-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-surface-alt px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                {job.categoryLabel}
              </span>
              <span className="rounded border border-hairline/20 bg-surface px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                {job.contractType}
              </span>
              <span className="font-mono text-[11px] text-ink-subtle">
                Ref: {job.referenceCode}
              </span>
              {job.isVerifiedEmployer && !job.isSample ? (
                <span className="inline-flex items-center gap-1 rounded border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Verified Employer
                </span>
              ) : null}
            </div>

            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {job.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-muted">
              <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                <Building2 className="h-4 w-4 text-sand-ink dark:text-sand" aria-hidden="true" />
                {job.company}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {job.city}, {job.country}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                {job.experienceLevel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                {job.qualification}
              </span>
            </div>
          </header>

          {/* Structured Key Facts Grid */}
          <section className="grid grid-cols-1 gap-3 rounded-md border border-hairline/20 bg-surface p-5 sm:grid-cols-2 md:grid-cols-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                Visa Sponsorship
              </p>
              <p className="mt-1 text-sm font-medium text-ink">
                {job.visaSponsorshipConfirmed === true
                  ? "Confirmed by Employer"
                  : job.visaSponsorshipConfirmed === false
                    ? "Not Provided"
                    : "Confirm directly with employer"}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                Accommodation &amp; Transport
              </p>
              <p className="mt-1 text-sm font-medium text-ink">
                {job.accommodationProvided === true || job.transportProvided === true
                  ? [
                      job.accommodationProvided ? "Accommodation" : null,
                      job.transportProvided ? "Transport" : null,
                    ]
                      .filter(Boolean)
                      .join(" & ") + " confirmed"
                  : "Confirm directly with employer"}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                Source &amp; Last Verified
              </p>
              <p className="mt-1 text-sm font-medium text-ink">
                {job.sourceName}
                {job.lastVerifiedAt ? ` · ${job.lastVerifiedAt.slice(0, 10)}` : ""}
              </p>
            </div>
          </section>

          {/* Anti-Scam Reminder */}
          <div className="flex items-start gap-3 rounded-md border border-amber-500/35 bg-amber-500/10 p-4 text-xs leading-relaxed text-ink-muted">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
            <p>
              <strong className="text-ink">Zero Applicant Fee Policy:</strong> Genuine GCC employers cover employment visa and work permit costs. Never pay application, medical, or agency processing fees. Report suspicious activity using the button in the sidebar.
            </p>
          </div>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-sand-ink dark:text-sand">Role Overview</h2>
            <p className="text-sm leading-relaxed text-ink-muted">{job.summary}</p>
          </section>

          {job.responsibilities.length > 0 ? (
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-sand-ink dark:text-sand">
                Key Responsibilities
              </h2>
              <ul className="space-y-2 text-sm text-ink-muted">
                {job.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {job.requirements.length > 0 ? (
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-sand-ink dark:text-sand">
                Requirements &amp; Qualifications
              </h2>
              <ul className="space-y-2 text-sm text-ink-muted">
                {job.requirements.map((req) => (
                  <li key={req} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sand-ink dark:bg-sand" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {job.certificates.length > 0 ? (
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-sand-ink dark:text-sand">
                Required Certifications / Licenses
              </h2>
              <div className="flex flex-wrap gap-2">
                {job.certificates.map((cert) => (
                  <Link
                    key={cert}
                    href={`/jobs?certificate=${encodeURIComponent(cert)}`}
                    className="inline-flex items-center gap-1.5 rounded border border-hairline/20 bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:border-electric hover:text-electric"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-sand-ink dark:text-sand" aria-hidden="true" />
                    {cert}
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </article>

        {/* Right Sticky Action Card */}
        <aside className="space-y-5 lg:col-span-4">
          <div className="sticky top-24 space-y-5 rounded-md border border-hairline/20 bg-surface p-6">
            <div className="border-b border-hairline/15 pb-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                Monthly Compensation
              </p>
              <p className="mt-1 font-mono text-2xl font-semibold text-ink">
                {job.salaryMax > 0
                  ? `${job.salaryMin.toLocaleString("en-US")}–${job.salaryMax.toLocaleString("en-US")} ${job.salaryCurrency}`
                  : "Not disclosed"}
              </p>
              <div className="mt-2 flex flex-col gap-1 text-xs text-ink-subtle">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                  Posted: {job.postedAt.slice(0, 10)} · Deadline: {job.expiresAt.slice(0, 10)}
                </span>
                <span>Reference: {job.referenceCode}</span>
              </div>
            </div>

            <JobDetailActions
              jobId={job.id}
              jobSlug={job.slug}
              jobTitle={job.title}
              companyName={job.company}
              location={`${job.city}, ${job.country}`}
              applyUrl={job.applyUrl}
              isSample={job.isSample}
              isExpired={Date.parse(job.expiresAt) <= Date.now()}
            />

            <div className="border-t border-hairline/15 pt-4 text-xs leading-relaxed text-ink-subtle">
              <p className="font-semibold text-ink-muted">Prepare before applying:</p>
              <ul className="mt-2 space-y-1.5">
                <li>
                  <Link href="/tools/cv-builder" className="text-electric hover:underline">
                    → Build an ATS Gulf CV (PDF)
                  </Link>
                </li>
                <li>
                  <Link href="/salary-guide" className="text-electric hover:underline">
                    → Compare {job.country} salary benchmarks
                  </Link>
                </li>
                <li>
                  <Link href="/learning" className="text-electric hover:underline">
                    → Review HSE interview preparation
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
