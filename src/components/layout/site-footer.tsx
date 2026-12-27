import Link from "next/link";
import { FOOTER_COLUMNS, SITE_CONFIG } from "@/config/site";
import { GulfLogo } from "@/components/brand/gulf-logo";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline/15 bg-canvas">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Trust Statements */}
          <div className="md:col-span-4">
            <Link href="/" className="inline-flex items-center">
              <GulfLogo showTagline />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-subtle">
              {SITE_CONFIG.description}
            </p>
            <div className="mt-5 space-y-2 border-l-2 border-hairline/25 pl-3 text-xs leading-relaxed text-ink-subtle">
              <p>
                <strong className="text-ink-muted">Zero Applicant Fees:</strong>{" "}
                Gulf Opportunities never charges job seekers to apply. Report any listing requesting visa or recruitment fees immediately.
              </p>
              <p>
                <strong className="text-ink-muted">Independent Platform:</strong>{" "}
                We are not an accredited training provider and are not affiliated with NEBOSH, IOSH, OSHA, BCSP, or ISO. Always verify providers on official awarding body portals.
              </p>
            </div>
          </div>

          {/* Platform */}
          <div className="md:col-span-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-sand-ink dark:text-sand">
              Explore GCC
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_COLUMNS.platform.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink-subtle transition-colors hover:text-electric"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Safety Tools */}
          <div className="md:col-span-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-sand-ink dark:text-sand">
              Safety Tools
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_COLUMNS.toolsAndPortals.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink-subtle transition-colors hover:text-electric"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Portals & Company */}
          <div className="md:col-span-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-sand-ink dark:text-sand">
              Portals
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_COLUMNS.accountsAndCompany.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink-subtle transition-colors hover:text-electric"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Compliance */}
          <div className="md:col-span-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-sand-ink dark:text-sand">
              Legal &amp; Trust
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_COLUMNS.legal.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink-subtle transition-colors hover:text-electric"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-hairline/15 pt-6 text-xs text-ink-subtle sm:flex-row sm:items-center">
          <p>
            &copy; {year} {SITE_CONFIG.name}. Serving UAE, Saudi Arabia, Qatar, Oman, Kuwait &amp; Bahrain.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-wider">
            Applicant Safety First · Zero Candidate Fees
          </p>
        </div>
      </div>
    </footer>
  );
}
