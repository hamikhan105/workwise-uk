import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE_CONFIG.name} handles personal data, browser-only CV Builder privacy, analytics consent, and data deletion.`,
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
        — Legal · Last Updated 2026-12-20
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-sand-ink dark:text-sand sm:text-5xl">
        Privacy Policy
      </h1>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink-muted">
        <section className="rounded-md border border-hairline/15 bg-surface p-6">
          <h2 className="text-lg font-semibold text-ink">1. Data Minimization &amp; CV Builder Privacy</h2>
          <p className="mt-2">
            Our Gulf HSE CV Builder runs entirely inside your browser using <code className="font-mono">localStorage</code> and native print-to-PDF. We do not upload, store, or sell your CV content.
          </p>
        </section>

        <section className="rounded-md border border-hairline/15 bg-surface p-6">
          <h2 className="text-lg font-semibold text-ink">2. Information We Collect</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>Account profiles (job seeker, employer, admin) when you register via Supabase Auth.</li>
            <li>Employer job submissions, contact messages, and scam reports you voluntarily send.</li>
            <li>Newsletter email addresses with explicit opt-in consent and one-click unsubscribe.</li>
            <li>Aggregate, privacy-friendly analytics (page visits, apply clicks, tool usage, affiliate clicks) only when analytics consent is permitted.</li>
          </ul>
        </section>

        <section className="rounded-md border border-hairline/15 bg-surface p-6">
          <h2 className="text-lg font-semibold text-ink">3. Account &amp; Data Deletion</h2>
          <p className="mt-2">
            You may request complete account and personal data deletion at any time via{" "}
            <Link href="/contact" className="text-electric underline">
              our Contact / Data Deletion form
            </Link>{" "}
            or by emailing{" "}
            <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="text-electric underline">
              {SITE_CONFIG.supportEmail}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
