import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, ShieldAlert } from "lucide-react";
import { SAMPLE_GULF_ARTICLES } from "@/data/gulf-samples";
import { shouldShowDevSamples } from "@/lib/validation";
import { DevSampleBanner, EmptyState } from "@/components/ui/states";
import { TopicHeader } from "@/components/ui/section-header";

export const metadata: Metadata = {
  title: "Gulf HSE Career & Safety Blog",
  description:
    "Practical guides on UAE labor law gratuity, NEBOSH vs IOSH vs OSHA certifications in the GCC, TRIR/LTIFR reporting, and spotting recruitment scams.",
};

export default function BlogIndexPage() {
  const showSamples = shouldShowDevSamples();
  const articles = showSamples ? SAMPLE_GULF_ARTICLES : [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="section-blue-3d rounded-2xl p-6 sm:p-8 lg:p-10">
        <TopicHeader
          as="h1"
          eyebrow="Gulf Opportunities Editorial Desk"
          titlePrefix="GCC HSE & career"
          highlightedTopic="insights."
          description={
            <>
              Evidence-based articles referencing{" "}
              <strong className="font-bold text-gulfblue-deep dark:text-white">
                official GCC labor ministries, OSHA, IOSH, NEBOSH, and IOGP methodologies
              </strong>
              . Sponsored content is always <strong className="font-bold text-maroon dark:text-maroon-soft">clearly labeled</strong>.
            </>
          }
        />

        <div className="mt-8">
          {showSamples ? <DevSampleBanner context="sample blog articles" /> : null}

          {articles.length === 0 ? (
            <EmptyState
              title="Articles publishing soon"
              description="Approved articles from our Supabase editorial desk will appear here."
            />
          ) : (
            <div className="perspective-stage grid grid-cols-1 gap-6 md:grid-cols-2">
              {articles.map((post) => (
                <article
                  key={post.slug}
                  className="card-3d group flex flex-col justify-between rounded-xl p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-maroon/25 bg-maroon-light px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-maroon dark:border-maroon-soft/35 dark:bg-maroon/30 dark:text-[#FFD6DE]">
                        {post.category}
                      </span>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-subtle">
                        {post.readTime} · Updated {post.updatedAt}
                      </span>
                    </div>

                    <h2 className="mt-4 text-2xl font-bold leading-snug text-gulfblue-deep transition-colors group-hover:text-maroon dark:text-white dark:group-hover:text-maroon-soft">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>

                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 space-y-3 border-t border-gulfblue-border/75 pt-4 dark:border-hairline/15">
                    <p className="flex items-start gap-1.5 text-[11px] text-ink-subtle">
                      <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gulfblue-mid dark:text-blue-300" aria-hidden="true" />
                      <span>{post.disclaimer}</span>
                    </p>
                    <div className="flex items-center justify-between text-xs text-ink-subtle">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <BookOpen className="h-3.5 w-3.5 text-gulfblue-mid" aria-hidden="true" />
                        {post.author}
                      </span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1 font-bold text-maroon transition-colors hover:text-gulfblue-deep dark:text-maroon-soft"
                      >
                        Read article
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
    </div>
  );
}
