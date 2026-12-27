import Image from "next/image";
import { ArrowRight, Building2, CheckCircle2, ShieldAlert } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { Tilt3DCard } from "@/components/ui/tilt-3d-card";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const EMPLOYER_POINTS = [
  {
    lead: "Qualified GCC Talent:",
    text: "Reach OSHA, IOSH, NEBOSH, DHA, and engineering professionals across all 6 Gulf states.",
  },
  {
    lead: "Direct & Measurable Hiring:",
    text: "Direct employer application links with click analytics, duplicate filtering, and automatic expiry.",
  },
  {
    lead: "Strict Zero-Fee Policy:",
    text: "Zero fees charged to job seekers — backed by mandatory anti-scam moderation on every post.",
  },
];

export function EmployerCtaSection() {
  return (
    <section
      aria-labelledby="employer-cta-heading"
      className="bg-canvas py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="section-blue-royal relative overflow-hidden rounded-2xl border border-blue-300/30 p-7 text-white sm:p-10 lg:p-12">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-35" />

            <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="topic-badge-dark">
                  <Building2 className="h-3.5 w-3.5 text-[#F6C85F]" aria-hidden="true" />
                  <span>For GCC Employers &amp; Contractors</span>
                </div>

                <h2
                  id="employer-cta-heading"
                  className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl"
                >
                  Hire verified safety &amp; technical leaders{" "}
                  <span className="topic-highlight-dark">
                    <em className="font-serif font-normal italic">
                      without recruitment noise.
                    </em>
                  </span>
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-blue-100/95 sm:text-base">
                  Submit genuine vacancies in{" "}
                  <strong className="font-bold text-white">
                    UAE, Saudi Arabia, Qatar, Oman, Kuwait, or Bahrain
                  </strong>
                  . Every job listing passes <strong className="font-bold text-white">human moderation</strong> before going live to keep our board trusted and high-converting.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-blue-50">
                  {EMPLOYER_POINTS.map((point) => (
                    <li key={point.lead} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#F6C85F]"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-bold text-white">{point.lead}</strong> {point.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-3">
                  <LinkButton href="/post-a-job" variant="secondary" size="lg">
                    Post a Gulf Job
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </LinkButton>
                  <LinkButton
                    href="/services"
                    variant="outline"
                    size="lg"
                    className="border-blue-200/40 bg-white/10 text-white backdrop-blur-sm hover:border-white/75 hover:bg-white/20"
                  >
                    Explore Employer Services
                  </LinkButton>
                </div>
              </div>

              <div className="perspective-stage flex flex-col gap-4 lg:col-span-5">
                <Tilt3DCard maxTilt={6} className="rounded-xl">
                  <div className="img-3d-frame relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-blue-200/35">
                    <Image
                      src="/images/jobs-corporate-hiring.jpg"
                      alt="GCC employer reviewing candidate credentials during a modern corporate interview"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#08214A]/85 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-3 left-3 right-3">
                      <span className="inline-block rounded-full bg-maroon/95 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                        Direct Employer Hiring
                      </span>
                      <p className="mt-1 text-sm font-bold text-white">
                        Connect directly with certified GCC candidates
                      </p>
                    </div>
                  </div>
                </Tilt3DCard>

                <div className="rounded-xl border border-blue-200/25 bg-[#071D42]/85 p-4 text-xs leading-relaxed text-blue-100/90 backdrop-blur-sm">
                  <p className="flex items-center gap-1.5 font-mono font-bold uppercase tracking-wider text-white">
                    <ShieldAlert className="h-4 w-4 text-[#F6C85F]" aria-hidden="true" />
                    Applicant Protection Guarantee
                  </p>
                  <p className="mt-1.5">
                    <strong className="font-bold text-white">Gulf Opportunities strictly prohibits applicant fees.</strong>{" "}
                    Every employer must confirm <strong className="font-bold text-white">zero candidate charges</strong> before submitting a vacancy.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
