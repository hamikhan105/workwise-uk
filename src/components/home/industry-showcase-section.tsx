"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness } from "lucide-react";

const INDUSTRY_CARDS = [
  {
    title: "HSE & Construction",
    category: "SITE SAFETY · INFRASTRUCTURE",
    description: "Explore safety, site supervision, civil works and NEBOSH-related career paths.",
    href: "/jobs?category=health-safety",
    image:
      "https://images.unsplash.com/photo-1759922378219-1d31edb644f4?auto=format&fit=crop&w=1400&q=85",
    alt: "Construction worker wearing a hard hat and high-visibility vest at a building site",
    credit: "SMKN 1 Gantar",
  },
  {
    title: "Oil, Gas & Engineering",
    category: "ENERGY · TECHNICAL ROLES",
    description: "Discover engineering, operations, maintenance and industrial opportunities.",
    href: "/jobs?category=oil-gas",
    image:
      "https://images.unsplash.com/photo-1596980786765-775174984ec9?auto=format&fit=crop&w=1100&q=85",
    alt: "Large industrial oil refinery with processing towers and pipework",
    credit: "Ali Mucci",
  },
  {
    title: "Healthcare & Nursing",
    category: "MEDICAL · PATIENT CARE",
    description: "Find clinical, nursing, diagnostic and allied-health career resources.",
    href: "/jobs?category=medical-healthcare",
    image:
      "https://images.unsplash.com/photo-1758691463110-697a814b2033?auto=format&fit=crop&w=1100&q=85",
    alt: "Two medical doctors reviewing a brain scan together in a hospital",
    credit: "Vitaly Gariev",
  },
  {
    title: "Business & Professional",
    category: "OFFICE · DIGITAL · MANAGEMENT",
    description: "Browse professional, technology, administration and business career paths.",
    href: "/jobs?category=it-computer",
    image:
      "https://images.unsplash.com/photo-1774600134168-b9ebd714e4e1?auto=format&fit=crop&w=1100&q=85",
    alt: "Business team collaborating around laptops in a modern office",
    credit: "Fiqih Alfarish",
  },
];

export function IndustryShowcaseSection() {
  return (
    <section
      aria-labelledby="industry-showcase-heading"
      className="relative isolate overflow-hidden border-y border-hairline/20 bg-surface-alt py-16 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-sand/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-charcoal/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="go-reveal flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-sand/50 bg-surface/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.17em] text-sand-ink shadow-sm">
              <BriefcaseBusiness className="h-3.5 w-3.5" aria-hidden="true" />
              Explore career industries
            </div>
            <h2
              id="industry-showcase-heading"
              className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl"
            >
              Find your place in the{" "}
              <em className="font-serif font-normal italic text-charcoal">Gulf workforce.</em>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
              Explore opportunities across the sectors shaping the GCC region, from
              site safety and energy to healthcare and professional services.
            </p>
          </div>
          <Link
            href="/jobs"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-charcoal/20 bg-surface px-4 py-2.5 text-sm font-semibold text-charcoal shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-sand hover:bg-charcoal hover:text-white hover:shadow-lg"
          >
            Explore all jobs
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="perspective-grid mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:auto-rows-[245px] xl:grid-cols-4">
          {INDUSTRY_CARDS.map((card, index) => {
            const featured = index === 0;

            return (
              <Link
                key={card.title}
                href={card.href}
                className={[
                  "industry-3d-card group relative isolate block min-h-[270px] overflow-hidden rounded-2xl border border-white/50 bg-charcoal shadow-xl shadow-charcoal/10",
                  "go-reveal",
                  featured ? "xl:col-span-2 xl:row-span-2 xl:min-h-[510px]" : "xl:min-h-[245px]",
                ].join(" ")}
                style={{ animationDelay: `${index * 110}ms` }}
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  priority={featured}
                  sizes={
                    featured
                      ? "(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 50vw"
                      : "(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  }
                  className="industry-3d-card__image object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#071A2D]/95 via-[#071A2D]/35 to-[#071A2D]/5 transition-opacity duration-500 group-hover:from-[#071A2D]/90" />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/15 transition-colors duration-500 group-hover:ring-sand/70" />

                <div className="industry-3d-card__content absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/20 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/90 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-sand shadow-[0_0_12px_rgba(184,221,58,0.9)]" />
                    {card.category}
                  </div>
                  <h3
                    className={[
                      "max-w-xl font-semibold leading-tight text-white",
                      featured ? "text-3xl sm:text-4xl lg:text-5xl" : "text-2xl",
                    ].join(" ")}
                  >
                    {card.title}
                  </h3>
                  <p className="mt-2 max-w-lg text-xs leading-relaxed text-white/80 sm:text-sm">
                    {card.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-white/20 pt-3">
                    <span className="text-[10px] text-white/60">
                      Photo: {card.credit} · Unsplash
                    </span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-sand/60 bg-sand text-charcoal shadow-lg transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <p className="mt-4 text-[10px] leading-relaxed text-ink-subtle">
          Industry photographs are representative visuals only. They are not live job
          vacancies, employer endorsements or confirmation of a specific GCC worksite.
        </p>
      </div>
    </section>
  );
}
