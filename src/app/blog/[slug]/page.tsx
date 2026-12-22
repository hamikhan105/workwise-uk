import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, ShieldAlert } from "lucide-react";
import { SAMPLE_GULF_ARTICLES } from "@/data/gulf-samples";
import { SITE_CONFIG } from "@/config/site";
import { AdSlot } from "@/components/ui/ad-slot";

export function generateStaticParams() {
  return SAMPLE_GULF_ARTICLES.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = SAMPLE_GULF_ARTICLES.find((a) => a.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = SAMPLE_GULF_ARTICLES.find((a) => a.slug === slug);
  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: { "@type": "Organization", name: post.author },
    publisher: { "@type": "Organization", name: SITE_CONFIG.name },
    mainEntityOfPage: `${SITE_CONFIG.domain}/blog/${post.slug}`,
  };

  const faqSchema =
    post.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }
      : null;

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      ) : null}

      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-electric hover:text-electric-hover"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Blog
      </Link>

      <header className="mt-6 border-b border-hairline/15 pb-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded bg-surface-alt px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
            {post.category}
          </span>
          {post.isSponsored ? (
            <span className="rounded border border-amber-500/40 bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] uppercase text-amber-300">
              Sponsored{post.sponsorName ? ` · ${post.sponsorName}` : ""}
            </span>
          ) : null}
          {post.isSample ? (
            <span className="rounded border border-hairline/25 bg-surface px-2 py-0.5 font-mono text-[10px] uppercase text-ink-subtle">
              Sample Article
            </span>
          ) : null}
        </div>

        <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-sand-ink dark:text-sand sm:text-5xl">
          {post.title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-ink-muted">{post.excerpt}</p>

        <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-ink-subtle">
          <span>By {post.author}</span>
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
            Updated {post.updatedAt}
          </span>
          <span>{post.readTime}</span>
        </div>
      </header>

      <div className="mt-6 flex items-start gap-2.5 rounded-md border border-hairline/20 bg-surface p-4 text-xs leading-relaxed text-ink-muted">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-sand-ink dark:text-sand" aria-hidden="true" />
        <p>{post.disclaimer}</p>
      </div>

      <div className="mt-8 space-y-8">
        {post.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-2xl font-semibold text-sand-ink dark:text-sand">
              {section.heading}
            </h2>
            {section.paragraphs.map((p) => (
              <p key={p} className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {p}
              </p>
            ))}
            {section.bullets ? (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-muted">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </div>

      {post.faqs.length > 0 ? (
        <section className="mt-10 rounded-md border border-hairline/20 bg-surface p-6">
          <h2 className="text-xl font-semibold text-sand-ink dark:text-sand">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 space-y-4">
            {post.faqs.map((faq) => (
              <div key={faq.question} className="border-t border-hairline/15 pt-3 first:border-t-0 first:pt-0">
                <h3 className="text-sm font-semibold text-ink">{faq.question}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <AdSlot slotKey="blog_inline" label="Article Footer Slot" />

      <div className="mt-8 flex flex-wrap gap-3 border-t border-hairline/15 pt-6">
        <Link href="/jobs" className="text-sm font-medium text-electric hover:underline">
          Browse Gulf HSE Jobs →
        </Link>
        <Link href="/tools/uae-gratuity-calculator" className="text-sm font-medium text-electric hover:underline">
          UAE Gratuity Calculator →
        </Link>
        <Link href="/tools/trir-ltifr-calculator" className="text-sm font-medium text-electric hover:underline">
          TRIR / LTIFR Calculator →
        </Link>
      </div>
    </article>
  );
}
