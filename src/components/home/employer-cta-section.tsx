import { ArrowRight, Building2, CheckCircle2, ShieldAlert } from "lucide-react";
import { LinkButton } from "@/components/ui/button";

const EMPLOYER_POINTS = [
  "Reach OSHA, IOSH, and NEBOSH-qualified HSE talent across all 6 GCC states",
  "Direct employer apply links with click analytics, duplicate filtering & auto-expiry",
  "Zero fees for job seekers — moderation and applicant-fee checks before publication",
];

export function EmployerCtaSection() {
  return (
    <section
      aria-labelledby="employer-cta-heading"
      className="border-b border-hairline/15 bg-charcoal py-16 text-sand-light sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 rounded-md border border-sand/20 bg-charcoal-surface p-8 sm:p-10 lg:grid-cols-12 lg:p-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded border border-sand/25 bg-charcoal px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-sand">
              <Building2 className="h-3.5 w-3.5 text-sand" aria-hidden="true" />
              For GCC Employers &amp; Contractors
            </div>
            <h2
              id="employer-cta-heading"
              className="mt-4 text-3xl font-semibold leading-tight text-sand sm:text-4xl"
            >
              Find skilled safety professionals{" "}
              <em className="font-serif font-normal italic text-sand-light">
                without recruitment noise.
              </em>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-sand/80 sm:text-base">
              Submit real HSE vacancies in UAE, Saudi Arabia, Qatar, Oman, Kuwait, or Bahrain. Every listing passes moderation before going live.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-sand/90">
              {EMPLOYER_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-sand"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 border-t border-sand/15 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div className="rounded border border-sand/20 bg-charcoal p-4 text-xs leading-relaxed text-sand/80">
              <p className="flex items-center gap-1.5 font-mono uppercase tracking-wider text-sand">
                <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                Applicant Protection Guarantee
              </p>
              <p className="mt-1.5">
                Gulf Opportunities strictly prohibits applicant fees. Employers must confirm zero candidate fees during job submission.
              </p>
            </div>
            <div className="mt-2 flex flex-col gap-3">
              <LinkButton href="/post-a-job" variant="primary" size="lg">
                Post a Gulf HSE Job
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton
                href="/services"
                variant="outline"
                size="lg"
                className="border-sand/30 bg-transparent text-sand-light hover:border-sand/60 hover:bg-charcoal"
              >
                Explore Employer &amp; Career Services
              </LinkButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
