import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms governing use of ${SITE_CONFIG.name} job listings, employer submissions, calculators, and resources.`,
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
        — Legal · Last Updated 2026-12-20
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-sand-ink dark:text-sand sm:text-5xl">
        Terms of Use
      </h1>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink-muted">
        <section className="rounded-md border border-hairline/15 bg-surface p-6">
          <h2 className="text-lg font-semibold text-ink">1. Free Access &amp; Zero Applicant Fees</h2>
          <p className="mt-2">
            {SITE_CONFIG.name} is free for job seekers. Employers and recruiters submitting listings agree never to charge applicants for visas, recruitment processing, interviews, or onboarding. Violating listings are removed immediately and banned.
          </p>
        </section>

        <section className="rounded-md border border-hairline/15 bg-surface p-6">
          <h2 className="text-lg font-semibold text-ink">2. Acceptable Use &amp; Anti-Scraping</h2>
          <p className="mt-2">
            Automated scraping, bulk harvesting of employer contact information, spamming forms, or submitting fraudulent job listings is prohibited.
          </p>
        </section>

        <section className="rounded-md border border-hairline/15 bg-surface p-6">
          <h2 className="text-lg font-semibold text-ink">3. Informational Tools &amp; Third-Party Links</h2>
          <p className="mt-2">
            Calculators and articles are provided for general educational reference. Sponsored and affiliate links are clearly disclosed and marked with <code className="font-mono">rel=&quot;sponsored&quot;</code>.
          </p>
        </section>
      </div>
    </div>
  );
}
