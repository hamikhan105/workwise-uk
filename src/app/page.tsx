import Link from "next/link";
import { Award, Banknote, BookOpen, ArrowUpRight, ShieldCheck } from "lucide-react";
import { SAMPLE_GULF_ARTICLES } from "@/data/gulf-samples";
import { shouldShowDevSamples } from "@/lib/validation";
import { getActiveJobs } from "@/lib/jobs-repository";
import { HeroSection } from "@/components/home/hero-section";
import { JobCategoriesSection } from "@/components/home/job-categories-section";
import { IndustryShowcaseSection } from "@/components/home/industry-showcase-section";
import { LatestJobsSection } from "@/components/home/latest-jobs-section";
import { ToolsSection } from "@/components/home/tools-section";
import { ArticlesSection } from "@/components/home/articles-section";
import { EmployerCtaSection } from "@/components/home/employer-cta-section";
import { NewsletterSection } from "@/components/home/newsletter-section";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { jobs, source } = await getActiveJobs();
  const showDevSamples = shouldShowDevSamples();

  return (
    <>
      <HeroSection />
      <JobCategoriesSection />
      <IndustryShowcaseSection />
      <LatestJobsSection
        jobs={jobs}
        showDevSamples={source === "dev_samples"}
      />

      {/* Core Knowledge Pillars: Certifications, HSE Learning Center & GCC Salary Guide */}
      <section
        aria-labelledby="career-pillars-heading"
        className="border-b border-hairline/15 bg-surface/40 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
              — Career &amp; HSE Professional Resources
            </p>
            <h2
              id="career-pillars-heading"
              className="mt-2 text-3xl font-semibold tracking-tight text-sand-ink dark:text-sand sm:text-4xl"
            >
              Certifications, learning &amp;{" "}
              <em className="font-serif font-normal italic text-ink">salary intelligence.</em>
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            <Link
              href="/certifications"
              className="group flex flex-col justify-between rounded-md border border-hairline/20 bg-surface p-6 transition-colors hover:border-electric"
            >
              <div>
                <span className="flex h-10 w-10 items-center justify-center rounded border border-hairline/20 bg-canvas text-sand-ink dark:text-sand">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-xl font-semibold text-ink group-hover:text-electric">
                  HSE Certifications Directory
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Complete neutral guides for NEBOSH IGC, NEBOSH Diploma, IOSH Managing Safely, OSHA 10/30/510/511, ASP/CSP, ISO 45001, First Aid, Fire Safety &amp; Risk Assessment — with official awarding body links.
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-hairline/15 pt-4 text-xs font-semibold text-electric">
                <span>Explore 10 certifications</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </div>
            </Link>

            <Link
              href="/learning"
              className="group flex flex-col justify-between rounded-md border border-hairline/20 bg-surface p-6 transition-colors hover:border-electric"
            >
              <div>
                <span className="flex h-10 w-10 items-center justify-center rounded border border-hairline/20 bg-canvas text-sand-ink dark:text-sand">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-xl font-semibold text-ink group-hover:text-electric">
                  HSE Learning Center
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Interview Q&amp;A for Safety Officers, Risk Assessment, Permit to Work (PTW), Method Statement (RAMS), Toolbox Talk guides, searchable HSE abbreviations dictionary, and GCC regulations.
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-hairline/15 pt-4 text-xs font-semibold text-electric">
                <span>Open Learning Center</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </div>
            </Link>

            <Link
              href="/salary-guide"
              className="group flex flex-col justify-between rounded-md border border-hairline/20 bg-surface p-6 transition-colors hover:border-electric"
            >
              <div>
                <span className="flex h-10 w-10 items-center justify-center rounded border border-hairline/20 bg-canvas text-sand-ink dark:text-sand">
                  <Banknote className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-xl font-semibold text-ink group-hover:text-electric">
                  GCC Salary Guide
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Transparently labeled market salary benchmarks across UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain by sector and seniority with methodology notes.
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-hairline/15 pt-4 text-xs font-semibold text-electric">
                <span>Compare GCC salaries</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </div>
            </Link>
          </div>

          <div className="mt-6 flex items-center gap-2 text-xs text-ink-subtle">
            <ShieldCheck className="h-4 w-4 shrink-0 text-sand-ink dark:text-sand" aria-hidden="true" />
            <span>
              Gulf Opportunities is an independent career &amp; HSE information platform. We never sell certificates, never charge applicants, and never label employers verified without completed checks.
            </span>
          </div>
        </div>
      </section>

      <ToolsSection />
      <ArticlesSection
        articles={SAMPLE_GULF_ARTICLES}
        showDevSamples={showDevSamples}
      />
      <EmployerCtaSection />
      <NewsletterSection />
    </>
  );
}
