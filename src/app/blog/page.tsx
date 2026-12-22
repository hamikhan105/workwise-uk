import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, ShieldAlert } from "lucide-react";
import { SAMPLE_GULF_ARTICLES } from "@/data/gulf-samples";
import { shouldShowDevSamples } from "@/lib/validation";
import { DevSampleBanner, EmptyState } from "@/components/ui/states";

export const metadata: Metadata = {
  title: "Gulf HSE Career & Safety Blog",
  description:
    "Practical guides on UAE labor law gratuity, NEBOSH vs IOSH vs OSHA certifications in the GCC, TRIR/LTIFR reporting, and spotting recruitment scams.",
};

export default function BlogIndexPage() {
  const showSamples = shouldShowDevSamples();
  const articles = showSamples ? SAMPLE_GULF_ARTICLES : [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="border-b border-hairline/15 pb-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
          — Gulf Opportunities Editorial
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-sand-ink dark:text-sand sm:text-5xl">
          GCC HSE &amp; career{" "}
          <em className="font-serif font-normal italic text-ink">insights.</em>
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
          Evidence-based articles referencing official GCC labor ministries, OSHA, IOSH, NEBOSH, and IOGP methodologies. Sponsored posts are always clearly labelled.
        </p>
      </div>

      <div className="mt-8">
        {showSamples ? <DevSampleBanner context="sample blog articles" /> : null}

        {articles.length === 0 ? (
          <EmptyState
            title="Articles publishing soon"
            description="Approved articles from our Supabase editorial desk will appear here."
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {articles.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col justify-between rounded-md border border-hairline/20 bg-surface p-6 transition-colors hover:border-electric/50"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded bg-surface-alt px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      {post.category}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                      {post.readTime} · Updated {post.updatedAt}
                    </span>
                  </div>

                  <h2 className="mt-4 text-2xl font-semibold leading-snug text-ink">
                    <Link href={`/blog/${post.slug}`} className="hover:text-electric">
                      {post.title}
                    </Link>
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 space-y-3 border-t border-hairline/15 pt-4">
                  <p className="flex items-start gap-1.5 text-[11px] text-ink-subtle">
                    <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{post.disclaimer}</span>
                  </p>
                  <div className="flex items-center justify-between text-xs text-ink-subtle">
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      {post.author}
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 font-medium text-electric hover:text-electric-hover"
                    >
                      Read article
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
  );
}
