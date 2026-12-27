import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ShieldAlert } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "About Gulf Opportunities",
  description:
    "About Gulf Opportunities: our mission to help HSE professionals and job seekers across UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain.",
};

const STANDARDS = [
  "Jobs only from direct employers, admin entry, or permitted feeds — zero forbidden scraping.",
  "Automatic duplicate removal and automatic hiding of expired listings.",
  "Zero fees charged to job seekers — ever. Scam warnings on every listing.",
  "No fake jobs, fake stats, fake partner logos, or fabricated reviews. Sample data is always clearly marked and removable.",
  "Affiliate course recommendations limited to accredited training providers with rel=\"sponsored\" and clear disclosure.",
  "Every calculator displays its formula/method, official source, and last-updated date.",
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
        — About Us
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-sand-ink dark:text-sand sm:text-5xl">
        Built for Gulf safety{" "}
        <em className="font-serif font-normal italic text-ink">careers.</em>
      </h1>
      <p className="mt-4 text-base leading-relaxed text-ink-muted">
        {SITE_CONFIG.name} is an independent career and safety platform dedicated to Health, Safety, and Environment (HSE) professionals and job seekers across the{" "}
        <strong className="text-ink">
          UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain
        </strong>
        .
      </p>

      <section className="mt-8 rounded-md border border-gulfblue-border bg-gulfblue-mist/85 p-6 dark:border-hairline/20 dark:bg-surface sm:p-8">
        <h2 className="text-xl font-semibold text-sand-ink dark:text-sand">
          Our Editorial &amp; Trust Commitments
        </h2>
        <ul className="mt-4 space-y-3 text-sm text-ink-muted">
          {STANDARDS.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sand-ink dark:text-sand" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-6 flex items-start gap-3 rounded-md border border-gulfblue-border bg-gulfblue-soft/75 p-5 text-xs leading-relaxed text-ink-muted dark:border-hairline/20 dark:bg-surface">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-sand-ink dark:text-sand" aria-hidden="true" />
        <p>
          <strong className="text-ink">Independence Notice:</strong> Gulf Opportunities is not endorsed by or affiliated with OSHA, IOSH, or NEBOSH. Official names are referenced purely for career guidance, and no official awarding-body logos are used without permission.
        </p>
      </section>

      <div className="mt-8 flex flex-wrap gap-4 text-sm font-medium">
        <Link href="/jobs" className="text-electric hover:underline">
          Explore Gulf HSE Jobs →
        </Link>
        <Link href="/tools" className="text-electric hover:underline">
          Open Free Tools →
        </Link>
        <Link href="/contact" className="text-electric hover:underline">
          Contact Our Desk →
        </Link>
      </div>
    </div>
  );
}
