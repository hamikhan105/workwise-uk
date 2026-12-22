import type { Metadata } from "next";
import { ShieldAlert } from "lucide-react";

export const metadata: Metadata = {
  title: "Disclaimer & Anti-Scam Policy",
  description:
    "Important disclaimers regarding OSHA, IOSH, NEBOSH independence, labor law & safety calculators, affiliate disclosure, and job-seeker scam protection.",
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
        — Trust &amp; Compliance · Last Updated 2026-12-20
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-sand-ink dark:text-sand sm:text-5xl">
        Disclaimer &amp; Anti-Scam Policy
      </h1>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink-muted">
        <section className="rounded-md border border-amber-500/35 bg-amber-500/10 p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-ink">
            <ShieldAlert className="h-5 w-5 text-amber-400" aria-hidden="true" />
            1. Job Seeker Scam Warning
          </h2>
          <p className="mt-2">
            Gulf Opportunities never charges job seekers to apply. Never pay any third party for GCC work visas, offer letter stamping, medical fees, or interview booking. Always verify employer domains before sending passport copies.
          </p>
        </section>

        <section className="rounded-md border border-hairline/15 bg-surface p-6">
          <h2 className="text-lg font-semibold text-ink">2. Awarding Body Independence &amp; Certificates</h2>
          <p className="mt-2">
            Gulf Opportunities is completely independent of OSHA, IOSH, and NEBOSH. Any completion certificates issued through our platform quizzes in future phases are strictly titled <strong>&quot;Certificate of Completion&quot;</strong>, include a public verification page, and explicitly state they are <strong>NOT OSHA, IOSH, or NEBOSH qualifications</strong>.
          </p>
        </section>

        <section className="rounded-md border border-hairline/15 bg-surface p-6">
          <h2 className="text-lg font-semibold text-ink">3. Labor Law &amp; Safety Calculators</h2>
          <p className="mt-2">
            Our UAE Gratuity Calculator and TRIR/LTIFR Calculator display transparent formulas and official statutory/standard sources, but remain informational estimates—not formal legal, HR, or engineering advice.
          </p>
        </section>

        <section className="rounded-md border border-hairline/15 bg-surface p-6">
          <h2 className="text-lg font-semibold text-ink">4. Affiliate &amp; Sponsored Disclosure</h2>
          <p className="mt-2">
            Paid placements, featured jobs, and accredited training partner referrals are clearly labelled and use <code className="font-mono">rel=&quot;sponsored&quot;</code>.
          </p>
        </section>
      </div>
    </div>
  );
}
