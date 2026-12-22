import type { Metadata } from "next";
import { ArrowRight, Briefcase, CheckCircle2, FileText, Globe } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { LinkButton } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Services — Employer Hiring, HSE CV Review & Digital Solutions",
  description:
    "Featured Gulf HSE job placements, sponsored safety guides, ATS CV review services, and custom web platforms.",
};

const SERVICES = [
  {
    icon: Briefcase,
    title: "Employer Featured Job Placements",
    summary:
      "Pin verified UAE, Saudi, Qatar, Oman, Kuwait, or Bahrain HSE vacancies to the top of search results with clear Featured attribution.",
    points: [
      "Direct applicant routing to your official ATS or HR portal",
      "Real-time views & apply-click reporting",
      "Zero fees ever charged to candidates",
    ],
    ctaLabel: "Submit a Job",
    ctaHref: "/post-a-job",
  },
  {
    icon: FileText,
    title: "HSE Career & ATS CV Review",
    summary:
      "Start with our free PDF CV Builder, or request a tailored senior review for Gulf EPC, Oil & Gas, and Infrastructure HSE applications.",
    points: [
      "Aligned with GCC EPC & OSHAD / Aramco recruiter checklists",
      "Clear NEBOSH / IOSH / OSHA credential hierarchy",
      "Transparent scope & turnaround via our Contact desk",
    ],
    ctaLabel: "Request CV Review",
    ctaHref: "/contact?subject=HSE%20CV%20Review%20Inquiry",
  },
  {
    icon: Globe,
    title: "Sponsored Educational Content & Digital Platforms",
    summary:
      "Partner with Gulf Opportunities for clearly disclosed sponsored safety resources (rel=\"sponsored\") or custom web engineering.",
    points: [
      "Strictly accredited HSE training providers & safety brands",
      "Full disclosure & rel=\"sponsored\" SEO compliance",
      "Custom web & workflow engineering via ZibaHub Studio",
    ],
    ctaLabel: "Partner With Us",
    ctaHref: "/contact?subject=Sponsorship%20%26%20Partnership",
  },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="border-b border-hairline/15 pb-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
          — Own Services &amp; Partnerships
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-sand-ink dark:text-sand sm:text-5xl">
          Services for GCC employers &amp;{" "}
          <em className="font-serif font-normal italic text-ink">HSE leaders.</em>
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
          Core job search and calculators on Gulf Opportunities remain 100% free. Our revenue comes from ethical employer placements, accredited course affiliates, non-intrusive ads, and direct professional services.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {SERVICES.map((svc) => {
          const Icon = svc.icon;
          return (
            <div
              key={svc.title}
              className="flex flex-col justify-between rounded-md border border-hairline/20 bg-surface p-6"
            >
              <div>
                <span className="flex h-10 w-10 items-center justify-center rounded border border-hairline/20 bg-canvas text-sand-ink dark:text-sand">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-xl font-semibold text-ink">{svc.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{svc.summary}</p>
                <ul className="mt-5 space-y-2 text-xs text-ink-muted">
                  {svc.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sand-ink dark:text-sand" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 border-t border-hairline/15 pt-4">
                <LinkButton href={svc.ctaHref} variant="primary" size="md" className="w-full">
                  {svc.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </LinkButton>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-10 rounded-md border border-hairline/20 bg-surface p-6 text-sm text-ink-muted">
        <p>
          Direct partnership inquiries:{" "}
          <a
            href={`mailto:${SITE_CONFIG.businessEmail}`}
            className="font-medium text-electric hover:underline"
          >
            {SITE_CONFIG.businessEmail}
          </a>
        </p>
      </div>
    </div>
  );
}
