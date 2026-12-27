import React from "react";
import Link from "next/link";
import { BookOpenCheck, CalendarDays, Scale } from "lucide-react";
import { AdSlot } from "@/components/ui/ad-slot";

export interface ToolFaqItem {
  question: string;
  answer: string;
}

interface ToolSeoFooterProps {
  toolSlug: string;
  formulaTitle: string;
  formulaLines: string[];
  sourceName: string;
  sourceUrl?: string;
  lastUpdated: string;
  howToSteps: string[];
  faqs: ToolFaqItem[];
  relatedLinks: { label: string; href: string }[];
}

export function ToolSeoFooter({
  toolSlug,
  formulaTitle,
  formulaLines,
  sourceName,
  sourceUrl,
  lastUpdated,
  howToSteps,
  faqs,
  relatedLinks,
}: ToolSeoFooterProps) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="no-print mt-12 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <AdSlot slotKey={`tool_${toolSlug}_below`} label="Tool Reference Slot" />

      {/* Formula, Source & Last Updated Card */}
      <section className="rounded-md border border-gulfblue-border bg-gulfblue-mist/80 p-6 dark:border-hairline/20 dark:bg-surface sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline/15 pb-4">
          <h2 className="flex items-center gap-2 text-xl font-semibold text-sand-ink dark:text-sand">
            <Scale className="h-5 w-5" aria-hidden="true" />
            {formulaTitle}
          </h2>
          <span className="inline-flex items-center gap-1.5 rounded border border-hairline/20 bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink-muted">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
            Last Updated: {lastUpdated}
          </span>
        </div>

        <div className="mt-4 space-y-2 rounded border border-hairline/15 bg-canvas p-4 font-mono text-xs leading-relaxed text-ink">
          {formulaLines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        <p className="mt-4 text-xs leading-relaxed text-ink-muted">
          <strong className="text-ink">Reference Source:</strong>{" "}
          {sourceUrl ? (
            <a
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-electric underline underline-offset-2 hover:text-electric-hover"
            >
              {sourceName}
            </a>
          ) : (
            sourceName
          )}
          . Results are informational estimates; always confirm statutory or contractual requirements with your employer, MOHRE, or client HSE manual.
        </p>
      </section>

      {/* How-To Guide */}
      <section className="rounded-md border border-gulfblue-border bg-gulfblue-mist/80 p-6 dark:border-hairline/20 dark:bg-surface sm:p-8">
        <h2 className="flex items-center gap-2 text-xl font-semibold text-sand-ink dark:text-sand">
          <BookOpenCheck className="h-5 w-5" aria-hidden="true" />
          How to Use This Tool
        </h2>
        <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-ink-muted">
          {howToSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      {/* FAQs */}
      <section className="rounded-md border border-gulfblue-border bg-gulfblue-mist/80 p-6 dark:border-hairline/20 dark:bg-surface sm:p-8">
        <h2 className="text-xl font-semibold text-sand-ink dark:text-sand">
          Frequently Asked Questions
        </h2>
        <div className="mt-4 divide-y divide-hairline/15">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-4 first:pt-0 last:pb-0">
              <summary className="cursor-pointer list-none text-sm font-semibold text-ink hover:text-electric">
                {faq.question}
              </summary>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Internal Links */}
      <section className="rounded-md border border-gulfblue-border bg-gulfblue-soft/75 p-5 dark:border-hairline/15 dark:bg-canvas">
        <p className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
          Related Gulf Opportunities Tools &amp; Pages
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          {relatedLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded border border-hairline/20 bg-surface px-3 py-1.5 text-xs font-medium text-electric hover:border-electric"
            >
              {item.label} →
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
