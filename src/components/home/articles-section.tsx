import Link from "next/link";
import { ArrowRight, BookOpen, ShieldAlert } from "lucide-react";
import type { GulfArticle } from "@/data/gulf-samples";
import { DevSampleBanner, EmptyState } from "@/components/ui/states";
import { TopicHeader } from "@/components/ui/section-header";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

interface ArticlesSectionProps {
  articles: GulfArticle[];
  showDevSamples: boolean;
}

export function ArticlesSection({
  articles,
  showDevSamples,
}: ArticlesSectionProps) {
  const visibleArticles = showDevSamples ? articles : [];

  return (
    <section
      aria-labelledby="articles-heading"
      className="bg-canvas py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="section-blue-3d rounded-2xl p-6 sm:p-8 lg:p-10">
            <TopicHeader
              headingId="articles-heading"
              eyebrow="HSE Editorial & Compliance Desk"
              titlePrefix="Gulf labor law, certifications &"
              highlightedTopic="safety guides."
              description={
                <>
                  Evidence-backed career playbooks covering{" "}
                  <strong className="font-bold text-gulfblue-deep dark:text-white">
                    UAE Gratuity Law, NEBOSH vs IOSH vs OSHA comparisons
                  </strong>
                  , <strong className="font-bold text-gulfblue-deep dark:text-white">TRIR/LTIFR metrics</strong>, and{" "}
                  <strong className="font-bold text-maroon dark:text-maroon-soft">anti-scam protection checklists</strong>.
                </>
              }
              action={
                <Link
                  href="/blog"
                  className="tab-maroon-3d-active inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold"
                >
                  Read all articles
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              }
            />

            <div className="mt-8">
              {showDevSamples ? (
                <DevSampleBanner context="sample HSE articles" />
              ) : null}

              {visibleArticles.length === 0 ? (
                <EmptyState
                  title="Articles publishing soon"
                  description="Our Gulf labor law, OSHA/IOSH/NEBOSH guidance, and anti-scam checklists are being prepared."
                />
              ) : (
                <div className="perspective-stage grid grid-cols-1 gap-5 md:grid-cols-2">
                  {visibleArticles.map((article) => (
                    <article
                      key={article.slug}
                      className="card-3d group flex flex-col justify-between rounded-xl p-6"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-full border border-maroon/25 bg-maroon-light px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-maroon dark:border-maroon-soft/35 dark:bg-maroon/30 dark:text-[#FFD6DE]">
                            {article.category}
                          </span>
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-subtle">
                            {article.readTime} · Updated {article.updatedAt}
                          </span>
                        </div>

                        <h3 className="mt-4 text-xl font-bold leading-snug text-gulfblue-deep transition-colors group-hover:text-maroon dark:text-white dark:group-hover:text-maroon-soft">
                          <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                        </h3>

                        <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="mt-5 space-y-3 border-t border-gulfblue-border/75 pt-4 dark:border-hairline/15">
                        <p className="flex items-start gap-1.5 text-[11px] text-ink-subtle">
                          <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gulfblue-mid dark:text-blue-300" aria-hidden="true" />
                          <span>{article.disclaimer}</span>
                        </p>
                        <div className="flex items-center justify-between text-xs text-ink-subtle">
                          <span className="inline-flex items-center gap-1.5 font-medium">
                            <BookOpen className="h-3.5 w-3.5 text-gulfblue-mid" aria-hidden="true" />
                            {article.author}
                          </span>
                          <Link
                            href={`/blog/${article.slug}`}
                            className="inline-flex items-center gap-1 font-bold text-maroon transition-colors hover:text-gulfblue-deep dark:text-maroon-soft"
                          >
                            Read guide
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
