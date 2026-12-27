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
import { TopicHeader } from "@/components/ui/section-header";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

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
        className="bg-canvas py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="section-blue-3d rounded-2xl p-6 sm:p-8 lg:p-10">
              <TopicHeader
                headingId="career-pillars-heading"
                eyebrow="Career & HSE Professional Resources"
                titlePrefix="Certifications, learning &"
                highlightedTopic="salary intelligence."
                description={
                  <>
                    Everything you need to advance faster in the Gulf: <strong className="font-bold text-gulfblue-deep dark:text-white">verified credential guides</strong>,{" "}
                    <strong className="font-bold text-gulfblue-deep dark:text-white">practical interview prep</strong>, and{" "}
                    <strong className="font-bold text-gulfblue-deep dark:text-white">country-by-country salary benchmarks</strong>.
                  </>
                }
              />

              <div className="perspective-stage mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
                <Link
                  href="/certifications"
                  className="card-3d group flex flex-col justify-between rounded-xl p-6"
                >
                  <div>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gulfblue-border bg-gulfblue text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-maroon">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-xl font-bold text-gulfblue-deep transition-colors group-hover:text-maroon dark:text-white dark:group-hover:text-maroon-soft">
                      HSE Certifications Directory
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      Neutral, accurate guides for <strong className="font-bold text-ink">NEBOSH IGC, NEBOSH Diploma, IOSH Managing Safely, OSHA 10/30/510/511, ASP/CSP, ISO 45001</strong>, First Aid, Fire Safety &amp; Risk Assessment — with official awarding body links.
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-gulfblue-border/75 pt-4 text-xs font-bold text-maroon dark:border-hairline/15 dark:text-maroon-soft">
                    <span>Explore 10 certifications</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                </Link>

                <Link
                  href="/learning"
                  className="card-3d group flex flex-col justify-between rounded-xl p-6"
                >
                  <div>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gulfblue-border bg-gulfblue text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-maroon">
                      <BookOpen className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-xl font-bold text-gulfblue-deep transition-colors group-hover:text-maroon dark:text-white dark:group-hover:text-maroon-soft">
                      HSE Learning Center
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      Master <strong className="font-bold text-ink">Safety Officer interview Q&amp;A</strong>,{" "}
                      <strong className="font-bold text-ink">Risk Assessment, Permit to Work (PTW), Method Statements (RAMS)</strong>, Toolbox Talks, searchable HSE abbreviations, and <strong className="font-bold text-ink">GCC regulations</strong>.
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-gulfblue-border/75 pt-4 text-xs font-bold text-maroon dark:border-hairline/15 dark:text-maroon-soft">
                    <span>Open Learning Center</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                </Link>

                <Link
                  href="/salary-guide"
                  className="card-3d group flex flex-col justify-between rounded-xl p-6"
                >
                  <div>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gulfblue-border bg-gulfblue text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-maroon">
                      <Banknote className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-xl font-bold text-gulfblue-deep transition-colors group-hover:text-maroon dark:text-white dark:group-hover:text-maroon-soft">
                      GCC Salary Guide
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      Transparently labeled <strong className="font-bold text-ink">monthly salary benchmarks</strong> across{" "}
                      <strong className="font-bold text-ink">UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain</strong> by sector and seniority — complete with methodology notes.
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-gulfblue-border/75 pt-4 text-xs font-bold text-maroon dark:border-hairline/15 dark:text-maroon-soft">
                    <span>Compare GCC salaries</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                </Link>
              </div>

              <div className="mt-7 flex items-start gap-2.5 rounded-xl border border-gulfblue-border/80 bg-surface/90 px-4 py-3 text-xs text-ink-muted dark:border-hairline/20">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-maroon dark:text-maroon-soft" aria-hidden="true" />
                <span>
                  <strong className="font-bold text-ink">Independent Career &amp; HSE Platform:</strong>{" "}
                  We <strong className="font-bold text-ink">never sell certificates</strong>,{" "}
                  <strong className="font-bold text-ink">never charge applicants</strong>, and never mark employers as verified without completed checks.
                </span>
              </div>
            </div>
          </ScrollReveal>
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
