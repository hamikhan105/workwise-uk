import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Briefcase,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileCheck,
  Info,
} from "lucide-react";
import { getCertificationBySlug, HSE_CERTIFICATIONS } from "@/data/certifications";
import { SITE_CONFIG } from "@/config/site";
import { LinkButton } from "@/components/ui/button";

export function generateStaticParams() {
  return HSE_CERTIFICATIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cert = getCertificationBySlug(slug);
  if (!cert) return { title: "Certification Not Found" };

  return {
    title: `${cert.code} — Eligibility, Syllabus, Exam & GCC Careers`,
    description: `${cert.title} (${cert.awardingBody}). Complete GCC guide with eligibility, course outline, exam format, career opportunities, and official awarding body links.`,
    alternates: { canonical: `/certifications/${cert.slug}` },
  };
}

export default async function CertificationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cert = getCertificationBySlug(slug);

  if (!cert) {
    notFound();
  }

  const baseUrl = SITE_CONFIG.domain.replace(/\/$/, "");
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
      { "@type": "ListItem", position: 2, name: "HSE Certifications", item: `${baseUrl}/certifications` },
      { "@type": "ListItem", position: 3, name: cert.code, item: `${baseUrl}/certifications/${cert.slug}` },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-ink-subtle">
        <Link href="/certifications" className="inline-flex items-center gap-1.5 text-ink-muted hover:text-electric">
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All HSE Certifications
        </Link>
        <span>/</span>
        <span className="text-ink">{cert.code}</span>
      </nav>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <article className="space-y-8 lg:col-span-8">
          <header className="border-b border-hairline/15 pb-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded bg-surface-alt px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink">
                <Award className="h-3.5 w-3.5 text-sand-ink dark:text-sand" aria-hidden="true" />
                {cert.code}
              </span>
              <span className="rounded border border-hairline/20 bg-surface px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                {cert.level}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-subtle">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                Reviewed {cert.lastReviewed}
              </span>
            </div>

            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {cert.title}
            </h1>
            <p className="mt-2 text-sm font-medium text-sand-ink dark:text-sand">
              Awarding Organization: {cert.awardingBody}
            </p>
          </header>

          {/* Non-affiliation disclaimer */}
          <div className="flex items-start gap-3 rounded-md border border-sand/30 bg-surface p-4 text-xs leading-relaxed text-ink-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-sand-ink dark:text-sand" aria-hidden="true" />
            <p>
              <strong className="text-ink">Disclaimer:</strong> Gulf Opportunities is an independent career resource and is <strong>not</strong> an accredited training provider for {cert.code}. Always verify course accreditation directly through the official links in the sidebar.
            </p>
          </div>

          <section className="space-y-2.5">
            <h2 className="text-xl font-semibold text-sand-ink dark:text-sand">Overview</h2>
            <p className="text-sm leading-relaxed text-ink-muted">{cert.overview}</p>
            <p className="text-sm leading-relaxed text-ink-muted">
              <strong className="text-ink">GCC Recognition:</strong> {cert.gccRecognition}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-sand-ink dark:text-sand">Eligibility &amp; Prerequisites</h2>
            <ul className="space-y-2 text-sm text-ink-muted">
              {cert.eligibility.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-sand-ink dark:text-sand">Course Outline &amp; Syllabus</h2>
            <ul className="space-y-2.5 rounded-md border border-hairline/20 bg-surface p-5 text-sm text-ink-muted">
              {cert.courseOutline.map((module, idx) => (
                <li key={module} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-canvas font-mono text-[11px] font-semibold text-ink">
                    {idx + 1}
                  </span>
                  <span>{module}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-sand-ink dark:text-sand">Examination &amp; Assessment Information</h2>
            <dl className="grid grid-cols-1 gap-4 rounded-md border border-hairline/20 bg-surface p-5 text-sm sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                  Format
                </dt>
                <dd className="mt-1 text-ink-muted">{cert.examInfo.format}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                  Assessment
                </dt>
                <dd className="mt-1 text-ink-muted">{cert.examInfo.assessmentMethod}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                  Validity / Renewal
                </dt>
                <dd className="mt-1 text-ink-muted">{cert.examInfo.validity}</dd>
              </div>
            </dl>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-sand-ink dark:text-sand">GCC Career Opportunities</h2>
            <ul className="space-y-2 text-sm text-ink-muted">
              {cert.careerOpportunities.map((role) => (
                <li key={role} className="flex items-start gap-2.5">
                  <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-sand-ink dark:text-sand" aria-hidden="true" />
                  <span>{role}</span>
                </li>
              ))}
            </ul>
          </section>

          {cert.preparationResources.length > 0 ? (
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-sand-ink dark:text-sand">Free Preparation Resources</h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {cert.preparationResources.map((res) => (
                  <Link
                    key={res.href + res.label}
                    href={res.href}
                    className="group rounded-md border border-hairline/20 bg-surface p-4 hover:border-electric"
                  >
                    <p className="flex items-center justify-between text-sm font-semibold text-ink group-hover:text-electric">
                      <span>{res.label}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </p>
                    <p className="mt-1 text-xs text-ink-muted">{res.description}</p>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </article>

        {/* Sticky Sidebar: Official Links & Related Jobs */}
        <aside className="space-y-5 lg:col-span-4">
          <div className="sticky top-24 space-y-5 rounded-md border border-hairline/20 bg-surface p-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                Typical Study Duration
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">{cert.typicalDuration}</p>
            </div>

            <div className="border-t border-hairline/15 pt-4">
              <h2 className="flex items-center gap-1.5 text-sm font-semibold text-ink">
                <FileCheck className="h-4 w-4 text-electric" aria-hidden="true" />
                Official Provider &amp; Verification Links
              </h2>
              <ul className="mt-3 space-y-2">
                {cert.officialLinks.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 rounded border border-hairline/20 bg-canvas px-3 py-2 text-xs font-medium text-ink hover:border-electric hover:text-electric"
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-hairline/15 pt-4">
              <LinkButton
                href={`/jobs?certificate=${encodeURIComponent(cert.jobFilterValue)}`}
                variant="primary"
                size="md"
                className="w-full"
              >
                Find Related {cert.code} Gulf Jobs
              </LinkButton>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
