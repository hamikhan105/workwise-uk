"use client";

import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Search,
  X,
  XCircle,
} from "lucide-react";
import {
  AEGIS_COUNTRIES,
  type AegisJob,
  type CountrySlug,
} from "@/data/aegis-data";
import { StatusBadge } from "./aegis-primitives";

export interface ToastItem {
  id: string;
  message: string;
  variant: "success" | "warning" | "error";
}

export interface AutocompleteOption {
  group: string;
  label: string;
  meta: string;
  action:
    | { type: "country"; value: Exclude<CountrySlug, "all"> }
    | { type: "cert"; value: string }
    | { type: "query"; value: string };
}

/* ==========================================================================
   Toast Notification Stack (Non-intrusive, aria-live="polite")
   ========================================================================== */
export function ToastStack({ toasts }: { toasts: ToastItem[] }) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed bottom-20 right-4 z-[180] flex max-w-[min(380px,calc(100vw-32px))] flex-col gap-2 md:bottom-6 md:right-6"
    >
      {toasts.map((t) => {
        const borderClass =
          t.variant === "error"
            ? "border-l-[#EF4444]"
            : t.variant === "warning"
            ? "border-l-[#F59E0B]"
            : "border-l-[#22C55E]";
        const Icon =
          t.variant === "error"
            ? XCircle
            : t.variant === "warning"
            ? AlertTriangle
            : CheckCircle2;

        return (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-start gap-2.5 rounded-[8px] border border-[#3D3C37] border-l-[3px] bg-[#1E1E1C] px-3.5 py-3 text-sm text-[#F5F1E8] shadow-xl ${borderClass}`}
          >
            <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#D8CBB3]" aria-hidden="true" />
            <span>{t.message}</span>
          </div>
        );
      })}
    </div>
  );
}

/* ==========================================================================
   Quick-Apply Modal (Real-time Form Validation + Loading + Success)
   ========================================================================== */
