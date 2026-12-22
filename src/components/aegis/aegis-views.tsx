"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Bookmark,
  CheckCircle2,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  AEGIS_BLOG_POSTS,
  AEGIS_CERTIFICATIONS,
  AEGIS_COUNTRIES,
  AEGIS_RESOURCES,
  AEGIS_SECTORS,
  AEGIS_TOOLS,
  type AegisJob,
  type AegisRoute,
  type CertTab,
  type CountrySlug,
  type DashboardTab,
  type HomeTab,
  type PreviewListState,
  type SortOption,
  type SubmittedApplication,
  type ToolsTab,
} from "@/data/aegis-data";
import { calculateSafetyRates } from "@/lib/calculators/safety-rates";
import {
  AriaTablist,
  EditorialPhoto,
  EmptyJobsState,
  ErrorJobsState,
  JobCard,
  JobCardSkeletonGrid,
  PreviewStateToolbar,
  StatusBadge,
} from "./aegis-primitives";
import type { AutocompleteOption } from "./aegis-modals";

const PAGE_SIZE = 6;

/* ==========================================================================
   Reusable Autocomplete Search Field
   ========================================================================== */
function AutocompleteInput({
  id,
  value,
  onChange,
  onSubmit,
  placeholder,
  variant = "light",
  getSuggestions,
  onSelectSuggestion,
}: {
  id: string;
  value: string;
  onChange: (val: string) => void;
  onSubmit?: () => void;
  placeholder: string;
  variant?: "dark" | "light";
  getSuggestions: (q: string) => AutocompleteOption[];
  onSelectSuggestion: (opt: AutocompleteOption) => void;
}) {
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(-1);
  const items = getSuggestions(value);

  const grouped = items.reduce<Record<string, Array<{ item: AutocompleteOption; idx: number }>>>(
    (acc, item, idx) => {
      if (!acc[item.group]) acc[item.group] = [];
      acc[item.group].push({ item, idx });
      return acc;
    },
    {}
  );

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!open || items.length === 0) {
      if (e.key === "Enter" && onSubmit) {
        e.preventDefault();
        onSubmit();
      }
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlight((h) => (h + 1) % items.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlight((h) => (h - 1 + items.length) % items.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (highlight >= 0 && items[highlight]) {
        setOpen(false);
        onSelectSuggestion(items[highlight]);
      } else if (onSubmit) {
        setOpen(false);
        onSubmit();
      }
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  return (
    <div className="relative w-full">
      <Search
        className={`pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 ${
          variant === "dark" ? "text-[#A8A49A]" : "text-[#5C584F]"
        }`}
        aria-hidden="true"
      />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          setOpen(true);
          setHighlight(-1);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        autoComplete="off"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={open && items.length > 0}
        aria-controls={`${id}-listbox`}
        className={
          variant === "dark"
            ? "h-11 w-full rounded-[8px] border border-transparent bg-transparent pl-10 pr-3 text-sm text-[#F5F1E8] placeholder:text-[#A8A49A] focus:border-[#7AA0FF] focus:bg-[#1E1E1C]/60 focus:outline-none"
            : "min-h-[40px] w-full rounded-[8px] border border-[#CEC5B6] bg-white pl-9 pr-3 text-sm text-[#1E1E1C] placeholder:text-[#5C584F]/75 transition-all hover:border-[#9D9485] focus:border-[#2F6BFF] focus:outline-none focus:ring-2 focus:ring-[#7AA0FF]"
        }
      />

      {open && items.length > 0 && (
        <div
          id={`${id}-listbox`}
          role="listbox"
          className="absolute left-0 right-0 top-[calc(100%+6px)] z-[60] max-h-80 overflow-y-auto rounded-[8px] border border-[#CEC5B6] bg-white p-1.5 text-[#1E1E1C] shadow-aegis-popover"
        >
          {Object.entries(grouped).map(([groupName, entries]) => (
            <div key={groupName}>
              <div className="px-2.5 pb-1 pt-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#5C584F]">
                {groupName}
              </div>
              {entries.map(({ item, idx }) => (
                <button
                  key={`${item.label}-${idx}`}
                  type="button"
                  role="option"
                  aria-selected={idx === highlight}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    setOpen(false);
                    onSelectSuggestion(item);
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-[6px] px-2.5 py-2 text-left text-sm transition-colors ${
                    idx === highlight ? "bg-[#F5F1E8]" : "hover:bg-[#F5F1E8]"
                  }`}
                >
                  <span className="font-medium text-[#1E1E1C]">{item.label}</span>
                  <span className="shrink-0 text-xs text-[#5C584F]">{item.meta}</span>
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
   HOME VIEW
   ========================================================================== */
export function HomeView({
  allJobs,
  homeTab,
  onChangeHomeTab,
  previewState,
  onChangePreview,
  showInspector,
  onToggleInspector,
  onRetryFeed,
  onResetFilters,
  savedIds,
  appliedIds,
  openShareJobId,
  onToggleShare,
  onShareAction,
  onToggleSave,
  onApply,
  onNavigate,
  onJumpCountry,
  onQuickCert,
  onQuickQuery,
  getSuggestions,
  onSelectSuggestion,
}: {
  allJobs: AegisJob[];
  homeTab: HomeTab;
  onChangeHomeTab: (tab: HomeTab) => void;
  previewState: PreviewListState;
  onChangePreview: (s: PreviewListState) => void;
  showInspector: boolean;
  onToggleInspector: () => void;
  onRetryFeed: () => void;
  onResetFilters: () => void;
  savedIds: Set<string>;
  appliedIds: Set<string>;
  openShareJobId: string | null;
  onToggleShare: (id: string) => void;
  onShareAction: (action: "whatsapp" | "linkedin" | "copy", job: AegisJob) => void;
  onToggleSave: (job: AegisJob) => void;
  onApply: (job: AegisJob) => void;
  onNavigate: (route: AegisRoute, opts?: { certTab?: CertTab; toolsTab?: ToolsTab; dashTab?: DashboardTab }) => void;
  onJumpCountry: (slug: Exclude<CountrySlug, "all">) => void;
  onQuickCert: (cert: string) => void;
  onQuickQuery: (q: string) => void;
  getSuggestions: (q: string) => AutocompleteOption[];
  onSelectSuggestion: (opt: AutocompleteOption) => void;
}) {
  const [heroQuery, setHeroQuery] = useState("");

  const latestJobs = [...allJobs]
    .sort((a, b) => a.postedDaysAgo - b.postedDaysAgo)
    .slice(0, 6);
  const featuredJobs = allJobs.filter((j) => j.featured);
  const displayJobs = homeTab === "featured" ? featuredJobs : latestJobs;

  function countryCount(slug: Exclude<CountrySlug, "all">) {
    return allJobs.filter((j) => j.countrySlug === slug).length;
  }

  return (
    <>
      {/* Dark Architectural Hero Section */}
      <section className="bg-editorial-grid border-b border-[#3D3C37] bg-[#1E1E1C] py-12 text-[#F5F1E8] md:py-16">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
          <div className="flex flex-col gap-6">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#D8CBB3]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>GCC Health, Safety &amp; Environment Editorial Board</span>
            </span>

            <h1 className="text-[2.25rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-[3rem] lg:text-[3.5rem]">
              <span className="text-[#D6A536]">Engineering</span> Safer Horizons Across the Gulf
            </h1>

            <p className="max-w-[560px] text-base leading-relaxed text-[#A8A49A] sm:text-[1.0625rem]">
              Direct, verified tax-free HSE leadership roles, NEBOSH &amp; OSHA credential intelligence, and field safety calculators built for energy, giga-project, renewable, and maritime professionals.
            </p>

            {/* Live Hero Search + Autocomplete */}
            <form
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                onQuickQuery(heroQuery.trim());
              }}
              className="grid grid-cols-1 gap-2 rounded-[8px] border border-[#3D3C37] bg-[#292926] p-2 sm:grid-cols-[1fr_auto]"
            >
              <AutocompleteInput
                id="hero-hse-search"
                value={heroQuery}
                onChange={setHeroQuery}
                onSubmit={() => onQuickQuery(heroQuery.trim())}
                placeholder="Search title, NEBOSH, CSP, Riyadh, Abu Dhabi…"
                variant="dark"
                getSuggestions={getSuggestions}
                onSelectSuggestion={onSelectSuggestion}
              />
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] bg-[#2F6BFF] px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#2457D6] active:translate-y-px"
              >
                Search Jobs
              </button>
            </form>

            {/* Trending Quick Filters */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#A8A49A]">
              <span>Trending:</span>
              <button
                type="button"
                onClick={() => onQuickCert("NEBOSH")}
                className="rounded-full border border-[#3D3C37] bg-[#F5F1E8]/[0.04] px-3 py-1 font-medium text-[#F5F1E8] transition-colors hover:border-[#D8CBB3] hover:text-[#D8CBB3]"
              >
                NEBOSH Diploma
              </button>
              <button
                type="button"
                onClick={() => onJumpCountry("uae")}
                className="rounded-full border border-[#3D3C37] bg-[#F5F1E8]/[0.04] px-3 py-1 font-medium text-[#F5F1E8] transition-colors hover:border-[#D8CBB3] hover:text-[#D8CBB3]"
              >
                Abu Dhabi &amp; Dubai
              </button>
              <button
                type="button"
                onClick={() => onJumpCountry("saudi")}
                className="rounded-full border border-[#3D3C37] bg-[#F5F1E8]/[0.04] px-3 py-1 font-medium text-[#F5F1E8] transition-colors hover:border-[#D8CBB3] hover:text-[#D8CBB3]"
              >
                Saudi Giga-Projects
              </button>
              <button
                type="button"
                onClick={() => onQuickQuery("Offshore")}
                className="rounded-full border border-[#3D3C37] bg-[#F5F1E8]/[0.04] px-3 py-1 font-medium text-[#F5F1E8] transition-colors hover:border-[#D8CBB3] hover:text-[#D8CBB3]"
              >
                Offshore LNG
              </button>
              <button
                type="button"
                onClick={() => onQuickCert("CSP")}
                className="rounded-full border border-[#3D3C37] bg-[#F5F1E8]/[0.04] px-3 py-1 font-medium text-[#F5F1E8] transition-colors hover:border-[#D8CBB3] hover:text-[#D8CBB3]"
              >
                CSP Certified
              </button>
            </div>

            {/* Tabular KPI Strip */}
            <div className="flex flex-wrap gap-6 border-t border-[#3D3C37] pt-5">
              <div>
                <div className="tabular-nums-strict text-2xl font-bold text-[#D8CBB3]">
                  {allJobs.length}
                </div>
                <div className="text-xs text-[#A8A49A]">Verified Open GCC Roles</div>
              </div>
              <div>
                <div className="tabular-nums-strict text-2xl font-bold text-[#D8CBB3]">
                  6 Nations
                </div>
                <div className="text-xs text-[#A8A49A]">UAE · KSA · QA · OM · KW · BH</div>
              </div>
              <div>
                <div className="tabular-nums-strict text-2xl font-bold text-[#D8CBB3]">
                  100%
                </div>
                <div className="text-xs text-[#A8A49A]">Transparent Tax-Free Bands</div>
              </div>
            </div>
          </div>

          {/* Editorial Hero Visual */}
          <figure className="overflow-hidden rounded-[8px] border border-[#3D3C37] bg-[#292926] shadow-2xl">
            <div className="relative aspect-[16/11] overflow-hidden bg-[#23221F]">
              <span className="absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-[8px] border border-[#D8CBB3]/35 bg-[#1E1E1C]/85 px-3 py-1.5 text-xs font-semibold text-[#D8CBB3] backdrop-blur-md">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Arabian Gulf Field Dispatch</span>
              </span>
              <EditorialPhoto
                imageKey="hero"
                priority
                className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1E1C]/75 via-[#1E1E1C]/15 to-transparent" />
            </div>
            <figcaption className="flex items-center justify-between gap-4 border-t border-[#3D3C37] bg-[#292926] px-5 py-4">
              <div>
                <div className="text-sm font-semibold text-[#F5F1E8]">
                  Offshore &amp; Downstream Safety Audits
                </div>
                <div className="text-xs text-[#A8A49A]">
                  ADNOC · Aramco · QatarEnergy aligned hiring standards
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("jobs")}
                className="inline-flex min-h-[34px] shrink-0 items-center rounded-[8px] bg-[#D8CBB3] px-3.5 text-xs font-semibold text-[#1E1E1C] transition-colors hover:bg-[#E5DBC7]"
              >
                Browse Board
              </button>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Warm Sand Featured Highlight Band */}
      <div className="border-b border-[#C4B395] bg-[#D8CBB3] py-4 text-[#1E1E1C]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#1E1E1C]" aria-hidden="true" />
              OSHAD-SF &amp; Aramco GI Aligned
            </span>
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#1E1E1C]" aria-hidden="true" />
              Direct Employer Verification
            </span>
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#1E1E1C]" aria-hidden="true" />
              NEBOSH · OSHA · IOSH · CSP
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-sm font-semibold">
            <button
              type="button"
              onClick={() => onNavigate("jobs")}
              className="text-[#1A43B8] hover:underline"
            >
              Explore all {allJobs.length} roles →
            </button>
            <button
              type="button"
              onClick={() => onNavigate("certifications", { certTab: "Compare" })}
              className="text-[#1A43B8] hover:underline"
            >
              Compare certifications →
            </button>
          </div>
        </div>
      </div>

      {/* Home Jobs & By-Country Tabs Section (Warm Parchment #F5F1E8) */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#5C584F]">
                Live GCC Opportunities
              </span>
              <h2 className="text-3xl font-extrabold leading-[1.14] tracking-[-0.025em] text-[#082B59] sm:text-4xl">
                Curated Roles for{" "}
                <span className="text-[#B8861E]">Certified</span> Safety Leaders
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate("jobs")}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-[8px] border border-[#CEC5B6] bg-white px-4 text-sm font-semibold text-[#1E1E1C] transition-colors hover:bg-[#EFEAE0]"
            >
              <span>Full Jobs Directory</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <AriaTablist<HomeTab>
            ariaLabel="Home job board views"
            idPrefix="home"
            activeValue={homeTab}
            onChange={onChangeHomeTab}
            options={[
              { value: "latest", label: "Latest Jobs", count: latestJobs.length },
              { value: "featured", label: "Featured", count: featuredJobs.length },
              { value: "country", label: "By Country", count: AEGIS_COUNTRIES.length },
            ]}
          />

          {homeTab !== "country" && (
            <PreviewStateToolbar
              previewState={previewState}
              onChangePreview={onChangePreview}
              showInspector={showInspector}
              onToggleInspector={onToggleInspector}
            />
          )}

          <div
            role="tabpanel"
            id={`home-panel-${homeTab}`}
            aria-labelledby={`home-tab-${homeTab}`}
          >
            {homeTab === "country" ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {AEGIS_COUNTRIES.map((c) => (
                  <button
                    key={c.slug}
                    type="button"
                    onClick={() => onJumpCountry(c.slug)}
                    className="flex flex-col gap-4 rounded-[8px] border border-[#E2DBD0] bg-white p-6 text-left shadow-aegis-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1E1E1C] hover:shadow-aegis-card-hover"
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className="inline-flex h-7 w-10 items-center justify-center rounded-[6px] bg-[#1E1E1C] text-xs font-bold tracking-[0.06em] text-[#D8CBB3]">
                        {c.code}
                      </span>
                      <StatusBadge
                        tone="success"
                        label={`${countryCount(c.slug)} open roles`}
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-extrabold tracking-[-0.015em] text-[#082B59]">{c.name}</h3>
                      <p className="mt-0.5 text-xs text-[#5C584F]">{c.hubs}</p>
                    </div>
                    <p className="text-xs text-[#5C584F]">
                      <strong className="text-[#1E1E1C]">Focus:</strong> {c.openHighlight}
                    </p>
                    <div className="grid w-full grid-cols-2 gap-3 border-t border-[#EFEAE0] pt-4">
                      <div>
                        <div className="text-[11px] text-[#5C584F]">Avg Tax-Free Package</div>
                        <div className="tabular-nums-strict text-sm font-bold text-[#1E1E1C]">
                          {c.avgPackage}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-[#5C584F]">Key Standard</div>
                        <div className="text-xs font-bold text-[#1E1E1C]">{c.regulator}</div>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A43B8]">
                      View {c.short} HSE roles <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>
                ))}
              </div>
            ) : previewState === "loading" ? (
              <JobCardSkeletonGrid count={4} />
            ) : previewState === "error" ? (
              <ErrorJobsState
                onRetry={onRetryFeed}
                onRestoreCached={() => onChangePreview("populated")}
              />
            ) : previewState === "empty" ? (
              <EmptyJobsState
                onResetFilters={onResetFilters}
                onRestorePopulated={() => onChangePreview("populated")}
              />
            ) : (
              <>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {displayJobs.map((job) => (
                    <JobCard
                      key={job.id}
                      job={job}
                      isSaved={savedIds.has(job.id)}
                      hasApplied={appliedIds.has(job.id)}
                      isShareOpen={openShareJobId === job.id}
                      onToggleShare={onToggleShare}
                      onShareAction={onShareAction}
                      onToggleSave={onToggleSave}
                      onApply={onApply}
                    />
                  ))}
                </div>

                <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={() => onNavigate("jobs")}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-[8px] bg-[#2F6BFF] px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#2457D6]"
                  >
                    <span>View All {allJobs.length} GCC HSE Opportunities</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Four Field-Specific Gulf Sectors (Dark Architectural Section) */}
      <section className="border-y border-[#3D3C37] bg-[#1E1E1C] py-12 text-[#F5F1E8] md:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="mb-8 max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#D8CBB3]">
              GCC Field Operations
            </span>
            <h2 className="text-3xl font-extrabold leading-[1.14] tracking-[-0.025em] text-white sm:text-4xl">
              Specialized Safety Across{" "}
              <span className="text-[#D6A536]">Four</span> Industrial Pillars
            </h2>
            <p className="text-sm leading-relaxed text-[#A8A49A] sm:text-base">
              Select a Gulf operating environment to filter verified roles, process safety standards, and site qualification mandates.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {AEGIS_SECTORS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => onQuickQuery(s.filterKeyword)}
                className="group flex flex-col overflow-hidden rounded-[8px] border border-[#3D3C37] bg-[#292926] text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#D8CBB3]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#23221F]">
                  <EditorialPhoto
                    imageKey={s.imageKey}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-4">
                  <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#D8CBB3]">
                    {s.kicker}
                  </span>
                  <h3 className="text-base font-extrabold leading-snug tracking-[-0.01em] text-white">
                    {s.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#A8A49A]">{s.desc}</p>
                  <div className="mt-auto flex items-center justify-between border-t border-[#3D3C37] pt-3 text-xs font-semibold text-[#7AA0FF]">
                    <span className="tabular-nums-strict">{s.rolesCount} active roles</span>
                    <span>Filter sector →</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Structured Architecture Previews: Certifications, Tools, Dashboard */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="mb-8 max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#5C584F]">
              Integrated Platform Architecture
            </span>
            <h2 className="text-3xl font-extrabold leading-[1.14] tracking-[-0.025em] text-[#082B59] sm:text-4xl">
              Beyond Listings: Credentials &amp;{" "}
              <span className="text-[#B8861E]">Engineering</span> Tools
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="flex flex-col gap-4 rounded-[8px] border border-[#E2DBD0] bg-white p-6 shadow-aegis-card">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#A89472]/45 bg-[#D8CBB3]/40 px-2.5 py-1 text-xs font-semibold text-[#1E1E1C]">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                OSHA · IOSH · NEBOSH · Compare
              </span>
              <h3 className="text-xl font-extrabold tracking-[-0.015em] text-[#082B59]">
                Certification Directory
              </h3>
              <p className="text-sm leading-relaxed text-[#5C584F]">
                Compare NEBOSH IGC/Diploma, OSHA 30, IOSH Managing Safely, and CertIOSH recognition across ADNOC, Aramco, QatarEnergy, and PDO.
              </p>
              <div className="mt-auto pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate("certifications", { certTab: "Compare" })}
                  className="inline-flex min-h-[36px] items-center rounded-[8px] border border-[#CEC5B6] bg-white px-3.5 text-xs font-semibold text-[#1E1E1C] hover:bg-[#EFEAE0]"
                >
                  Open Certifications Matrix →
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-4 rounded-[8px] border border-[#E2DBD0] bg-white p-6 shadow-aegis-card">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#E2DBD0] bg-[#EFEAE0] px-2.5 py-1 text-xs font-semibold text-[#1E1E1C]">
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                All · Career · Safety · Calculators
              </span>
              <h3 className="text-xl font-extrabold tracking-[-0.015em] text-[#082B59]">
                Safety Engineering Toolkit
              </h3>
              <p className="text-sm leading-relaxed text-[#5C584F]">
                Live OSHA TRIR &amp; IOGP LTIFR safety rate calculator, Gulf heat-stress thresholds, UAE gratuity engine, and ATS HSE CV templates.
              </p>
              <div className="mt-auto pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate("tools", { toolsTab: "Calculators" })}
                  className="inline-flex min-h-[36px] items-center rounded-[8px] border border-[#CEC5B6] bg-white px-3.5 text-xs font-semibold text-[#1E1E1C] hover:bg-[#EFEAE0]"
                >
                  Launch Safety Calculators →
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-4 rounded-[8px] border border-[#E2DBD0] bg-white p-6 shadow-aegis-card">
              <StatusBadge tone="success" label="Saved · Applications · CVs · Profile" />
              <h3 className="text-xl font-extrabold tracking-[-0.015em] text-[#082B59]">
                Practitioner Dashboard
              </h3>
              <p className="text-sm leading-relaxed text-[#5C584F]">
                Manage <strong className="tabular-nums-strict text-[#1E1E1C]">{savedIds.size} saved role(s)</strong>, monitor <strong className="tabular-nums-strict text-[#1E1E1C]">{appliedIds.size} submitted application(s)</strong>, and keep OSHAD/Aramco CVs audit-ready.
              </p>
              <div className="mt-auto pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate("dashboard", { dashTab: "saved" })}
                  className="inline-flex min-h-[36px] items-center rounded-[8px] border border-[#CEC5B6] bg-white px-3.5 text-xs font-semibold text-[#1E1E1C] hover:bg-[#EFEAE0]"
                >
                  Open Dashboard →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ==========================================================================
   JOBS DIRECTORY VIEW
   ========================================================================== */
export interface JobsFilterState {
  country: CountrySlug;
  cert: string;
  exp: string;
  salary: string;
  q: string;
  sort: SortOption;
  page: number;
}

export function JobsView({
  allJobs,
  filters,
  onUpdateFilters,
  onResetFilters,
  previewState,
  onChangePreview,
  showInspector,
  onToggleInspector,
  onRetryFeed,
  savedIds,
  appliedIds,
  openShareJobId,
  onToggleShare,
  onShareAction,
  onToggleSave,
  onApply,
  onOpenPostJob,
  onOpenSaved,
  getSuggestions,
  onSelectSuggestion,
}: {
  allJobs: AegisJob[];
  filters: JobsFilterState;
  onUpdateFilters: (patch: Partial<JobsFilterState>) => void;
  onResetFilters: () => void;
  previewState: PreviewListState;
  onChangePreview: (s: PreviewListState) => void;
  showInspector: boolean;
  onToggleInspector: () => void;
  onRetryFeed: () => void;
  savedIds: Set<string>;
  appliedIds: Set<string>;
  openShareJobId: string | null;
  onToggleShare: (id: string) => void;
  onShareAction: (action: "whatsapp" | "linkedin" | "copy", job: AegisJob) => void;
  onToggleSave: (job: AegisJob) => void;
  onApply: (job: AegisJob) => void;
  onOpenPostJob: () => void;
  onOpenSaved: () => void;
  getSuggestions: (q: string) => AutocompleteOption[];
  onSelectSuggestion: (opt: AutocompleteOption) => void;
}) {
  const minSal = parseInt(filters.salary || "0", 10);
  const qLower = filters.q.trim().toLowerCase();

  const filtered = allJobs
    .filter((job) => {
      if (filters.country !== "all" && job.countrySlug !== filters.country) return false;
      if (
        filters.cert !== "all" &&
        job.certGroup !== filters.cert &&
        !job.cert.toLowerCase().includes(filters.cert.toLowerCase())
      ) {
        return false;
      }
      if (filters.exp !== "all" && job.experience !== filters.exp) return false;
      if (minSal > 0 && job.salaryUsdMonthly < minSal) return false;
      if (qLower) {
        const hay =
          `${job.title} ${job.company} ${job.city} ${job.countryLabel} ${job.cert} ${job.sector} ${job.summary}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (filters.sort === "salary") return b.salaryUsdMonthly - a.salaryUsdMonthly;
      if (filters.sort === "closing") return a.closingDays - b.closingDays;
      return a.postedDaysAgo - b.postedDaysAgo;
    });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(filters.page, totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;
  const pageJobs = filtered.slice(startIdx, startIdx + PAGE_SIZE);
  const showingStart = total === 0 ? 0 : startIdx + 1;
  const showingEnd = Math.min(startIdx + PAGE_SIZE, total);

  const countryTabs: Array<{ value: CountrySlug; label: string; count: number }> = [
    { value: "all", label: "All", count: allJobs.length },
    ...AEGIS_COUNTRIES.map((c) => ({
      value: c.slug as CountrySlug,
      label: c.short,
      count: allJobs.filter((j) => j.countrySlug === c.slug).length,
    })),
  ];

  // Active Removable Filter Chips
  const activeChips: Array<{ key: keyof JobsFilterState; label: string }> = [];
  if (filters.country !== "all") {
    const cObj = AEGIS_COUNTRIES.find((c) => c.slug === filters.country);
    activeChips.push({
      key: "country",
      label: `Country: ${cObj ? cObj.name : filters.country}`,
    });
  }
  if (filters.cert !== "all") {
    activeChips.push({ key: "cert", label: `Certification: ${filters.cert}` });
  }
  if (filters.exp !== "all") {
    const expMap: Record<string, string> = {
      Mid: "Mid-Level (3–5 yrs)",
      Senior: "Senior (6–10 yrs)",
      Lead: "Lead / Principal (10+ yrs)",
    };
    activeChips.push({
      key: "exp",
      label: `Experience: ${expMap[filters.exp] ?? filters.exp}`,
    });
  }
  if (filters.salary !== "0") {
    activeChips.push({
      key: "salary",
      label: `Min Salary: USD ${Number(filters.salary).toLocaleString()}+ / mo`,
    });
  }
  if (filters.q.trim()) {
    activeChips.push({ key: "q", label: `Search: “${filters.q.trim()}”` });
  }

  return (
    <>
      {/* Dark Banner */}
      <section className="border-b border-[#3D3C37] bg-[#1E1E1C] py-10 text-[#F5F1E8]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-end justify-between gap-6 px-4 sm:px-6">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#D8CBB3]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Verified GCC Job Board</span>
            </span>
            <h1 className="text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl">
              Open HSE Opportunities Across the{" "}
              <span className="text-[#D6A536]">Gulf</span>
            </h1>
            <p className="text-sm text-[#A8A49A] sm:text-base">
              Filter by GCC jurisdiction, NEBOSH/OSHA/IOSH/CSP credentials, experience tier, and monthly tax-free compensation bands.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onOpenSaved}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-[8px] border border-[#3D3C37] bg-[#292926] px-4 text-sm font-semibold text-[#F5F1E8] transition-colors hover:border-[#5C5A52]"
            >
              <Bookmark className="h-4 w-4 text-[#D8CBB3]" aria-hidden="true" />
              <span>
                Saved (<span className="tabular-nums-strict">{savedIds.size}</span>)
              </span>
            </button>
            <button
              type="button"
              onClick={onOpenPostJob}
              className="inline-flex min-h-[40px] items-center rounded-[8px] bg-[#2F6BFF] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#2457D6]"
            >
              Post a Job
            </button>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-10">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          {/* WAI-ARIA GCC Country Tablist */}
          <AriaTablist<CountrySlug>
            ariaLabel="Filter jobs by GCC country"
            idPrefix="jobs"
            activeValue={filters.country}
            onChange={(country) => onUpdateFilters({ country, page: 1 })}
            options={countryTabs}
          />

          {/* Multi-Facet Filter Bar + Live Autocomplete Search */}
          <div
            role="search"
            aria-label="Filter GCC HSE jobs"
            className="mb-6 flex flex-col gap-4 rounded-[8px] border border-[#E2DBD0] bg-white p-6 shadow-aegis-card"
          >
            <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-2 lg:grid-cols-[1.8fr_repeat(4,1fr)]">
              <div className="flex flex-col gap-1.5 sm:col-span-2 lg:col-span-1">
                <label htmlFor="jobs-search-input" className="text-xs font-semibold text-[#1E1E1C]">
                  Keyword, City, Employer or Certification
                </label>
                <AutocompleteInput
                  id="jobs-search-input"
                  value={filters.q}
                  onChange={(q) => onUpdateFilters({ q, page: 1 })}
                  placeholder="e.g. NEBOSH Diploma, Ruwais, Offshore, Aramco…"
                  variant="light"
                  getSuggestions={getSuggestions}
                  onSelectSuggestion={onSelectSuggestion}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="jobs-filter-country" className="text-xs font-semibold text-[#1E1E1C]">
                  Country
                </label>
                <select
                  id="jobs-filter-country"
                  value={filters.country}
                  onChange={(e) =>
                    onUpdateFilters({ country: e.target.value as CountrySlug, page: 1 })
                  }
                  className="min-h-[40px] w-full rounded-[8px] border border-[#CEC5B6] bg-white px-3 text-sm text-[#1E1E1C]"
                >
                  <option value="all">All GCC (6)</option>
                  {AEGIS_COUNTRIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="jobs-filter-cert" className="text-xs font-semibold text-[#1E1E1C]">
                  Certification
                </label>
                <select
                  id="jobs-filter-cert"
                  value={filters.cert}
                  onChange={(e) => onUpdateFilters({ cert: e.target.value, page: 1 })}
                  className="min-h-[40px] w-full rounded-[8px] border border-[#CEC5B6] bg-white px-3 text-sm text-[#1E1E1C]"
                >
                  <option value="all">All Credentials</option>
                  <option value="NEBOSH">NEBOSH (IGC / Diploma)</option>
                  <option value="OSHA">OSHA 30 / 510</option>
                  <option value="IOSH">IOSH Managing Safely</option>
                  <option value="CSP">CSP (BCSP)</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="jobs-filter-exp" className="text-xs font-semibold text-[#1E1E1C]">
                  Experience
                </label>
                <select
                  id="jobs-filter-exp"
                  value={filters.exp}
                  onChange={(e) => onUpdateFilters({ exp: e.target.value, page: 1 })}
                  className="min-h-[40px] w-full rounded-[8px] border border-[#CEC5B6] bg-white px-3 text-sm text-[#1E1E1C]"
                >
                  <option value="all">Any Experience</option>
                  <option value="Mid">Mid-Level (3–5 yrs)</option>
                  <option value="Senior">Senior (6–10 yrs)</option>
                  <option value="Lead">Lead / Principal (10+ yrs)</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="jobs-filter-salary" className="text-xs font-semibold text-[#1E1E1C]">
                  Salary Band
                </label>
                <select
                  id="jobs-filter-salary"
                  value={filters.salary}
                  onChange={(e) => onUpdateFilters({ salary: e.target.value, page: 1 })}
                  className="min-h-[40px] w-full rounded-[8px] border border-[#CEC5B6] bg-white px-3 text-sm text-[#1E1E1C]"
                >
                  <option value="0">Any Tax-Free Band</option>
                  <option value="5500">USD 5,500+ / mo equiv.</option>
                  <option value="7000">USD 7,000+ / mo equiv.</option>
                  <option value="9000">USD 9,000+ / mo equiv.</option>
                </select>
              </div>
            </div>

            {activeChips.length > 0 && (
              <div
                aria-label="Active filters"
                className="flex flex-wrap items-center gap-2 border-t border-[#EFEAE0] pt-3"
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#5C584F]">
                  Active Filters:
                </span>
                {activeChips.map((chip) => (
                  <span
                    key={chip.key}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#CEC5B6] bg-[#EFEAE0] px-3 py-1 text-xs font-medium text-[#1E1E1C]"
                  >
                    <span>{chip.label}</span>
                    <button
                      type="button"
                      aria-label={`Remove ${chip.label}`}
                      onClick={() => {
                        if (chip.key === "country") onUpdateFilters({ country: "all", page: 1 });
                        else if (chip.key === "cert") onUpdateFilters({ cert: "all", page: 1 });
                        else if (chip.key === "exp") onUpdateFilters({ exp: "all", page: 1 });
                        else if (chip.key === "salary") onUpdateFilters({ salary: "0", page: 1 });
                        else if (chip.key === "q") onUpdateFilters({ q: "", page: 1 });
                      }}
                      className="rounded-full p-0.5 text-[#5C584F] transition-colors hover:text-[#B91C1C]"
                    >
                      <X className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </span>
                ))}
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="px-2 py-1 text-xs font-semibold text-[#1A43B8] hover:underline"
                >
                  Clear all
                </button>
              </div>
            )}
          </div>

          {/* Subtle Reviewer Preview Switcher */}
          <PreviewStateToolbar
            previewState={previewState}
            onChangePreview={onChangePreview}
            showInspector={showInspector}
            onToggleInspector={onToggleInspector}
          />

          {/* Results Summary + Sort Control */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="tabular-nums-strict text-sm text-[#5C584F]">
              {previewState === "populated" ? (
                <>
                  Showing <strong className="text-[#1E1E1C]">{showingStart}–{showingEnd}</strong> of{" "}
                  <strong className="text-[#1E1E1C]">{total}</strong> verified GCC HSE role
                  {total === 1 ? "" : "s"}
                </>
              ) : (
                <>
                  Previewing <strong className="capitalize text-[#1E1E1C]">{previewState}</strong> list state
                </>
              )}
            </div>

            <div className="inline-flex items-center gap-2 text-sm text-[#5C584F]">
              <label htmlFor="jobs-sort-select">Sort by:</label>
              <select
                id="jobs-sort-select"
                value={filters.sort}
                onChange={(e) =>
                  onUpdateFilters({ sort: e.target.value as SortOption, page: 1 })
                }
                className="min-h-[36px] rounded-[8px] border border-[#CEC5B6] bg-white px-3 text-sm font-medium text-[#1E1E1C]"
              >
                <option value="newest">Newest</option>
                <option value="salary">Highest Salary</option>
                <option value="closing">Closing Soon</option>
              </select>
            </div>
          </div>

          {/* Job List Panel */}
          <div
            role="tabpanel"
            id={`jobs-panel-${filters.country}`}
            aria-labelledby={`jobs-tab-${filters.country}`}
          >
            {previewState === "loading" ? (
              <JobCardSkeletonGrid count={4} />
            ) : previewState === "error" ? (
              <ErrorJobsState
                onRetry={onRetryFeed}
                onRestoreCached={() => onChangePreview("populated")}
              />
            ) : previewState === "empty" || pageJobs.length === 0 ? (
              <EmptyJobsState
                onResetFilters={onResetFilters}
                onRestorePopulated={() => onChangePreview("populated")}
              />
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {pageJobs.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    isSaved={savedIds.has(job.id)}
                    hasApplied={appliedIds.has(job.id)}
                    isShareOpen={openShareJobId === job.id}
                    onToggleShare={onToggleShare}
                    onShareAction={onShareAction}
                    onToggleSave={onToggleSave}
                    onApply={onApply}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Accessible Pagination */}
          {previewState === "populated" && total > PAGE_SIZE && (
            <nav
              aria-label="Job listings pagination"
              className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2DBD0] pt-6"
            >
              <span className="tabular-nums-strict text-sm text-[#5C584F]">
                Page <strong className="text-[#1E1E1C]">{safePage}</strong> of{" "}
                <strong className="text-[#1E1E1C]">{totalPages}</strong>
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => {
                    onUpdateFilters({ page: safePage - 1 });
                    window.scrollTo({ top: 200, behavior: "smooth" });
                  }}
                  className="inline-flex h-9 items-center rounded-[8px] border border-[#CEC5B6] bg-white px-3 text-sm font-semibold text-[#1E1E1C] transition-colors hover:bg-[#EFEAE0] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }).map((_, idx) => {
                  const p = idx + 1;
                  const current = p === safePage;
                  return (
                    <button
                      key={p}
                      type="button"
                      aria-current={current ? "page" : undefined}
                      onClick={() => {
                        onUpdateFilters({ page: p });
                        window.scrollTo({ top: 200, behavior: "smooth" });
                      }}
                      className={`tabular-nums-strict inline-flex h-9 min-w-[38px] items-center justify-center rounded-[8px] border px-3 text-sm font-semibold transition-colors ${
                        current
                          ? "border-[#1E1E1C] bg-[#1E1E1C] text-[#D8CBB3]"
                          : "border-[#CEC5B6] bg-white text-[#1E1E1C] hover:bg-[#EFEAE0]"
                      }`}
                    >
                      {p}
                    </button>
                  );
                })}
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => {
                    onUpdateFilters({ page: safePage + 1 });
                    window.scrollTo({ top: 200, behavior: "smooth" });
                  }}
                  className="inline-flex h-9 items-center rounded-[8px] border border-[#CEC5B6] bg-white px-3 text-sm font-semibold text-[#1E1E1C] transition-colors hover:bg-[#EFEAE0] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </nav>
          )}
        </div>
      </section>
    </>
  );
}

/* ==========================================================================
   CERTIFICATIONS VIEW (OSHA | IOSH | NEBOSH | Compare)
   ========================================================================== */
export function CertificationsView({
  certTab,
  onChangeTab,
  onFilterJobsByCert,
}: {
  certTab: CertTab;
  onChangeTab: (t: CertTab) => void;
  onFilterJobsByCert: (cert: string) => void;
}) {
  const certs =
    certTab === "Compare"
      ? AEGIS_CERTIFICATIONS
      : AEGIS_CERTIFICATIONS.filter((c) => c.group === certTab);

  return (
    <>
      <section className="border-b border-[#3D3C37] bg-[#1E1E1C] py-10 text-[#F5F1E8]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#D8CBB3]">
            <Award className="h-4 w-4" aria-hidden="true" />
            <span>GCC Credential Intelligence</span>
          </span>
          <h1 className="mt-2 text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl">
            Accredited HSE{" "}
            <span className="text-[#D6A536]">Certifications</span> for the Gulf
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#A8A49A] sm:text-base">
            Evaluate NEBOSH, OSHA, and IOSH pathways against UAE OSHAD-SF, Saudi Aramco GI, QatarEnergy, and Oman PDO recognition benchmarks.
          </p>
        </div>
      </section>

      <section className="py-8 md:py-10">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <AriaTablist<CertTab>
            ariaLabel="Certification categories"
            idPrefix="cert"
            activeValue={certTab}
            onChange={onChangeTab}
            options={[
              { value: "OSHA", label: "OSHA" },
              { value: "IOSH", label: "IOSH" },
              { value: "NEBOSH", label: "NEBOSH" },
              { value: "Compare", label: "Compare" },
            ]}
          />

          <div
            role="tabpanel"
            id={`cert-panel-${certTab}`}
            aria-labelledby={`cert-tab-${certTab}`}
          >
            {certTab === "Compare" ? (
              <div className="overflow-x-auto rounded-[8px] border border-[#E2DBD0] bg-white shadow-aegis-card">
                <table className="w-full min-w-[660px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-[#1E1E1C] text-[#D8CBB3]">
                      <th className="px-4 py-3.5 font-semibold">Credential</th>
                      <th className="px-4 py-3.5 font-semibold">Tier</th>
                      <th className="px-4 py-3.5 font-semibold">Duration</th>
                      <th className="px-4 py-3.5 font-semibold">Fee Band</th>
                      <th className="px-4 py-3.5 font-semibold">GCC Recognition</th>
                      <th className="px-4 py-3.5 font-semibold">Live Roles</th>
                    </tr>
                  </thead>
                  <tbody>
                    {AEGIS_CERTIFICATIONS.map((c) => (
                      <tr key={c.id} className="border-b border-[#EFEAE0] hover:bg-[#FAF8F3]">
                        <td className="px-4 py-3.5">
                          <div className="font-bold text-[#1E1E1C]">{c.code}</div>
                          <div className="text-xs text-[#5C584F]">{c.title}</div>
                        </td>
                        <td className="px-4 py-3.5 text-[#5C584F]">{c.level}</td>
                        <td className="px-4 py-3.5 text-[#5C584F]">{c.duration}</td>
                        <td className="tabular-nums-strict px-4 py-3.5 font-medium text-[#1E1E1C]">
                          {c.costRange}
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex flex-wrap gap-1">
                            {c.recognition.map((r) => (
                              <span
                                key={r}
                                className="rounded-full border border-[#E2DBD0] bg-[#EFEAE0] px-2 py-0.5 text-[11px] font-semibold text-[#1E1E1C]"
                              >
                                {r}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <button
                            type="button"
                            onClick={() => onFilterJobsByCert(c.group)}
                            className="inline-flex h-8 items-center rounded-[8px] border border-[#CEC5B6] bg-white px-3 text-xs font-semibold text-[#1E1E1C] hover:bg-[#EFEAE0]"
                          >
                            View Jobs
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {certs.map((c) => (
                  <article
                    key={c.id}
                    className="flex flex-col gap-4 rounded-[8px] border border-[#E2DBD0] bg-white p-6 shadow-aegis-card"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-flex rounded-full border border-[#A89472]/45 bg-[#D8CBB3]/40 px-2.5 py-0.5 text-xs font-semibold text-[#1E1E1C]">
                          {c.code}
                        </span>
                        <h3 className="mt-2 text-lg font-bold text-[#1E1E1C]">{c.title}</h3>
                        <p className="text-xs text-[#5C584F]">{c.level}</p>
                      </div>
                      <StatusBadge tone={c.badge.type} label={c.badge.label} />
                    </div>
                    <p className="text-sm text-[#5C584F]">{c.gccDemand}</p>
                    <div className="flex flex-wrap gap-4 rounded-[8px] border border-[#ECE6DB] bg-[#FAF8F3] px-4 py-3 text-xs">
                      <span>
                        <strong className="text-[#1E1E1C]">Duration:</strong> {c.duration}
                      </span>
                      <span className="tabular-nums-strict">
                        <strong className="text-[#1E1E1C]">Fee:</strong> {c.costRange}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {c.recognition.map((r) => (
                        <span
                          key={r}
                          className="rounded-full border border-[#E2DBD0] bg-[#EFEAE0] px-2.5 py-0.5 text-xs font-medium text-[#1E1E1C]"
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto pt-2">
                      <button
                        type="button"
                        onClick={() => onFilterJobsByCert(c.group)}
                        className="inline-flex h-9 items-center rounded-[8px] bg-[#2F6BFF] px-4 text-xs font-semibold text-white hover:bg-[#2457D6]"
                      >
                        Browse {c.group} Roles in GCC →
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

/* ==========================================================================
   TOOLS VIEW (All | Career | Safety | Calculators) + Live TRIR/LTIFR Engine
   ========================================================================== */
export function ToolsView({
  toolsTab,
  onChangeTab,
}: {
  toolsTab: ToolsTab;
  onChangeTab: (t: ToolsTab) => void;
}) {
  const [recordables, setRecordables] = useState(2);
  const [ltis, setLtis] = useState(1);
  const [hours, setHours] = useState(480000);

  const calc = calculateSafetyRates({
    totalHoursWorked: hours,
    recordableIncidents: recordables,
    lostTimeInjuries: ltis,
    ltifrBase: 1000000,
  });

  const perfTone =
    calc.trirOsha200k <= 0.8
      ? ({ tone: "success", label: "Top-Quartile GCC Benchmark" } as const)
      : calc.trirOsha200k <= 2.0
      ? ({ tone: "warning", label: "Action Review Recommended" } as const)
      : ({ tone: "error", label: "Exceeds Gulf EPC Threshold" } as const);

  const tools =
    toolsTab === "All"
      ? AEGIS_TOOLS
      : AEGIS_TOOLS.filter((t) => t.category === toolsTab);

  return (
    <>
      <section className="border-b border-[#3D3C37] bg-[#1E1E1C] py-10 text-[#F5F1E8]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#D8CBB3]">
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            <span>Safety Engineering Toolkit</span>
          </span>
          <h1 className="mt-2 text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl">
            Precision Field{" "}
            <span className="text-[#D6A536]">Calculators</span> &amp; Career Benchmarks
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#A8A49A] sm:text-base">
            Operational incident-rate calculators, Gulf heat-stress thresholds, and verified remuneration tools engineered for practicing HSE leads.
          </p>
        </div>
      </section>

      <section className="py-8 md:py-10">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <AriaTablist<ToolsTab>
            ariaLabel="Safety tool categories"
            idPrefix="tools"
            activeValue={toolsTab}
            onChange={onChangeTab}
            options={[
              { value: "All", label: "All" },
              { value: "Career", label: "Career" },
              { value: "Safety", label: "Safety" },
              { value: "Calculators", label: "Calculators" },
            ]}
          />

          {(toolsTab === "All" || toolsTab === "Calculators") && (
            <div className="mb-8 grid grid-cols-1 gap-6 rounded-[8px] border border-[#E2DBD0] bg-white p-6 shadow-aegis-card md:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#5C584F]">
                    Live Interactive Engine · OSHA / IOGP
                  </span>
                  <h2 className="mt-1 text-xl font-bold text-[#1E1E1C]">
                    TRIR &amp; LTIFR Safety Performance Calculator
                  </h2>
                  <p className="mt-1 text-sm text-[#5C584F]">
                    Compute OSHA Total Recordable Incident Rate (200,000 hrs) and IOGP LTIFR (1,000,000 hrs) instantaneously.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="calc-rec" className="text-xs font-semibold text-[#1E1E1C]">
                      Total Recordable Cases
                    </label>
                    <input
                      id="calc-rec"
                      type="number"
                      min={0}
                      value={recordables}
                      onChange={(e) => setRecordables(Math.max(0, Number(e.target.value) || 0))}
                      className="tabular-nums-strict min-h-[40px] rounded-[8px] border border-[#CEC5B6] px-3 text-sm"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="calc-lti" className="text-xs font-semibold text-[#1E1E1C]">
                      Lost Time Injuries (LTI)
                    </label>
                    <input
                      id="calc-lti"
                      type="number"
                      min={0}
                      value={ltis}
                      onChange={(e) => setLtis(Math.max(0, Number(e.target.value) || 0))}
                      className="tabular-nums-strict min-h-[40px] rounded-[8px] border border-[#CEC5B6] px-3 text-sm"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="calc-hrs" className="text-xs font-semibold text-[#1E1E1C]">
                    Total Exposure Man-Hours
                  </label>
                  <input
                    id="calc-hrs"
                    type="number"
                    min={1000}
                    step={10000}
                    value={hours}
                    onChange={(e) => setHours(Math.max(1000, Number(e.target.value) || 1000))}
                    className="tabular-nums-strict min-h-[40px] rounded-[8px] border border-[#CEC5B6] px-3 text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-center gap-4 rounded-[8px] border border-[#3D3C37] bg-[#1E1E1C] p-6 text-[#F5F1E8]">
                <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#D8CBB3]">
                  Computed Incident Rates
                </span>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-[#A8A49A]">OSHA TRIR (200k)</div>
                    <div className="tabular-nums-strict text-4xl font-bold text-[#D8CBB3]">
                      {calc.trirOsha200k.toFixed(2)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#A8A49A]">IOGP LTIFR (1M)</div>
                    <div className="tabular-nums-strict text-4xl font-bold text-[#F5F1E8]">
                      {calc.ltifr.toFixed(2)}
                    </div>
                  </div>
                </div>
                <div>
                  <StatusBadge tone={perfTone.tone} label={perfTone.label} />
                </div>
                <div className="border-t border-[#3D3C37] pt-3 font-mono text-[11px] text-[#A8A49A]">
                  <div>TRIR: {calc.formulas.trir}</div>
                  <div>LTIFR: {calc.formulas.ltifr}</div>
                </div>
              </div>
            </div>
          )}

          <div
            role="tabpanel"
            id={`tools-panel-${toolsTab}`}
            aria-labelledby={`tools-tab-${toolsTab}`}
            className="grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {tools.map((t) => (
              <article
                key={t.id}
                className="flex flex-col gap-3 rounded-[8px] border border-[#E2DBD0] bg-white p-6 shadow-aegis-card"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[#E2DBD0] bg-[#EFEAE0] px-2.5 py-0.5 text-xs font-semibold text-[#1E1E1C]">
                    {t.category}
                  </span>
                  <span className="rounded-full border border-[#A89472]/45 bg-[#D8CBB3]/40 px-2.5 py-0.5 text-xs font-semibold text-[#1E1E1C]">
                    {t.badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#1E1E1C]">{t.title}</h3>
                <p className="text-sm leading-relaxed text-[#5C584F]">{t.desc}</p>
                {t.href && (
                  <div className="mt-auto pt-2">
                    <Link
                      href={t.href}
                      className="text-xs font-semibold text-[#1A43B8] hover:underline"
                    >
                      Open dedicated tool page →
                    </Link>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ==========================================================================
   DASHBOARD VIEW (Saved | Applications | CVs | Profile)
   ========================================================================== */
export function DashboardView({
  dashTab,
  onChangeTab,
  allJobs,
  savedIds,
  applications,
  openShareJobId,
  onToggleShare,
  onShareAction,
  onToggleSave,
  onClearAllSaved,
  onApply,
  onExploreJobs,
}: {
  dashTab: DashboardTab;
  onChangeTab: (t: DashboardTab) => void;
  allJobs: AegisJob[];
  savedIds: Set<string>;
  applications: SubmittedApplication[];
  openShareJobId: string | null;
  onToggleShare: (id: string) => void;
  onShareAction: (action: "whatsapp" | "linkedin" | "copy", job: AegisJob) => void;
  onToggleSave: (job: AegisJob) => void;
  onClearAllSaved: () => void;
  onApply: (job: AegisJob) => void;
  onExploreJobs: () => void;
}) {
  const savedJobs = allJobs.filter((j) => savedIds.has(j.id));
  const appliedIds = new Set(applications.map((a) => a.jobId));

  return (
    <>
      <section className="border-b border-[#3D3C37] bg-[#1E1E1C] py-10 text-[#F5F1E8]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#D8CBB3]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Practitioner Workspace</span>
          </span>
          <h1 className="mt-2 text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl">
            Your GCC HSE{" "}
            <span className="text-[#D6A536]">Career</span> Dashboard
          </h1>
          <p className="mt-2 text-sm text-[#A8A49A] sm:text-base">
            Track saved vacancies, direct employer applications, accredited CVs, and Gulf credential verification.
          </p>
        </div>
      </section>

      <section className="py-8 md:py-10">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <AriaTablist<DashboardTab>
            ariaLabel="Dashboard sections"
            idPrefix="dash"
            activeValue={dashTab}
            onChange={onChangeTab}
            options={[
              { value: "saved", label: "Saved", count: savedIds.size },
              { value: "applications", label: "Applications", count: applications.length },
              { value: "cvs", label: "CVs", count: 2 },
              { value: "profile", label: "Profile" },
            ]}
          />

          <div
            role="tabpanel"
            id={`dash-panel-${dashTab}`}
            aria-labelledby={`dash-tab-${dashTab}`}
          >
            {dashTab === "saved" &&
              (savedJobs.length === 0 ? (
                <div className="flex flex-col items-center gap-4 rounded-[8px] border border-[#E2DBD0] bg-white px-6 py-14 text-center shadow-aegis-card">
                  <div className="grid h-14 w-14 place-items-center rounded-[8px] border border-[#E2DBD0] bg-[#F5F1E8] text-[#1E1E1C]">
                    <Bookmark className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1E1E1C]">No saved HSE roles yet</h3>
                  <p className="max-w-md text-sm text-[#5C584F]">
                    Bookmark vacancies from Home or Jobs to compare tax-free packages and closing windows here.
                  </p>
                  <button
                    type="button"
                    onClick={onExploreJobs}
                    className="inline-flex min-h-[40px] items-center rounded-[8px] bg-[#2F6BFF] px-5 text-sm font-semibold text-white hover:bg-[#2457D6]"
                  >
                    Explore GCC Jobs
                  </button>
                </div>
              ) : (
                <>
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm text-[#5C584F]">
                      You have <strong className="tabular-nums-strict text-[#1E1E1C]">{savedJobs.length}</strong> saved role
                      {savedJobs.length === 1 ? "" : "s"}. Removing any saved item prompts confirmation first.
                    </p>
                    <button
                      type="button"
                      onClick={onClearAllSaved}
                      className="inline-flex h-8 items-center rounded-[8px] border border-[#F5C2C2] bg-white px-3 text-xs font-semibold text-[#B91C1C] transition-colors hover:bg-[#FDF0F0]"
                    >
                      Clear all saved jobs
                    </button>
                  </div>
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {savedJobs.map((job) => (
                      <JobCard
                        key={job.id}
                        job={job}
                        isSaved={true}
                        hasApplied={appliedIds.has(job.id)}
                        isShareOpen={openShareJobId === job.id}
                        onToggleShare={onToggleShare}
                        onShareAction={onShareAction}
                        onToggleSave={onToggleSave}
                        onApply={onApply}
                      />
                    ))}
                  </div>
                </>
              ))}

            {dashTab === "applications" && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {applications.map((a, i) => (
                  <article
                    key={`${a.jobId}-${i}`}
                    className="flex flex-col gap-3 rounded-[8px] border border-[#E2DBD0] bg-white p-6 shadow-aegis-card"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-base font-bold text-[#1E1E1C]">{a.title}</h3>
                        <p className="text-sm text-[#5C584F]">
                          {a.company} · {a.location}
                        </p>
                      </div>
                      <StatusBadge tone="success" label={a.status} />
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 rounded-[8px] border border-[#ECE6DB] bg-[#FAF8F3] px-4 py-2.5 text-xs text-[#5C584F]">
                      <span>
                        <strong className="text-[#1E1E1C]">Credential:</strong> {a.cert}
                      </span>
                      <span>{a.submittedAt}</span>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {dashTab === "cvs" && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <article className="flex flex-col gap-3 rounded-[8px] border border-[#E2DBD0] bg-white p-6 shadow-aegis-card">
                  <div className="flex items-center justify-between">
                    <StatusBadge tone="success" label="Primary CV · Verified" />
                    <span className="text-xs text-[#5C584F]">Updated Dec 2026</span>
                  </div>
                  <h3 className="text-base font-bold text-[#1E1E1C]">
                    Tariq_AlMansoori_HSE_Lead_GCC_2026.pdf
                  </h3>
                  <p className="text-sm text-[#5C584F]">
                    Includes NEBOSH IDip registration ID, OSHAD Grade-A practitioner certificate, and 8.4M LTI-free man-hours portfolio.
                  </p>
                </article>
                <article className="flex flex-col gap-3 rounded-[8px] border border-[#E2DBD0] bg-white p-6 shadow-aegis-card">
                  <div className="flex items-center justify-between">
                    <StatusBadge tone="warning" label="Aramco CBT Supplement" />
                    <span className="text-xs text-[#5C584F]">Draft</span>
                  </div>
                  <h3 className="text-base font-bold text-[#1E1E1C]">
                    Offshore_Process_Safety_Resume_KSA.pdf
                  </h3>
                  <p className="text-sm text-[#5C584F]">
                    Tailored for Jubail &amp; Ras Tanura downstream turnaround and HAZOP facilitation roles.
                  </p>
                </article>
              </div>
            )}

            {dashTab === "profile" && (
              <div className="max-w-2xl space-y-4 rounded-[8px] border border-[#E2DBD0] bg-white p-6 shadow-aegis-card">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#5C584F]">
                      Verified Practitioner Profile
                    </span>
                    <h3 className="mt-1 text-xl font-bold text-[#1E1E1C]">
                      Eng. Tariq Al-Mansoori, CertIOSH
                    </h3>
                    <p className="text-sm text-[#5C584F]">
                      Abu Dhabi, UAE · Open to UAE, Saudi Arabia &amp; Qatar relocations
                    </p>
                  </div>
                  <StatusBadge tone="success" label="Credentials Verified" />
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full border border-[#A89472]/45 bg-[#D8CBB3]/40 px-3 py-1 text-xs font-semibold text-[#1E1E1C]">
                    NEBOSH International Diploma
                  </span>
                  <span className="rounded-full border border-[#A89472]/45 bg-[#D8CBB3]/40 px-3 py-1 text-xs font-semibold text-[#1E1E1C]">
                    CSP Candidate
                  </span>
                  <span className="rounded-full border border-[#E2DBD0] bg-[#EFEAE0] px-3 py-1 text-xs font-semibold text-[#1E1E1C]">
                    OSHAD-SF Practitioner
                  </span>
                  <span className="rounded-full border border-[#E2DBD0] bg-[#EFEAE0] px-3 py-1 text-xs font-semibold text-[#1E1E1C]">
                    ISO 45001 Lead Auditor
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

/* ==========================================================================
   BLOG & RESOURCES VIEWS
   ========================================================================== */
export function BlogView() {
  return (
    <>
      <section className="border-b border-[#3D3C37] bg-[#1E1E1C] py-10 text-[#F5F1E8]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#D6A536]">
            Gulf Opportunities Editorial
          </span>
          <h1 className="mt-2 text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl">
            Gulf Safety{" "}
            <span className="text-[#D6A536]">Intelligence</span> &amp; Field Dispatches
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#A8A49A] sm:text-base">
            Compensation surveys, regulatory transitions, and process safety reporting written for GCC HSE leaders.
          </p>
        </div>
      </section>
      <section className="py-10">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-3">
          {AEGIS_BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="flex flex-col overflow-hidden rounded-[8px] border border-[#E2DBD0] bg-white shadow-aegis-card"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#1E1E1C]">
                <EditorialPhoto
                  imageKey={post.imageKey}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <div className="flex items-center justify-between text-xs text-[#5C584F]">
                  <span className="rounded-full border border-[#A89472]/45 bg-[#D8CBB3]/40 px-2.5 py-0.5 font-semibold text-[#1E1E1C]">
                    {post.tag}
                  </span>
                  <span>
                    {post.date} · {post.readTime}
                  </span>
                </div>
                <h2 className="text-lg font-bold leading-snug text-[#1E1E1C]">
                  {post.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#5C584F]">{post.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export function ResourcesView({ onBrowseJobs }: { onBrowseJobs: () => void }) {
  return (
    <>
      <section className="border-b border-[#3D3C37] bg-[#1E1E1C] py-10 text-[#F5F1E8]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#D8CBB3]">
            GCC Compliance Reference
          </span>
          <h1 className="mt-2 text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl">
            Regional Safety{" "}
            <span className="text-[#D6A536]">Standards</span> &amp; Audit Frameworks
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#A8A49A] sm:text-base">
            Structured index of Gulf municipal, upstream, and giga-project health &amp; safety regulatory codes.
          </p>
        </div>
      </section>
      <section className="py-10">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2">
          {AEGIS_RESOURCES.map((r) => (
            <article
              key={r.code}
              className="flex flex-col gap-3 rounded-[8px] border border-[#E2DBD0] bg-white p-6 shadow-aegis-card"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-[#A89472]/45 bg-[#D8CBB3]/40 px-2.5 py-0.5 text-xs font-semibold text-[#1E1E1C]">
                  {r.code}
                </span>
                <span className="text-xs text-[#5C584F]">Updated {r.updated}</span>
              </div>
              <h2 className="text-lg font-bold text-[#1E1E1C]">{r.title}</h2>
              <p className="text-sm leading-relaxed text-[#5C584F]">{r.scope}</p>
              <div className="mt-auto pt-2">
                <button
                  type="button"
                  onClick={onBrowseJobs}
                  className="inline-flex h-8 items-center rounded-[8px] border border-[#CEC5B6] bg-white px-3 text-xs font-semibold text-[#1E1E1C] hover:bg-[#EFEAE0]"
                >
                  Find Compliant Roles →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
