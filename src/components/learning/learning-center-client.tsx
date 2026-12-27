"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  FileText,
  HelpCircle,
  Scale,
  Search,
  ShieldCheck,
} from "lucide-react";
import {
  GCC_SAFETY_REGULATIONS,
  HSE_ABBREVIATIONS,
  HSE_CORE_GUIDES,
  HSE_INTERVIEW_QA,
} from "@/data/hse-learning";
import { LinkButton } from "@/components/ui/button";
import { TopicHeader } from "@/components/ui/section-header";

type LearningTab = "interview" | "guides" | "dictionary" | "regulations" | "cv-templates";

export function LearningCenterClient() {
  const [tab, setTab] = useState<LearningTab>("interview");
  const [qaFilter, setQaFilter] = useState<string>("All");
  const [dictQuery, setDictQuery] = useState("");

  const filteredQa = useMemo(() => {
    if (qaFilter === "All") return HSE_INTERVIEW_QA;
    return HSE_INTERVIEW_QA.filter((item) => item.category === qaFilter);
  }, [qaFilter]);

  const filteredAbbr = useMemo(() => {
    const q = dictQuery.trim().toLowerCase();
    if (!q) return HSE_ABBREVIATIONS;
    return HSE_ABBREVIATIONS.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.context.toLowerCase().includes(q)
    );
  }, [dictQuery]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="section-blue-3d rounded-2xl p-6 sm:p-8 lg:p-10">
        <TopicHeader
          as="h1"
          eyebrow="Free GCC Field & Exam Preparation"
          titlePrefix="HSE learning"
          highlightedTopic="center."
          description={
            <>
              Master <strong className="font-bold text-gulfblue-deep dark:text-white">Safety Officer interview Q&amp;A</strong>,{" "}
              <strong className="font-bold text-gulfblue-deep dark:text-white">Risk Assessment, Permit to Work (PTW), Method Statements (RAMS)</strong>, Toolbox Talk guides,{" "}
              <strong className="font-bold text-gulfblue-deep dark:text-white">HSE Officer CV standards</strong>, abbreviations dictionary, and <strong className="font-bold text-maroon dark:text-maroon-soft">GCC safety regulations</strong>.
            </>
          }
          action={
            <LinkButton href="/tools/hse-templates" variant="secondary" size="md">
              Open Printable Templates
            </LinkButton>
          }
        />

        {/* 3D Maroon Navigation Tabs */}
        <div role="tablist" aria-label="HSE Learning sections" className="mt-7 flex flex-wrap gap-2.5">
          {(
            [
              { id: "interview", label: "Interview Q&A", icon: HelpCircle },
              { id: "guides", label: "PTW, RAMS, Risk & TBT Guides", icon: BookOpen },
              { id: "dictionary", label: "HSE Abbreviations Dictionary", icon: Search },
              { id: "regulations", label: "GCC Safety Regulations", icon: Scale },
              { id: "cv-templates", label: "HSE Officer CV Templates", icon: FileText },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={tab === item.id}
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold ${
                  tab === item.id ? "tab-maroon-3d-active" : "tab-maroon-3d"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8">
          {tab === "interview" ? (
            <div className="space-y-6">
              <div className="flex flex-wrap gap-2">
                {["All", "General HSE", "Construction", "Oil & Gas", "Safety Officer Behavioral"].map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setQaFilter(cat)}
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-bold ${
                        qaFilter === cat ? "tab-maroon-3d-active" : "tab-maroon-3d"
                      }`}
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>

              <div className="perspective-stage space-y-4">
                {filteredQa.map((item, idx) => (
                  <article
                    key={item.id}
                    className="card-3d rounded-xl p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-maroon-light px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-maroon dark:bg-maroon/30 dark:text-[#FFD6DE]">
                        {item.category}
                      </span>
                      <span className="font-mono text-xs font-bold text-gulfblue-mid dark:text-blue-300">
                        Q{idx + 1}
                      </span>
                    </div>
                    <h2 className="mt-2.5 text-lg font-bold text-gulfblue-deep dark:text-white">
                      {item.question}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.answer}</p>
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {item.keyTerms.map((term) => (
                        <span
                          key={term}
                          className="rounded-md border border-gulfblue-border bg-gulfblue-soft px-2.5 py-0.5 font-mono text-[10px] font-bold text-gulfblue-deep dark:border-hairline/20 dark:bg-canvas dark:text-blue-200"
                        >
                          {term}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ) : null}

          {tab === "guides" ? (
            <div className="perspective-stage grid grid-cols-1 gap-6 lg:grid-cols-2">
              {HSE_CORE_GUIDES.map((guide) => (
                <article
                  key={guide.id}
                  className="card-3d flex flex-col justify-between rounded-xl p-6"
                >
                  <div>
                    <h2 className="text-xl font-bold text-gulfblue-deep dark:text-white">
                      {guide.title}
                    </h2>
                    <p className="mt-2 text-sm text-ink-muted">{guide.summary}</p>
                    <ol className="mt-4 space-y-2.5 text-sm text-ink-muted">
                      {guide.steps.map((step) => (
                        <li
                          key={step}
                          className="rounded-lg border border-gulfblue-border/80 bg-gulfblue-mist/70 p-3 font-medium text-ink dark:border-hairline/15 dark:bg-canvas"
                        >
                          {step}
                        </li>
                      ))}
                    </ol>
                    <p className="mt-4 flex items-start gap-2 rounded-lg border border-maroon/20 bg-maroon-light/55 p-3 text-xs text-ink-muted dark:border-maroon-soft/30 dark:bg-maroon/20">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-maroon dark:text-maroon-soft" aria-hidden="true" />
                      <span>
                        <strong className="font-bold text-maroon dark:text-[#FFD6DE]">GCC Field Note:</strong>{" "}
                        {guide.gccNote}
                      </span>
                    </p>
                  </div>
                  {guide.toolLink ? (
                    <div className="mt-5 border-t border-gulfblue-border/75 pt-4 dark:border-hairline/15">
                      <Link
                        href={guide.toolLink.href}
                        className="inline-flex items-center gap-1 text-sm font-bold text-maroon hover:underline dark:text-maroon-soft"
                      >
                        {guide.toolLink.label}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          ) : null}

          {tab === "dictionary" ? (
            <div className="space-y-5">
              <div className="relative max-w-md">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-maroon"
                  aria-hidden="true"
                />
                <label htmlFor="abbr-search" className="sr-only">
                  Search HSE abbreviations
                </label>
                <input
                  id="abbr-search"
                  type="search"
                  value={dictQuery}
                  onChange={(e) => setDictQuery(e.target.value)}
                  placeholder="Search ALARP, PTW, LOTO, TRIR, WBGT, H2S..."
                  className="h-11 w-full rounded-lg border border-gulfblue-border bg-surface pl-10 pr-3 text-sm text-ink shadow-sm focus:border-maroon focus:outline-none dark:border-hairline/25"
                />
              </div>

              <div className="perspective-stage grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredAbbr.map((item) => (
                  <div
                    key={item.term}
                    className="card-3d rounded-xl p-4"
                  >
                    <p className="inline-block rounded-md bg-maroon-light px-2 py-0.5 font-mono text-sm font-extrabold text-maroon dark:bg-maroon/30 dark:text-[#FFD6DE]">
                      {item.term}
                    </p>
                    <p className="mt-2 text-sm font-bold text-gulfblue-deep dark:text-white">
                      {item.meaning}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{item.context}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {tab === "regulations" ? (
            <div className="perspective-stage grid grid-cols-1 gap-5 md:grid-cols-2">
              {GCC_SAFETY_REGULATIONS.map((reg) => (
                <article
                  key={reg.country}
                  className="card-3d rounded-xl p-6"
                >
                  <h2 className="inline-block rounded-md bg-gulfblue-soft px-3 py-1 text-xl font-bold text-gulfblue-deep dark:bg-surface-alt dark:text-white">
                    {reg.country}
                  </h2>
                  <p className="mt-2.5 text-xs font-bold text-ink">
                    Authorities: <span className="font-semibold text-ink-muted">{reg.authority}</span>
                  </p>
                  <p className="mt-1 font-mono text-[11px] font-semibold text-maroon dark:text-maroon-soft">
                    {reg.keyFramework}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-ink-muted">
                    {reg.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-maroon" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          ) : null}

          {tab === "cv-templates" ? (
            <div className="perspective-stage grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="card-3d rounded-xl p-6">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-maroon dark:text-maroon-soft">
                  ATS-Verified GCC Format
                </p>
                <h2 className="mt-2 text-xl font-bold text-gulfblue-deep dark:text-white">
                  GCC HSE Officer &amp; Safety Engineer CV Structure
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
                  <li>• <strong className="font-bold text-ink">Header:</strong> Name, target title, GCC city, mobile/WhatsApp, email, visa status, and driving license.</li>
                  <li>• <strong className="font-bold text-ink">Credentials Block (Top Third):</strong> List NEBOSH IGC/Diploma, IOSH, OSHA 30, ISO 45001, First Aid with awarding body &amp; year.</li>
                  <li>• <strong className="font-bold text-ink">Quantified Site Impact:</strong> Cite man-hours supervised without LTI, PTW audits closed, toolbox talks delivered, and client approvals (ADNOC, Aramco, Ashghal, PDO).</li>
                  <li>• <strong className="font-bold text-ink">Zero Graphics / Tables Trap:</strong> Use single-column ATS-safe typography so recruiter parsers read every credential.</li>
                </ul>
                <div className="mt-5 flex flex-wrap gap-3">
                  <LinkButton href="/tools/cv-builder" variant="secondary" size="md">
                    Launch Free Gulf CV Builder (PDF)
                  </LinkButton>
                  <LinkButton href="/tools/hse-templates" variant="outline" size="md">
                    View Printable HSE Templates
                  </LinkButton>
                </div>
              </div>

              <div className="card-3d rounded-xl p-6">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-gulfblue-mid dark:text-blue-300">
                  Downloadable / Printable Reference Pack
                </p>
                <h2 className="mt-2 text-xl font-bold text-gulfblue-deep dark:text-white">
                  Free Open-License Field Safety Sheets
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  All templates authored by <strong className="font-bold text-ink">Gulf Opportunities</strong> are{" "}
                  <strong className="font-bold text-ink">100% free</strong> for personal study and workplace adaptation — print directly to PDF from your browser with zero paywalls.
                </p>
                <ul className="mt-4 space-y-2.5 text-sm font-semibold">
                  <li>
                    <Link href="/tools/hse-templates" className="text-gulfblue-mid hover:text-maroon hover:underline dark:text-blue-300">
                      → Daily Toolbox Talk (TBT) Briefing &amp; Attendance Sheet
                    </Link>
                  </li>
                  <li>
                    <Link href="/tools/hse-templates" className="text-gulfblue-mid hover:text-maroon hover:underline dark:text-blue-300">
                      → Job Safety Analysis (JSA) &amp; 5×5 Risk Assessment Form
                    </Link>
                  </li>
                  <li>
                    <Link href="/tools/hse-templates" className="text-gulfblue-mid hover:text-maroon hover:underline dark:text-blue-300">
                      → General / Hot Work Permit to Work (PTW) Checklist Form
                    </Link>
                  </li>
                  <li>
                    <Link href="/tools/hse-templates" className="text-gulfblue-mid hover:text-maroon hover:underline dark:text-blue-300">
                      → Incident &amp; Near-Miss Investigation Report Template
                    </Link>
                  </li>
                  <li>
                    <Link href="/tools/safety-checklists" className="text-gulfblue-mid hover:text-maroon hover:underline dark:text-blue-300">
                      → Interactive PPE, Fire, Working at Height &amp; Manual Handling Checklists
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
