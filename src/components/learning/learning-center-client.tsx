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
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-hairline/15 pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
            — Free GCC Field &amp; Exam Preparation
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-sand-ink dark:text-sand sm:text-5xl">
            HSE learning{" "}
            <em className="font-serif font-normal italic text-ink">center.</em>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
            Practical interview Q&amp;A, Risk Assessment, Permit to Work (PTW), Method Statement (RAMS), Toolbox Talk guides, HSE Officer CV standards, searchable abbreviations dictionary, and GCC safety regulations.
          </p>
        </div>
        <LinkButton href="/tools/hse-templates" variant="primary" size="md">
          Open Printable Templates
        </LinkButton>
      </div>

      {/* Navigation Tabs */}
      <div role="tablist" aria-label="HSE Learning sections" className="mt-6 flex flex-wrap gap-2">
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
              className={`inline-flex items-center gap-1.5 rounded-md border px-3.5 py-2 text-xs font-medium transition-colors ${
                tab === item.id
                  ? "border-electric bg-electric text-white"
                  : "border-hairline/20 bg-surface text-ink-muted hover:text-ink"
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
                    className={`rounded border px-3 py-1 text-xs font-medium ${
                      qaFilter === cat
                        ? "border-electric bg-electric/15 text-electric"
                        : "border-hairline/20 bg-surface text-ink-muted hover:text-ink"
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>

            <div className="space-y-4">
              {filteredQa.map((item, idx) => (
                <article
                  key={item.id}
                  className="rounded-md border border-hairline/20 bg-surface p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded bg-surface-alt px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      {item.category}
                    </span>
                    <span className="font-mono text-[11px] text-ink-subtle">Q{idx + 1}</span>
                  </div>
                  <h2 className="mt-2.5 text-lg font-semibold text-ink">{item.question}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.answer}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.keyTerms.map((term) => (
                      <span
                        key={term}
                        className="rounded border border-hairline/15 bg-canvas px-2 py-0.5 font-mono text-[10px] text-ink-subtle"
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
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {HSE_CORE_GUIDES.map((guide) => (
              <article
                key={guide.id}
                className="flex flex-col justify-between rounded-md border border-hairline/20 bg-surface p-6"
              >
                <div>
                  <h2 className="text-xl font-semibold text-ink">{guide.title}</h2>
                  <p className="mt-2 text-sm text-ink-muted">{guide.summary}</p>
                  <ol className="mt-4 space-y-2.5 text-sm text-ink-muted">
                    {guide.steps.map((step) => (
                      <li key={step} className="rounded border border-hairline/15 bg-canvas p-3">
                        {step}
                      </li>
                    ))}
                  </ol>
                  <p className="mt-4 flex items-start gap-2 text-xs text-sand-ink dark:text-sand">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      <strong>GCC Field Note:</strong> {guide.gccNote}
                    </span>
                  </p>
                </div>
                {guide.toolLink ? (
                  <div className="mt-5 border-t border-hairline/15 pt-4">
                    <Link
                      href={guide.toolLink.href}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-electric hover:underline"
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
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle"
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
                className="h-10 w-full rounded-md border border-hairline/25 bg-surface pl-9 pr-3 text-sm text-ink focus:border-electric focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredAbbr.map((item) => (
                <div
                  key={item.term}
                  className="rounded-md border border-hairline/20 bg-surface p-4"
                >
                  <p className="font-mono text-sm font-bold text-electric">{item.term}</p>
                  <p className="mt-1 text-sm font-semibold text-ink">{item.meaning}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{item.context}</p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {tab === "regulations" ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {GCC_SAFETY_REGULATIONS.map((reg) => (
              <article
                key={reg.country}
                className="rounded-md border border-hairline/20 bg-surface p-6"
              >
                <h2 className="text-xl font-semibold text-sand-ink dark:text-sand">
                  {reg.country}
                </h2>
                <p className="mt-1 text-xs font-medium text-ink">
                  Authorities: {reg.authority}
                </p>
                <p className="mt-1 font-mono text-[11px] text-ink-subtle">{reg.keyFramework}</p>
                <ul className="mt-4 space-y-2 text-sm text-ink-muted">
                  {reg.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        ) : null}

        {tab === "cv-templates" ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-md border border-hairline/20 bg-surface p-6">
              <p className="font-mono text-[10px] uppercase tracking-wider text-electric">
                ATS-Verified GCC Format
              </p>
              <h2 className="mt-2 text-xl font-semibold text-ink">
                GCC HSE Officer &amp; Safety Engineer CV Structure
              </h2>
              <ul className="mt-4 space-y-2 text-sm text-ink-muted">
                <li>• <strong>Header:</strong> Name, target title, GCC city, mobile/WhatsApp, email, visa status, and driving license.</li>
                <li>• <strong>Credentials Block (Top Third):</strong> List NEBOSH IGC/Diploma, IOSH, OSHA 30, ISO 45001, First Aid with awarding body &amp; year.</li>
                <li>• <strong>Quantified Site Impact:</strong> Cite man-hours supervised without LTI, PTW audits closed, toolbox talks delivered, and client approvals (ADNOC, Aramco, Ashghal, PDO).</li>
                <li>• <strong>Zero Graphics / Tables Trap:</strong> Use single-column ATS-safe typography so recruiter parsers read every credential.</li>
              </ul>
              <div className="mt-5 flex flex-wrap gap-3">
                <LinkButton href="/tools/cv-builder" variant="primary" size="md">
                  Launch Free Gulf CV Builder (PDF)
                </LinkButton>
                <LinkButton href="/tools/hse-templates" variant="outline" size="md">
                  View Printable HSE Templates
                </LinkButton>
              </div>
            </div>

            <div className="rounded-md border border-hairline/20 bg-surface p-6">
              <p className="font-mono text-[10px] uppercase tracking-wider text-sand-ink dark:text-sand">
                Downloadable / Printable Reference Pack
              </p>
              <h2 className="mt-2 text-xl font-semibold text-ink">
                Free Open-License Field Safety Sheets
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                All templates authored by Gulf Opportunities are free for personal study and workplace adaptation — print directly to PDF from your browser with zero paywalls.
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <Link href="/tools/hse-templates" className="text-electric hover:underline">
                    → Daily Toolbox Talk (TBT) Briefing &amp; Attendance Sheet
                  </Link>
                </li>
                <li>
                  <Link href="/tools/hse-templates" className="text-electric hover:underline">
                    → Job Safety Analysis (JSA) &amp; 5×5 Risk Assessment Form
                  </Link>
                </li>
                <li>
                  <Link href="/tools/hse-templates" className="text-electric hover:underline">
                    → General / Hot Work Permit to Work (PTW) Checklist Form
                  </Link>
                </li>
                <li>
                  <Link href="/tools/hse-templates" className="text-electric hover:underline">
                    → Incident &amp; Near-Miss Investigation Report Template
                  </Link>
                </li>
                <li>
                  <Link href="/tools/safety-checklists" className="text-electric hover:underline">
                    → Interactive PPE, Fire, Working at Height &amp; Manual Handling Checklists
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