export function QuickApplyModal({
  job,
  onClose,
  onSubmitted,
  onTrackDashboard,
  onNotify,
}: {
  job: AegisJob | null;
  onClose: () => void;
  onSubmitted: (job: AegisJob, cert: string) => void;
  onTrackDashboard: () => void;
  onNotify: (msg: string, variant?: ToastItem["variant"]) => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cert, setCert] = useState("");
  const [years, setYears] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (job) {
      setName("");
      setEmail("");
      setPhone("");
      setCert(job.cert);
      setYears("");
      setNote("");
      setErrors({});
      setTouched({});
      setSubmitting(false);
      setSubmitted(false);
    }
  }, [job]);

  if (!job) return null;

  function validateField(field: string, val: string): string {
    const trimmed = val.trim();
    if (field === "name" && trimmed.length < 2) {
      return "Enter your full name (at least 2 characters).";
    }
    if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return "Enter a valid email address.";
    }
    if (field === "phone" && trimmed.replace(/[^0-9+]/g, "").length < 8) {
      return "Enter a valid mobile number with GCC country code.";
    }
    if (field === "cert" && !trimmed) {
      return "Select your primary HSE certification.";
    }
    if (
      field === "years" &&
      (trimmed === "" || Number(trimmed) < 0 || Number(trimmed) > 45 || Number.isNaN(Number(trimmed)))
    ) {
      return "Enter valid years of HSE experience (0–45).";
    }
    return "";
  }

  function handleBlur(field: string, val: string) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, val);
    setErrors((prev) => ({ ...prev, [field]: err }));
  }

  function handleChange(
    field: string,
    val: string,
    setter: React.Dispatch<React.SetStateAction<string>>
  ) {
    setter(val);
    if (touched[field] || errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, val) }));
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!job) return;
    const nextErrors: Record<string, string> = {
      name: validateField("name", name),
      email: validateField("email", email),
      phone: validateField("phone", phone),
      cert: validateField("cert", cert),
      years: validateField("years", years),
    };
    setErrors(nextErrors);
    setTouched({ name: true, email: true, phone: true, cert: true, years: true });

    const hasErr = Object.values(nextErrors).some(Boolean);
    if (hasErr) {
      onNotify("Please fix the highlighted fields before submitting.", "error");
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      onSubmitted(job, cert);
    }, 650);
  }

  const inputCls = (field: string) => {
    const hasErr = Boolean(errors[field]);
    const isOk = touched[field] && !hasErr;
    return `min-h-[40px] w-full rounded-[8px] border px-3 py-2 text-sm text-[#1E1E1C] transition-all duration-200 focus:outline-none focus:ring-2 ${
      hasErr
        ? "border-[#B91C1C] bg-[#FFFDFD] focus:border-[#B91C1C] focus:ring-[#B91C1C]/25"
        : isOk
        ? "border-[#15803D] bg-white focus:border-[#2F6BFF] focus:ring-[#7AA0FF]"
        : "border-[#CEC5B6] bg-white hover:border-[#9D9485] focus:border-[#2F6BFF] focus:ring-[#7AA0FF]"
    }`;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-apply-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[150] grid place-items-center bg-[#121210]/70 p-4 backdrop-blur-sm"
    >
      <div className="max-h-[90vh] w-full max-w-[580px] overflow-y-auto rounded-[8px] border border-[#CEC5B6] bg-white shadow-aegis-popover">
        <div className="flex items-start justify-between gap-4 border-b border-[#EFEAE0] p-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#5C584F]">
              Direct HSE Application
            </p>
            <h2 id="quick-apply-title" className="mt-1 text-xl font-extrabold tracking-[-0.02em] text-[#082B59]">
              {job.title}
            </h2>
            <p className="mt-1 text-sm text-[#5C584F]">
              {job.company} · {job.city}, {job.countryLabel} ·{" "}
              <span className="tabular-nums-strict font-semibold text-[#1E1E1C]">
                {job.salaryDisplay}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close application modal"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] text-[#5C584F] transition-colors hover:bg-[#F5F1E8] hover:text-[#1E1E1C]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="flex flex-col items-center gap-4 px-6 py-10 text-center">
            <div className="grid h-14 w-14 place-items-center rounded-[8px] border border-[#BBE5C8] bg-[#EAF6EE] text-[#15803D]">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-bold text-[#1E1E1C]">
              Application Delivered
            </h3>
            <p className="max-w-md text-sm leading-relaxed text-[#5C584F]">
              Your verified profile and <strong className="text-[#1E1E1C]">{cert}</strong> credential have been routed to <strong className="text-[#1E1E1C]">{job.company}</strong>.
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[40px] items-center rounded-[8px] border border-[#CEC5B6] bg-white px-4 text-sm font-semibold text-[#1E1E1C] hover:bg-[#EFEAE0]"
              >
                Back to Listings
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onTrackDashboard();
                }}
                className="inline-flex min-h-[40px] items-center rounded-[8px] bg-[#2F6BFF] px-4 text-sm font-semibold text-white hover:bg-[#2457D6]"
              >
                Track in Dashboard
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="space-y-4 p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="apply-name" className="text-xs font-semibold text-[#1E1E1C]">
                    Full Name <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="apply-name"
                    type="text"
                    value={name}
                    onChange={(e) => handleChange("name", e.target.value, setName)}
                    onBlur={(e) => handleBlur("name", e.target.value)}
                    placeholder="e.g. Tariq Al-Mansoori"
                    className={inputCls("name")}
                  />
                  {errors.name && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B91C1C]">
                      <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="apply-email" className="text-xs font-semibold text-[#1E1E1C]">
                    Email Address <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="apply-email"
                    type="email"
                    value={email}
                    onChange={(e) => handleChange("email", e.target.value, setEmail)}
                    onBlur={(e) => handleBlur("email", e.target.value)}
                    placeholder="name@domain.com"
                    className={inputCls("email")}
                  />
                  {errors.email && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B91C1C]">
                      <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="apply-phone" className="text-xs font-semibold text-[#1E1E1C]">
                    GCC Mobile / WhatsApp <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="apply-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => handleChange("phone", e.target.value, setPhone)}
                    onBlur={(e) => handleBlur("phone", e.target.value)}
                    placeholder="+971 50 123 4567"
                    className={`tabular-nums-strict ${inputCls("phone")}`}
                  />
                  {errors.phone && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B91C1C]">
                      <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.phone}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="apply-cert" className="text-xs font-semibold text-[#1E1E1C]">
                    Primary HSE Credential <span className="text-[#B91C1C]">*</span>
                  </label>
                  <select
                    id="apply-cert"
                    value={cert}
                    onChange={(e) => handleChange("cert", e.target.value, setCert)}
                    onBlur={(e) => handleBlur("cert", e.target.value)}
                    className={inputCls("cert")}
                  >
                    <option value="">Select qualification…</option>
                    <option value="NEBOSH Diploma">NEBOSH International Diploma</option>
                    <option value="NEBOSH IGC">NEBOSH IGC</option>
                    <option value="CSP">CSP (Certified Safety Professional)</option>
                    <option value="OSHA 30">OSHA 30-Hour</option>
                    <option value="IOSH Managing Safely">IOSH Managing Safely</option>
                  </select>
                  {errors.cert && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B91C1C]">
                      <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.cert}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="apply-years" className="text-xs font-semibold text-[#1E1E1C]">
                    GCC HSE Experience (Years) <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="apply-years"
                    type="number"
                    min={0}
                    max={45}
                    value={years}
                    onChange={(e) => handleChange("years", e.target.value, setYears)}
                    onBlur={(e) => handleBlur("years", e.target.value)}
                    placeholder="e.g. 8"
                    className={`tabular-nums-strict ${inputCls("years")}`}
                  />
                  {errors.years && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B91C1C]">
                      <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.years}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="apply-cv" className="text-xs font-semibold text-[#1E1E1C]">
                    Attach CV (PDF / DOCX)
                  </label>
                  <input
                    id="apply-cv"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="min-h-[40px] w-full rounded-[8px] border border-[#CEC5B6] bg-white px-2.5 py-1.5 text-xs text-[#5C584F]"
                  />
                  <span className="text-[11px] text-[#5C584F]">
                    Default: Tariq_AlMansoori_HSE_Lead_GCC_2026.pdf
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="apply-note" className="text-xs font-semibold text-[#1E1E1C]">
                  Site Approvals &amp; Permit Authority (Optional)
                </label>
                <textarea
                  id="apply-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Mention ADNOC / Aramco CBT approval, OSHAD Grade, or offshore BOSIET validity…"
                  className="w-full rounded-[8px] border border-[#CEC5B6] bg-white px-3 py-2 text-sm text-[#1E1E1C] focus:border-[#2F6BFF] focus:outline-none focus:ring-2 focus:ring-[#7AA0FF]"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-[#EFEAE0] bg-[#FAF8F3] px-6 py-4">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[40px] items-center rounded-[8px] border border-[#CEC5B6] bg-white px-4 text-sm font-semibold text-[#1E1E1C] hover:bg-[#EFEAE0]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                aria-busy={submitting}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-[8px] bg-[#2F6BFF] px-5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#2457D6] disabled:cursor-wait disabled:opacity-85"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                <span>{submitting ? "Submitting…" : "Submit Application"}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

/* ==========================================================================
   Confirm-Before-Delete AlertDialog
   ========================================================================== */
export function ConfirmDeleteDialog({
  open,
  title,
  description,
  confirmLabel,
  onCancel,
  onConfirm,
}: {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  if (!open) return null;

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="confirm-delete-title"
      aria-describedby="confirm-delete-desc"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
      className="fixed inset-0 z-[160] grid place-items-center bg-[#121210]/70 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-[440px] rounded-[8px] border border-[#CEC5B6] bg-white shadow-aegis-popover">
        <div className="flex items-start justify-between gap-4 border-b border-[#EFEAE0] p-6">
          <div className="space-y-2">
            <StatusBadge tone="error" label="Confirm Removal" />
            <h2 id="confirm-delete-title" className="text-lg font-extrabold tracking-[-0.015em] text-[#082B59]">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Cancel removal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] text-[#5C584F] hover:bg-[#F5F1E8]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">
          <p id="confirm-delete-desc" className="text-sm leading-relaxed text-[#5C584F]">
            {description}
          </p>
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-[#EFEAE0] bg-[#FAF8F3] px-6 py-4">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex min-h-[40px] items-center rounded-[8px] border border-[#CEC5B6] bg-white px-4 text-sm font-semibold text-[#1E1E1C] hover:bg-[#EFEAE0]"
          >
            Keep Saved
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex min-h-[40px] items-center rounded-[8px] bg-[#B91C1C] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#991B1B]"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   Post a Job Modal
   ========================================================================== */
export function PostJobModal({
  open,
  onClose,
  onPublish,
}: {
  open: boolean;
  onClose: () => void;
  onPublish: (job: AegisJob) => void;
}) {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [countrySlug, setCountrySlug] = useState<Exclude<CountrySlug, "all">>("uae");
  const [city, setCity] = useState("");
  const [salary, setSalary] = useState("");
  const [cert, setCert] = useState<AegisJob["cert"]>("NEBOSH Diploma");
  const [sector, setSector] = useState<AegisJob["sector"]>("Oil & Gas");
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!open) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (title.trim().length < 3) errs.title = "Enter a clear HSE role title.";
    if (company.trim().length < 2) errs.company = "Enter the employer or project name.";
    if (city.trim().length < 2) errs.city = "Enter the city or site location.";
    if (salary.trim().length < 4) errs.salary = "Enter the monthly tax-free salary range.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const cObj =
      AEGIS_COUNTRIES.find((c) => c.slug === countrySlug) ?? AEGIS_COUNTRIES[0];
    const imageMap: Record<AegisJob["sector"], AegisJob["imageKey"]> = {
      "Oil & Gas": "oilGas",
      Construction: "construction",
      Renewables: "renewables",
      Maritime: "maritime",
    };
    const certGroup: AegisJob["certGroup"] = cert.startsWith("NEBOSH")
      ? "NEBOSH"
      : cert.startsWith("OSHA")
      ? "OSHA"
      : cert.startsWith("IOSH")
      ? "IOSH"
      : "CSP";

    onPublish({
      id: `job-live-${Date.now()}`,
      title: title.trim(),
      company: company.trim(),
      verified: true,
      sector,
      imageKey: imageMap[sector],
      city: city.trim(),
      countrySlug,
      countryLabel: cObj.short,
      salaryDisplay: salary.trim(),
      salaryUsdMonthly: 7800,
      cert,
      certGroup,
      experience: "Senior",
      experienceLabel: "6–10 yrs",
      postedDaysAgo: 0,
      postedLabel: "Posted just now",
      closingDays: 14,
      status: { type: "success", label: "New Listing" },
      featured: true,
      summary: `Direct ${sector} HSE opportunity in ${city.trim()}, ${cObj.name} requiring ${cert}.`,
    });

    setTitle("");
    setCompany("");
    setCity("");
    setSalary("");
    setErrors({});
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="post-job-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[150] grid place-items-center bg-[#121210]/70 p-4 backdrop-blur-sm"
    >
      <div className="max-h-[90vh] w-full max-w-[580px] overflow-y-auto rounded-[8px] border border-[#CEC5B6] bg-white shadow-aegis-popover">
        <div className="flex items-start justify-between gap-4 border-b border-[#EFEAE0] p-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#5C584F]">
              Employer Dispatch
            </p>
            <h2 id="post-job-modal-title" className="mt-1 text-xl font-extrabold tracking-[-0.02em] text-[#082B59]">
              Post a Verified GCC HSE Role
            </h2>
            <p className="mt-1 text-sm text-[#5C584F]">
              Reach NEBOSH, OSHA, IOSH, and CSP safety professionals across all 6 GCC states.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Post a Job dialog"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] text-[#5C584F] hover:bg-[#F5F1E8]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="space-y-4 p-6">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="pj-title" className="text-xs font-semibold text-[#1E1E1C]">
                Role Title <span className="text-[#B91C1C]">*</span>
              </label>
              <input
                id="pj-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Lead Offshore Process Safety Engineer"
                className="min-h-[40px] w-full rounded-[8px] border border-[#CEC5B6] bg-white px-3 text-sm"
              />
              {errors.title && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B91C1C]">
                  <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  {errors.title}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="pj-company" className="text-xs font-semibold text-[#1E1E1C]">
                  Employer / Project <span className="text-[#B91C1C]">*</span>
                </label>
                <input
                  id="pj-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Gulf Energy Partners"
                  className="min-h-[40px] w-full rounded-[8px] border border-[#CEC5B6] bg-white px-3 text-sm"
                />
                {errors.company && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B91C1C]">
                    <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {errors.company}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="pj-country" className="text-xs font-semibold text-[#1E1E1C]">
                  GCC Country
                </label>
                <select
                  id="pj-country"
                  value={countrySlug}
                  onChange={(e) =>
                    setCountrySlug(e.target.value as Exclude<CountrySlug, "all">)
                  }
                  className="min-h-[40px] w-full rounded-[8px] border border-[#CEC5B6] bg-white px-3 text-sm"
                >
                  {AEGIS_COUNTRIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="pj-city" className="text-xs font-semibold text-[#1E1E1C]">
                  City / Site <span className="text-[#B91C1C]">*</span>
                </label>
                <input
                  id="pj-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Abu Dhabi"
                  className="min-h-[40px] w-full rounded-[8px] border border-[#CEC5B6] bg-white px-3 text-sm"
                />
                {errors.city && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B91C1C]">
                    <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {errors.city}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="pj-salary" className="text-xs font-semibold text-[#1E1E1C]">
                  Tax-Free Monthly Package <span className="text-[#B91C1C]">*</span>
                </label>
                <input
                  id="pj-salary"
                  type="text"
                  value={salary}
                  onChange={(e) => setSalary(e.target.value)}
                  placeholder="e.g. AED 24,000 – 30,000 / mo"
                  className="min-h-[40px] w-full rounded-[8px] border border-[#CEC5B6] bg-white px-3 text-sm"
                />
                {errors.salary && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B91C1C]">
                    <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {errors.salary}
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="pj-cert" className="text-xs font-semibold text-[#1E1E1C]">
                  Required Certification
                </label>
                <select
                  id="pj-cert"
                  value={cert}
                  onChange={(e) => setCert(e.target.value as AegisJob["cert"])}
                  className="min-h-[40px] w-full rounded-[8px] border border-[#CEC5B6] bg-white px-3 text-sm"
                >
                  <option value="NEBOSH Diploma">NEBOSH Diploma</option>
                  <option value="NEBOSH IGC">NEBOSH IGC</option>
                  <option value="CSP">CSP</option>
                  <option value="OSHA 30">OSHA 30</option>
                  <option value="IOSH Managing Safely">IOSH Managing Safely</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="pj-sector" className="text-xs font-semibold text-[#1E1E1C]">
                  Industrial Sector
                </label>
                <select
                  id="pj-sector"
                  value={sector}
                  onChange={(e) => setSector(e.target.value as AegisJob["sector"])}
                  className="min-h-[40px] w-full rounded-[8px] border border-[#CEC5B6] bg-white px-3 text-sm"
                >
                  <option value="Oil & Gas">Oil &amp; Gas</option>
                  <option value="Construction">Construction</option>
                  <option value="Renewables">Renewables</option>
                  <option value="Maritime">Maritime</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-[#EFEAE0] bg-[#FAF8F3] px-6 py-4">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[40px] items-center rounded-[8px] border border-[#CEC5B6] bg-white px-4 text-sm font-semibold text-[#1E1E1C] hover:bg-[#EFEAE0]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex min-h-[40px] items-center rounded-[8px] bg-[#2F6BFF] px-5 text-sm font-semibold text-white hover:bg-[#2457D6]"
            >
              Publish Live Role
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ==========================================================================
   Quick Search Command Modal
   ========================================================================== */
export function QuickSearchModal({
  open,
  onClose,
  getSuggestions,
  onSelect,
}: {
  open: boolean;
  onClose: () => void;
  getSuggestions: (query: string) => AutocompleteOption[];
  onSelect: (opt: AutocompleteOption) => void;
}) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (open) setQuery("");
  }, [open]);

  if (!open) return null;

  const items = getSuggestions(query);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-search-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[150] grid place-items-center bg-[#121210]/70 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-[560px] rounded-[8px] border border-[#CEC5B6] bg-white shadow-aegis-popover">
        <div className="flex items-start justify-between gap-4 border-b border-[#EFEAE0] p-5">
          <div>
            <h2 id="quick-search-modal-title" className="text-lg font-extrabold tracking-[-0.015em] text-[#082B59]">
              Quick Search Gulf Opportunities
            </h2>
            <p className="text-xs text-[#5C584F]">
              Search GCC roles, NEBOSH/OSHA/CSP credentials, employers, or Gulf cities.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick search"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] text-[#5C584F] hover:bg-[#F5F1E8]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-3 p-5">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C584F]"
              aria-hidden="true"
            />
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try NEBOSH Diploma, Riyadh, ADNOC, Offshore, CSP…"
              className="min-h-[42px] w-full rounded-[8px] border border-[#CEC5B6] bg-white pl-9 pr-3 text-sm text-[#1E1E1C] focus:border-[#2F6BFF] focus:outline-none focus:ring-2 focus:ring-[#7AA0FF]"
            />
          </div>

          <div className="flex max-h-[300px] flex-col gap-1.5 overflow-y-auto">
            {items.map((it, idx) => (
              <button
                key={`${it.group}-${it.label}-${idx}`}
                type="button"
                onClick={() => {
                  onClose();
                  onSelect(it);
                }}
                className="flex w-full items-center justify-between gap-3 rounded-[8px] border border-[#EFEAE0] px-3 py-2.5 text-left transition-colors hover:border-[#CEC5B6] hover:bg-[#F5F1E8]"
              >
                <span className="text-sm font-semibold text-[#1E1E1C]">{it.label}</span>
                <span className="shrink-0 text-xs text-[#5C584F]">{it.meta}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
