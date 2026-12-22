"use client";

import React, { useRef, useState } from "react";
import {
  AlertTriangle,
  Award,
  Banknote,
  Bookmark,
  Briefcase,
  CheckCircle2,
  Link2,
  Loader2,
  MapPin,
  RefreshCw,
  Search,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  XCircle,
} from "lucide-react";
import {
  AEGIS_IMAGES,
  type AegisJob,
  type BadgeTone,
  type ImageKey,
  type PreviewListState,
} from "@/data/aegis-data";
import { GulfLogo, GulfLogoMark } from "@/components/brand/gulf-logo";

/* ==========================================================================
   Brand Mark & Wordmark — Gulf Opportunities (Flat 2D Vector Identity)
   ========================================================================== */
export function AegisLogo({
  compact = false,
  variant = "dark",
}: {
  compact?: boolean;
  variant?: "dark" | "light";
}) {
  if (compact) {
    return <GulfLogoMark className="h-9 w-9" badge={variant === "dark"} />;
  }
  return <GulfLogo showTagline={true} compact={true} variant={variant} />;
}

/* ==========================================================================
   Editorial Photo with Guaranteed Verified Fallback
   ========================================================================== */
export function EditorialPhoto({
  imageKey,
  className = "",
  priority = false,
}: {
  imageKey: ImageKey;
  className?: string;
  priority?: boolean;
}) {
  const asset = AEGIS_IMAGES[imageKey];
  const [src, setSrc] = useState(asset.src);
  const [failed, setFailed] = useState(false);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={failed ? asset.fallback : src}
      alt={asset.alt}
      loading={priority ? "eager" : "lazy"}
      onError={() => {
        if (!failed) {
          setFailed(true);
          setSrc(asset.fallback);
        }
      }}
      className={className}
    />
  );
}

/* ==========================================================================
   Semantic Status Badge (Always Icon + Text)
   ========================================================================== */
