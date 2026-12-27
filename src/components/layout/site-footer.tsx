import Link from "next/link";
import { FOOTER_COLUMNS, SITE_CONFIG } from "@/config/site";
import { GulfLogo } from "@/components/brand/gulf-logo";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t-2 border-gulfblue-border bg-canvas dark:border-hairline/20">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-gulfblue-deep via-maroon to-gulfblue-mid"
      />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Trust Statements */}
          <div className="md:col-span-4">
            <Link href="/" className="inline-flex items-center transition-transform duration-200 hover:scale-[1.02]">
              <GulfLogo showTagline />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
              {SITE_CONFIG.description}
            </p>
            <div className="mt-5 space-y-2.5 rounded-xl border border-gulfblue-border bg-gulfblue-mist/80 p-4 text-xs leading-relaxed text-ink-muted dark:border-hairline/20 dark:bg-surface/70">
              <p>
                <strong className="font-bold text-maroon dark:text-maroon-soft">Zero Applicant Fees:</strong>{" "}
                Gulf Opportunities <strong className="font-semibold text-ink">never charges job seekers</strong> to apply. Report any listing requesting visa or recruitment fees immediately.
              </p>
              <p>
                <strong className="font-bold text-gulfblue-deep dark:text-blue-200">Independent Platform:</strong>{" "}
                We are not an accredited training provider and are not affiliated with{" "}
                <strong className="font-semibold text-ink">NEBOSH, IOSH, OSHA, BCSP, or ISO</strong>. Always verify providers on official awarding body portals.
              </p>
            </div>
          </div>

          {/* Platform */}
          <div className="md:col-span-2">
            <h2 className="inline-block rounded-md bg-maroon-light px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-maroon dark:bg-maroon/30 dark:text-[#FFD6DE]">
              Explore GCC
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_COLUMNS.platform.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-medium text-ink-muted transition-colors hover:text-maroon dark:hover:text-maroon-soft"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Safety Tools */}
          <div className="md:col-span-2">
            <h2 className="inline-block rounded-md bg-gulfblue-soft px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-gulfblue-deep dark:bg-surface-alt dark:text-blue-200">
              Safety Tools
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_COLUMNS.toolsAndPortals.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-medium text-ink-muted transition-colors hover:text-maroon dark:hover:text-maroon-soft"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Portals & Company */}
          <div className="md:col-span-2">
            <h2 className="inline-block rounded-md bg-maroon-light px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-maroon dark:bg-maroon/30 dark:text-[#FFD6DE]">
              Portals
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_COLUMNS.accountsAndCompany.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-medium text-ink-muted transition-colors hover:text-maroon dark:hover:text-maroon-soft"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Compliance */}
          <div className="md:col-span-2">
            <h2 className="inline-block rounded-md bg-gulfblue-soft px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-gulfblue-deep dark:bg-surface-alt dark:text-blue-200">
              Legal &amp; Trust
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_COLUMNS.legal.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-medium text-ink-muted transition-colors hover:text-maroon dark:hover:text-maroon-soft"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-gulfblue-border/80 pt-6 text-xs text-ink-subtle dark:border-hairline/15 sm:flex-row sm:items-center">
          <p>
            &copy; {year} <strong className="font-semibold text-ink">{SITE_CONFIG.name}</strong>. Serving{" "}
            <strong className="font-semibold text-ink">UAE, Saudi Arabia, Qatar, Oman, Kuwait &amp; Bahrain</strong>.
          </p>
          <p className="rounded-full border border-maroon/25 bg-maroon-light px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-maroon dark:border-maroon-soft/30 dark:bg-maroon/25 dark:text-[#FFD6DE]">
            Anti-Scam Vetted · Zero Candidate Fees
          </p>
        </div>
      </div>
    </footer>
  );
}
