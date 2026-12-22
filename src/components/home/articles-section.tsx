import Link from "next/link";
import { ArrowRight, BookOpen, ShieldAlert } from "lucide-react";
import type { GulfArticle } from "@/data/gulf-samples";
import { DevSampleBanner, EmptyState } from "@/components/ui/states";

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
      className="border-b border-hairline/15 bg-canvas py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
              — HSE Editorial &amp; Compliance Desk
            </p>
            <h2
              id="articles-heading"
              className="mt-2 text-3xl font-semibold tracking-tight text-sand-ink dark:text-sand sm:text-4xl"
            >
              Gulf labor law, certifications &amp;{" "}
              <em className="font-serif font-normal italic text-ink">safety guides.</em>
            </h2>
          </div>
          <Link
            href="/blog"
            className="text-sm font-medium text-electric hover:text-electric-hover"
          >
            Read all articles →
          </Link>
        </div>

        <div className="mt-7">
          {showDevSamples ? (
            <DevSampleBanner context="sample HSE articles" />
          ) : null}

          {visibleArticles.length === 0 ? (
            <EmptyState
              title="Articles publishing soon"
              description="Our Gulf labor law, OSHA/IOSH/NEBOSH guidance, and anti-scam checklists are being prepared."
            />
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {visibleArticles.map((article) => (
                <article
                  key={article.slug}
                  className="flex flex-col justify-between rounded-md border border-hairline/15 bg-surface p-6 transition-colors hover:border-hairline/35"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded bg-surface-alt px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        {article.category}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                        {article.readTime} · Updated {article.updatedAt}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-semibold leading-snug text-ink">
                      <Link
                        href={`/blog/${article.slug}`}
                        className="hover:text-electric"
                      >
                        {article.title}
                      </Link>
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 space-y-3 border-t border-hairline/15 pt-4">
                    <p className="flex items-start gap-1.5 text-[11px] text-ink-subtle">
                      <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sand-ink dark:text-sand" aria-hidden="true" />
                      <span>{article.disclaimer}</span>
                    </p>
                    <div className="flex items-center justify-between text-xs text-ink-subtle">
                      <span className="inline-flex items-center gap-1.5">
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        {article.author}
                      </span>
                      <Link
                        href={`/blog/${article.slug}`}
                        className="inline-flex items-center gap-1 font-medium text-electric hover:text-electric-hover"
                      >
                        Read guide
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