export function StatusBadge({
  tone,
  label,
}: {
  tone: BadgeTone;
  label: string;
}) {
  const styles: Record<BadgeTone, string> = {
    success: "border-[#BBE5C8] bg-[#EAF6EE] text-[#15803D]",
    warning: "border-[#F6D8A8] bg-[#FEF5E7] text-[#B45309]",
    error: "border-[#F5C2C2] bg-[#FDF0F0] text-[#B91C1C]",
    neutral: "border-[#E2DBD0] bg-[#EFEAE0] text-[#1E1E1C]",
  };

  const Icon =
    tone === "success"
      ? CheckCircle2
      : tone === "warning"
      ? AlertTriangle
      : tone === "error"
      ? XCircle
      : ShieldCheck;

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-semibold leading-tight ${styles[tone]}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

/* ==========================================================================
   Accessible WAI-ARIA Tablist (Keyboard Nav + Mobile Horizontal Scroll)
   ========================================================================== */
export interface TabOption<T extends string> {
  value: T;
  label: string;
  count?: number;
}

export function AriaTablist<T extends string>({
  ariaLabel,
  idPrefix,
  options,
  activeValue,
  onChange,
}: {
  ariaLabel: string;
  idPrefix: string;
  options: TabOption<T>[];
  activeValue: T;
  onChange: (value: T) => void;
}) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    const idx = options.findIndex((o) => o.value === activeValue);
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % options.length;
    else if (e.key === "ArrowLeft")
      nextIdx = (idx - 1 + options.length) % options.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = options.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      const next = options[nextIdx];
      onChange(next.value);
      refs.current[nextIdx]?.focus();
    }
  }

  return (
    <div className="mb-6 border-b border-[#E2DBD0] pb-4">
      <div className="no-scrollbar max-w-full overflow-x-auto py-0.5">
        <div
          role="tablist"
          aria-label={ariaLabel}
          onKeyDown={handleKeyDown}
          className="inline-flex min-w-max items-center gap-2"
        >
          {options.map((opt, idx) => {
            const selected = opt.value === activeValue;
            return (
              <button
                key={opt.value}
                ref={(el) => {
                  refs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`${idPrefix}-tab-${opt.value}`}
                aria-selected={selected}
                aria-controls={`${idPrefix}-panel-${opt.value}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => onChange(opt.value)}
                className={`inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-[8px] border px-4 py-2 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7AA0FF] focus-visible:ring-offset-2 ${
                  selected
                    ? "border-[#1E1E1C] bg-[#1E1E1C] text-[#F5F1E8]"
                    : "border-[#E2DBD0] bg-white text-[#5C584F] hover:border-[#CEC5B6] hover:bg-[#FAF8F3] hover:text-[#1E1E1C]"
                }`}
              >
                <span>{opt.label}</span>
                {typeof opt.count === "number" && (
                  <span
                    className={`tabular-nums-strict inline-flex h-5 min-w-[22px] items-center justify-center rounded-full px-1.5 text-xs font-semibold ${
                      selected
                        ? "bg-[#D8CBB3]/20 text-[#D8CBB3]"
                        : "bg-[#1E1E1C]/[0.07] text-[#5C584F]"
                    }`}
                  >
                    {opt.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   Reviewer Preview State Switcher + Interactive Component States Inspector
   ========================================================================== */
export function PreviewStateToolbar({
  previewState,
  onChangePreview,
  showInspector,
  onToggleInspector,
}: {
  previewState: PreviewListState;
  onChangePreview: (state: PreviewListState) => void;
  showInspector: boolean;
  onToggleInspector: () => void;
}) {
  const states: Array<{ id: PreviewListState; label: string }> = [
    { id: "populated", label: "Populated" },
    { id: "loading", label: "Skeleton Loading" },
    { id: "empty", label: "Empty State" },
    { id: "error", label: "Error State" },
  ];

  return (
    <div className="mb-6 space-y-4">
      <div
        role="region"
        aria-label="Interactive UI state review controls"
        className="flex flex-wrap items-center justify-between gap-3 rounded-[8px] border border-[#CEC5B6] bg-[#ECE6DA] px-4 py-2.5"
      >
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.06em] text-[#5C584F]">
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>UI State Preview</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {states.map((s) => {
            const active = previewState === s.id;
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={active}
                onClick={() => onChangePreview(s.id)}
                className={`rounded-[6px] border px-2.5 py-1 text-xs font-semibold transition-all duration-200 ${
                  active
                    ? "border-[#1E1E1C] bg-[#1E1E1C] text-[#D8CBB3]"
                    : "border-[#CEC5B6] bg-white text-[#5C584F] hover:border-[#9E9689] hover:text-[#1E1E1C]"
                }`}
              >
                {s.label}
              </button>
            );
          })}
          <button
            type="button"
            aria-expanded={showInspector}
            onClick={onToggleInspector}
            className={`rounded-[6px] border px-2.5 py-1 text-xs font-semibold transition-all duration-200 ${
              showInspector
                ? "border-[#2F6BFF] bg-[#2F6BFF] text-white"
                : "border-[#CEC5B6] bg-white text-[#1A43B8] hover:border-[#2F6BFF]"
            }`}
          >
            {showInspector ? "Hide" : "Inspect"} Control States
          </button>
        </div>
      </div>

      {showInspector && (
        <div
          role="region"
          aria-label="Button, input, and badge states matrix"
          className="rounded-[8px] border border-[#CEC5B6] bg-white p-6 shadow-aegis-card"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFEAE0] pb-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#5C584F]">
                Design System Specimen
              </p>
              <h3 className="mt-0.5 text-base font-bold text-[#1E1E1C]">
                Interactive Button, Input &amp; Semantic Badge States
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <StatusBadge tone="success" label="Verified (#15803D)" />
              <StatusBadge tone="warning" label="Closing Soon (#B45309)" />
              <StatusBadge tone="error" label="Action Required (#B91C1C)" />
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            <div className="flex flex-col gap-2 rounded-[8px] border border-[#E2DBD0] bg-[#FAF8F3] p-3">
              <span className="text-xs font-semibold text-[#5C584F]">Default</span>
              <button
                type="button"
                className="inline-flex h-9 items-center justify-center rounded-[8px] bg-[#2F6BFF] px-3 text-xs font-semibold text-white transition-colors duration-200"
              >
                Apply Now
              </button>
              <input
                type="text"
                readOnly
                value="NEBOSH IGC"
                aria-label="Default input specimen"
                className="h-9 w-full rounded-[8px] border border-[#CEC5B6] bg-white px-2.5 text-xs text-[#1E1E1C]"
              />
            </div>

            <div className="flex flex-col gap-2 rounded-[8px] border border-[#E2DBD0] bg-[#FAF8F3] p-3">
              <span className="text-xs font-semibold text-[#5C584F]">Hover</span>
              <button
                type="button"
                className="inline-flex h-9 items-center justify-center rounded-[8px] bg-[#2457D6] px-3 text-xs font-semibold text-white"
              >
                Apply Now
              </button>
              <input
                type="text"
                readOnly
                value="Abu Dhabi"
                aria-label="Hover input specimen"
                className="h-9 w-full rounded-[8px] border border-[#8E8575] bg-white px-2.5 text-xs text-[#1E1E1C]"
              />
            </div>

            <div className="flex flex-col gap-2 rounded-[8px] border border-[#E2DBD0] bg-[#FAF8F3] p-3">
              <span className="text-xs font-semibold text-[#5C584F]">Focus Ring</span>
              <button
                type="button"
                className="inline-flex h-9 items-center justify-center rounded-[8px] bg-[#2F6BFF] px-3 text-xs font-semibold text-white ring-2 ring-[#7AA0FF] ring-offset-2"
              >
                Apply Now
              </button>
              <input
                type="text"
                readOnly
                value="Riyadh EPC"
                aria-label="Focus input specimen"
                className="h-9 w-full rounded-[8px] border border-[#2F6BFF] bg-white px-2.5 text-xs text-[#1E1E1C] ring-2 ring-[#7AA0FF]"
              />
            </div>

            <div className="flex flex-col gap-2 rounded-[8px] border border-[#E2DBD0] bg-[#FAF8F3] p-3">
              <span className="text-xs font-semibold text-[#5C584F]">Active / Valid</span>
              <button
                type="button"
                className="inline-flex h-9 translate-y-px items-center justify-center rounded-[8px] bg-[#1B44B0] px-3 text-xs font-semibold text-white"
              >
                Apply Now
              </button>
              <input
                type="text"
                readOnly
                value="CSP Verified"
                aria-label="Valid input specimen"
                className="h-9 w-full rounded-[8px] border border-[#15803D] bg-white px-2.5 text-xs text-[#1E1E1C]"
              />
            </div>

            <div className="flex flex-col gap-2 rounded-[8px] border border-[#E2DBD0] bg-[#FAF8F3] p-3">
              <span className="text-xs font-semibold text-[#5C584F]">Disabled</span>
              <button
                type="button"
                disabled
                className="inline-flex h-9 cursor-not-allowed items-center justify-center rounded-[8px] bg-[#2F6BFF] px-3 text-xs font-semibold text-white opacity-45"
              >
                Apply Now
              </button>
              <input
                type="text"
                disabled
                value="Locked field"
                aria-label="Disabled input specimen"
                className="h-9 w-full cursor-not-allowed rounded-[8px] border border-[#CEC5B6] bg-[#ECE7DC] px-2.5 text-xs text-[#5C584F] opacity-75"
              />
            </div>

            <div className="flex flex-col gap-2 rounded-[8px] border border-[#E2DBD0] bg-[#FAF8F3] p-3">
              <span className="text-xs font-semibold text-[#5C584F]">Loading / Error</span>
              <button
                type="button"
                disabled
                aria-busy="true"
                className="inline-flex h-9 cursor-wait items-center justify-center gap-1.5 rounded-[8px] bg-[#2F6BFF] px-3 text-xs font-semibold text-white opacity-90"
              >
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                <span>Submitting…</span>
              </button>
              <input
                type="text"
                readOnly
                value="Invalid email"
                aria-label="Error input specimen"
                className="h-9 w-full rounded-[8px] border border-[#B91C1C] bg-[#FFFDFD] px-2.5 text-xs text-[#B91C1C]"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
   Skeleton, Empty & Error States
   ========================================================================== */
export function JobCardSkeletonGrid({ count = 4 }: { count?: number }) {
  return (
    <div
      className="grid grid-cols-1 gap-6 md:grid-cols-2"
      aria-busy="true"
      aria-label="Loading verified GCC HSE job listings"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="flex flex-col gap-4 rounded-[8px] border border-[#E2DBD0] bg-white p-6 shadow-aegis-card"
        >
          <div className="flex items-center gap-4">
            <div className="aegis-skeleton h-[52px] w-[52px] shrink-0 rounded-[8px]" />
            <div className="flex flex-1 flex-col gap-2">
              <div className="aegis-skeleton h-4 w-3/4 rounded" />
              <div className="aegis-skeleton h-3.5 w-1/2 rounded" />
            </div>
          </div>
          <div className="aegis-skeleton h-11 w-full rounded-[8px]" />
          <div className="flex gap-2">
            <div className="aegis-skeleton h-6 w-28 rounded-full" />
            <div className="aegis-skeleton h-6 w-24 rounded-full" />
          </div>
          <div className="aegis-skeleton h-3.5 w-11/12 rounded" />
          <div className="flex items-center justify-between border-t border-[#EFEAE0] pt-4">
            <div className="aegis-skeleton h-3.5 w-24 rounded" />
            <div className="flex gap-2">
              <div className="aegis-skeleton h-8 w-16 rounded-[8px]" />
              <div className="aegis-skeleton h-8 w-20 rounded-[8px]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function EmptyJobsState({
  onResetFilters,
  onRestorePopulated,
}: {
  onResetFilters: () => void;
  onRestorePopulated: () => void;
}) {
  return (
    <div
      role="status"
      className="flex flex-col items-center gap-4 rounded-[8px] border border-[#E2DBD0] bg-white px-6 py-14 text-center shadow-aegis-card"
    >
      <div className="grid h-14 w-14 place-items-center rounded-[8px] border border-[#E2DBD0] bg-[#F5F1E8] text-[#1E1E1C]">
        <Search className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="text-xl font-extrabold tracking-[-0.02em] text-[#082B59]">
        No matching GCC HSE roles found
      </h3>
      <p className="max-w-md text-sm leading-relaxed text-[#5C584F]">
        Try widening your salary band, switching GCC country tabs, or clearing active certification filters to view all verified Gulf vacancies.
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={onResetFilters}
          className="inline-flex min-h-[40px] items-center justify-center rounded-[8px] bg-[#2F6BFF] px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#2457D6]"
        >
          Reset all filters
        </button>
        <button
          type="button"
          onClick={onRestorePopulated}
          className="inline-flex min-h-[40px] items-center justify-center rounded-[8px] border border-[#CEC5B6] bg-white px-4 py-2 text-sm font-semibold text-[#1E1E1C] transition-colors duration-200 hover:bg-[#EFEAE0]"
        >
          Return to Populated View
        </button>
      </div>
    </div>
  );
}

export function ErrorJobsState({
  onRetry,
  onRestoreCached,
}: {
  onRetry: () => void;
  onRestoreCached: () => void;
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-4 rounded-[8px] border border-[#F5C2C2] bg-white px-6 py-14 text-center shadow-aegis-card"
    >
      <div className="grid h-14 w-14 place-items-center rounded-[8px] border border-[#F5C2C2] bg-[#FDF0F0] text-[#B91C1C]">
        <AlertTriangle className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="text-xl font-extrabold tracking-[-0.02em] text-[#082B59]">
        Unable to reach Gulf Opportunities live listings
      </h3>
      <p className="max-w-md text-sm leading-relaxed text-[#5C584F]">
        A temporary connection error occurred while syncing verified GCC employer feeds. Your saved roles and application history remain safely stored.
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-[8px] bg-[#2F6BFF] px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#2457D6]"
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          <span>Retry connection</span>
        </button>
        <button
          type="button"
          onClick={onRestoreCached}
          className="inline-flex min-h-[40px] items-center justify-center rounded-[8px] border border-[#CEC5B6] bg-white px-4 py-2 text-sm font-semibold text-[#1E1E1C] transition-colors duration-200 hover:bg-[#EFEAE0]"
        >
          Restore Cached Listings
        </button>
      </div>
    </div>
  );
}

/* ==========================================================================
   Job Card (Full Editorial Anatomy + Save, Apply, Share Menu)
   ========================================================================== */
export function JobCard({
  job,
  isSaved,
  hasApplied,
  isShareOpen,
  onToggleShare,
  onShareAction,
  onToggleSave,
  onApply,
}: {
  job: AegisJob;
  isSaved: boolean;
  hasApplied: boolean;
  isShareOpen: boolean;
  onToggleShare: (jobId: string) => void;
  onShareAction: (action: "whatsapp" | "linkedin" | "copy", job: AegisJob) => void;
  onToggleSave: (job: AegisJob) => void;
  onApply: (job: AegisJob) => void;
}) {
  return (
    <article
      className={`group relative flex flex-col gap-4 rounded-[8px] border border-[#E2DBD0] bg-white p-6 shadow-aegis-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CEC5B6] hover:shadow-aegis-card-hover ${
        job.featured ? "border-t-[3px] border-t-[#1E1E1C]" : ""
      }`}
    >
      {/* Top Row: Thumbnail, Title, Employer, Status Badge */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3.5">
          <div className="h-[52px] w-[52px] shrink-0 overflow-hidden rounded-[8px] border border-[#E2DBD0] bg-[#1E1E1C]">
            <EditorialPhoto
              imageKey={job.imageKey}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <h3 className="text-[1.0625rem] font-extrabold leading-snug tracking-[-0.015em] text-[#082B59]">
              {job.title}
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-[#5C584F]">
              <span className="inline-flex items-center gap-1 font-semibold text-[#1E1E1C]">
                <span>{job.company}</span>
                {job.verified && (
                  <ShieldCheck
                    className="h-3.5 w-3.5 text-[#2F6BFF]"
                    aria-label="Verified GCC employer"
                  />
                )}
              </span>
              <span aria-hidden="true">·</span>
              <span>{job.sector}</span>
            </div>
          </div>
        </div>
        <StatusBadge tone={job.status.type} label={job.status.label} />
      </div>

      {/* Meta Strip: Location, Tax-Free Salary (Tabular), Experience */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[8px] border border-[#ECE6DB] bg-[#FAF8F3] px-4 py-3 text-sm">
        <span className="inline-flex items-center gap-1.5 text-[#5C584F]">
          <MapPin className="h-4 w-4 shrink-0 text-[#7D776C]" aria-hidden="true" />
          <span>
            {job.city}, {job.countryLabel}
          </span>
        </span>
        <span className="tabular-nums-strict inline-flex items-center gap-1.5 font-bold text-[#1E1E1C]">
          <Banknote className="h-4 w-4 shrink-0 text-[#7D776C]" aria-hidden="true" />
          <span>{job.salaryDisplay}</span>
        </span>
        <span className="tabular-nums-strict inline-flex items-center gap-1.5 text-[#5C584F]">
          <Briefcase className="h-4 w-4 shrink-0 text-[#7D776C]" aria-hidden="true" />
          <span>{job.experienceLabel}</span>
        </span>
      </div>

      {/* Certification & Attribute Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A89472]/45 bg-[#D8CBB3]/40 px-2.5 py-1 text-xs font-semibold text-[#1E1E1C]">
          <Award className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{job.cert}</span>
        </span>
        <span className="inline-flex items-center rounded-full border border-[#E2DBD0] bg-[#EFEAE0] px-2.5 py-1 text-xs font-semibold text-[#1E1E1C]">
          Tax-Free Package
        </span>
        {hasApplied && <StatusBadge tone="success" label="Applied" />}
      </div>

      <p className="text-sm leading-relaxed text-[#5C584F]">{job.summary}</p>

      {/* Footer: Posted Timestamp + Share, Save, Apply */}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[#EFEAE0] pt-4">
        <span className="tabular-nums-strict text-xs text-[#5C584F]">
          {job.postedLabel} · Closes in {job.closingDays}d
        </span>

        <div className="relative flex items-center gap-2">
          {/* Share Popover */}
          <div className="relative" data-share-container="true">
            <button
              type="button"
              onClick={() => onToggleShare(job.id)}
              aria-label={`Share ${job.title}`}
              aria-expanded={isShareOpen}
              aria-haspopup="menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-[#CEC5B6] bg-white text-[#1E1E1C] transition-colors duration-200 hover:bg-[#EFEAE0]"
            >
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            {isShareOpen && (
              <div
                role="menu"
                aria-label="Share job options"
                className="absolute bottom-full right-0 z-50 mb-2 flex w-48 flex-col gap-0.5 rounded-[8px] border border-[#CEC5B6] bg-white p-1.5 shadow-aegis-popover"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => onShareAction("whatsapp", job)}
                  className="flex w-full items-center gap-2 rounded-[6px] px-2.5 py-2 text-left text-xs font-medium text-[#1E1E1C] transition-colors hover:bg-[#F5F1E8]"
                >
                  Share on WhatsApp
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => onShareAction("linkedin", job)}
                  className="flex w-full items-center gap-2 rounded-[6px] px-2.5 py-2 text-left text-xs font-medium text-[#1E1E1C] transition-colors hover:bg-[#F5F1E8]"
                >
                  Share on LinkedIn
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => onShareAction("copy", job)}
                  className="flex w-full items-center gap-2 rounded-[6px] px-2.5 py-2 text-left text-xs font-medium text-[#1E1E1C] transition-colors hover:bg-[#F5F1E8]"
                >
                  <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Direct Link</span>
                </button>
              </div>
            )}
          </div>

          {/* Save Bookmark Toggle */}
          <button
            type="button"
            aria-pressed={isSaved}
            onClick={() => onToggleSave(job)}
            className={`inline-flex h-8 items-center gap-1.5 rounded-[8px] border px-3 text-xs font-semibold transition-colors duration-200 ${
              isSaved
                ? "border-[#1E1E1C] bg-[#1E1E1C] text-[#D8CBB3] hover:bg-[#292926]"
                : "border-[#CEC5B6] bg-white text-[#1E1E1C] hover:bg-[#EFEAE0]"
            }`}
          >
            <Bookmark
              className={`h-3.5 w-3.5 ${isSaved ? "fill-current" : ""}`}
              aria-hidden="true"
            />
            <span>{isSaved ? "Saved" : "Save"}</span>
          </button>

          {/* Primary Apply CTA */}
          <button
            type="button"
            onClick={() => onApply(job)}
            className="inline-flex h-8 items-center justify-center rounded-[8px] bg-[#2F6BFF] px-3.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#2457D6] active:translate-y-px"
          >
            {hasApplied ? "Apply Again" : "Apply"}
          </button>
        </div>
      </div>
    </article>
  );
}
