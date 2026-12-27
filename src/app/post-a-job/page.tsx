"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, ShieldAlert } from "lucide-react";
import {
  CERTIFICATIONS_AND_LICENSES,
  EXPERIENCE_LEVELS,
  GCC_COUNTRIES,
  JOB_CATEGORIES,
  JOB_TYPES,
  QUALIFICATION_LEVELS,
  SITE_CONFIG,
} from "@/config/site";
import { Button } from "@/components/ui/button";

export default function PostAJobPage() {
  const submissionStorageReady = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [country, setCountry] = useState("UAE");
  const [city, setCity] = useState("Dubai");
  const [category, setCategory] = useState("health-safety");
  const [experienceLevel, setExperienceLevel] = useState("2-5 years");
  const [qualification, setQualification] = useState("Bachelor's Degree");
  const [jobType, setJobType] = useState("Full-time");
  const [certificates, setCertificates] = useState<string[]>(["NEBOSH IGC"]);
  const [salaryMin, setSalaryMin] = useState("");
  const [salaryMax, setSalaryMax] = useState("");
  const [salaryCurrency, setSalaryCurrency] = useState("AED");
  const [applyUrl, setApplyUrl] = useState("");
  const [expiresAt, setExpiresAt] = useState("2027-03-31");
  const [description, setDescription] = useState("");
  const [employerEmail, setEmployerEmail] = useState("");
  const [noApplicantFeeConfirmed, setNoApplicantFeeConfirmed] = useState(false);
  const [website, setWebsite] = useState(""); // Honeypot

  const [status, setStatus] = useState<
    | { state: "idle" }
    | { state: "loading" }
    | { state: "success"; message: string; dedupeHash?: string }
    | { state: "error"; message: string }
  >({ state: "idle" });

  const toggleCert = (cert: string) => {
    setCertificates((prev) =>
      prev.includes(cert) ? prev.filter((c) => c !== cert) : [...prev, cert]
    );
  };

  const handleCountryChange = (nextCountry: string) => {
    setCountry(nextCountry);
    const info = GCC_COUNTRIES.find((c) => c.name === nextCountry);
    if (info) {
      setCity(info.cities[0] ?? "");
      setSalaryCurrency(info.currency);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus({ state: "loading" });

    try {
      const response = await fetch("/api/jobs/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          company,
          country,
          city,
          category,
          experienceLevel,
          qualification,
          jobType,
          certificates,
          salaryMin: salaryMin ? Number(salaryMin) : undefined,
          salaryMax: salaryMax ? Number(salaryMax) : undefined,
          salaryCurrency,
          applyUrl,
          expiresAt,
          description,
          employerEmail,
          noApplicantFeeConfirmed,
          website,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        dedupeHash?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        setStatus({
          state: "error",
          message: payload.error ?? "Please verify your job details and try again.",
        });
        return;
      }

      setStatus({
        state: "success",
        message:
          payload.message ??
          "Job submitted for admin moderation. Approved roles appear on the GCC job board immediately after review.",
        dedupeHash: payload.dedupeHash,
      });
    } catch {
      setStatus({
        state: "error",
        message: "Network error submitting job listing. Please retry.",
      });
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
        — Employer Submission Portal · 15 GCC Job Sectors
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-sand-ink dark:text-sand sm:text-5xl">
        Post a Gulf{" "}
        <em className="font-serif font-normal italic text-ink">vacancy.</em>
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
        Publish openings across Health &amp; Safety, Engineering, Medical, Construction, Technical Trades, Oil &amp; Gas, IT, Driving, Hospitality, Security, Admin, and Sales. Every listing is moderated before going live.
      </p>

      <div className="mt-6 flex items-start gap-3 rounded-md border border-hairline/20 bg-surface p-4 text-xs text-ink-muted">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-sand-ink dark:text-sand" aria-hidden="true" />
        <p>
          <strong className="text-ink">Strict Trust Policy:</strong> Only direct employers and authorized recruiters may post. Charging applicants for visas, interviews, or onboarding is strictly banned.
        </p>
      </div>

      {!submissionStorageReady ? (
        <div role="status" className="mt-8 rounded-xl border border-sand/50 bg-surface p-6 shadow-sm sm:p-8">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-sand-ink dark:text-sand" aria-hidden="true" />
            <div>
              <h2 className="text-base font-semibold text-ink">Employer submissions are temporarily paused</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                The secure jobs database is not connected yet, so this site cannot save a vacancy. No form details have been collected or queued. Please contact the employer desk by email instead.
              </p>
              <a href={`mailto:${SITE_CONFIG.businessEmail}`} className="mt-4 inline-flex rounded-md bg-charcoal px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-charcoal-elevated">
                Email the Employer Desk
              </a>
            </div>
          </div>
        </div>
      ) : status.state === "success" ? (
        <div
          role="status"
          className="mt-8 rounded-md border border-emerald-500/35 bg-emerald-500/10 p-6"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" aria-hidden="true" />
            <div className="space-y-2 text-sm">
              <p className="font-semibold text-ink">Submission Queued for Admin Approval</p>
              <p className="text-ink-muted">{status.message}</p>
              {status.dedupeHash ? (
                <p className="font-mono text-xs text-ink-subtle">
                  Duplicate-Check Fingerprint: {status.dedupeHash.slice(0, 12)}
                </p>
              ) : null}
              <div className="pt-2">
                <Link href="/jobs" className="font-medium text-electric hover:underline">
                  Return to Gulf Jobs →
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-6 rounded-md border border-hairline/20 bg-surface p-6 sm:p-8"
        >
          {/* Honeypot */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="post-job-website">Leave empty</label>
            <input
              id="post-job-website"
              type="text"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="job-title" className="block text-xs font-medium text-ink">
                Job Title *
              </label>
              <input
                id="job-title"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Senior HSE Officer, Civil Engineer, DHA Staff Nurse"
                className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink focus:border-electric focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="job-company" className="block text-xs font-medium text-ink">
                Company Name *
              </label>
              <input
                id="job-company"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Registered company name"
                className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink focus:border-electric focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="job-country" className="block text-xs font-medium text-ink">
                GCC Country *
              </label>
              <select
                id="job-country"
                value={country}
                onChange={(e) => handleCountryChange(e.target.value)}
                className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink focus:border-electric focus:outline-none"
              >
                {GCC_COUNTRIES.map((c) => (
                  <option key={c.code} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="job-city" className="block text-xs font-medium text-ink">
                Location / City *
              </label>
              <input
                id="job-city"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Dubai, Riyadh, Doha..."
                className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink focus:border-electric focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="job-category" className="block text-xs font-medium text-ink">
                Main Job Category (15 Sectors) *
              </label>
              <select
                id="job-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink focus:border-electric focus:outline-none"
              >
                {JOB_CATEGORIES.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.label} ({cat.subtitle})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="job-type" className="block text-xs font-medium text-ink">
                Job Type *
              </label>
              <select
                id="job-type"
                value={jobType}
                onChange={(e) => setJobType(e.target.value)}
                className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink focus:border-electric focus:outline-none"
              >
                {JOB_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="job-experience" className="block text-xs font-medium text-ink">
                Experience Level *
              </label>
              <select
                id="job-experience"
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(e.target.value)}
                className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink focus:border-electric focus:outline-none"
              >
                {EXPERIENCE_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="job-qualification" className="block text-xs font-medium text-ink">
                Minimum Qualification *
              </label>
              <select
                id="job-qualification"
                value={qualification}
                onChange={(e) => setQualification(e.target.value)}
                className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink focus:border-electric focus:outline-none"
              >
                {QUALIFICATION_LEVELS.map((q) => (
                  <option key={q} value={q}>
                    {q}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Certifications & Licenses (Search Filter Tags) */}
          <div>
            <p className="text-xs font-medium text-ink">
              Required Certifications / Licenses (Optional — used for candidate filtering)
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {CERTIFICATIONS_AND_LICENSES.map((cert) => {
                const selected = certificates.includes(cert);
                return (
                  <button
                    key={cert}
                    type="button"
                    onClick={() => toggleCert(cert)}
                    className={`rounded border px-2.5 py-1 text-xs font-medium transition-colors ${
                      selected
                        ? "border-maroon bg-maroon text-white"
                        : "border-maroon/25 bg-maroon-light/60 text-maroon hover:bg-maroon hover:text-white dark:border-maroon-soft/35 dark:bg-maroon/20 dark:text-[#F9D6DD]"
                    }`}
                  >
                    {cert}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="job-sal-min" className="block text-xs font-medium text-ink">
                Salary Min (Monthly)
              </label>
              <input
                id="job-sal-min"
                type="number"
                min={0}
                value={salaryMin}
                onChange={(e) => setSalaryMin(e.target.value)}
                placeholder="e.g. 3000"
                className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
              />
            </div>
            <div>
              <label htmlFor="job-sal-max" className="block text-xs font-medium text-ink">
                Salary Max (Monthly)
              </label>
              <input
                id="job-sal-max"
                type="number"
                min={0}
                value={salaryMax}
                onChange={(e) => setSalaryMax(e.target.value)}
                placeholder="e.g. 6000"
                className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
              />
            </div>
            <div>
              <label htmlFor="job-currency" className="block text-xs font-medium text-ink">
                Currency
              </label>
              <select
                id="job-currency"
                value={salaryCurrency}
                onChange={(e) => setSalaryCurrency(e.target.value)}
                className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
              >
                <option value="AED">AED (UAE)</option>
                <option value="SAR">SAR (Saudi Arabia)</option>
                <option value="QAR">QAR (Qatar)</option>
                <option value="OMR">OMR (Oman)</option>
                <option value="KWD">KWD (Kuwait)</option>
                <option value="BHD">BHD (Bahrain)</option>
                <option value="USD">USD</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label htmlFor="job-apply-url" className="block text-xs font-medium text-ink">
                Official Employer Apply URL (https://) *
              </label>
              <input
                id="job-apply-url"
                type="url"
                required
                value={applyUrl}
                onChange={(e) => setApplyUrl(e.target.value)}
                placeholder="https://careers.yourcompany.com/vacancy"
                className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
              />
            </div>
            <div>
              <label htmlFor="job-expires" className="block text-xs font-medium text-ink">
                Closing / Expiry Date *
              </label>
              <input
                id="job-expires"
                type="date"
                required
                value={expiresAt}
                onChange={(e) => setExpiresAt(e.target.value)}
                className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
              />
            </div>
          </div>

          <div>
            <label htmlFor="job-employer-email" className="block text-xs font-medium text-ink">
              Employer Verification Email *
            </label>
            <input
              id="job-employer-email"
              type="email"
              required
              value={employerEmail}
              onChange={(e) => setEmployerEmail(e.target.value)}
              placeholder="hr@yourcompany.com"
              className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
            />
          </div>

          <div>
            <label htmlFor="job-description" className="block text-xs font-medium text-ink">
              Job Description, Responsibilities &amp; Requirements *
            </label>
            <textarea
              id="job-description"
              rows={5}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Outline responsibilities, required licenses/certificates (NEBOSH, DHA, GCC Driving, etc.), and visa/accommodation benefits..."
              className="mt-1.5 w-full rounded border border-hairline/25 bg-canvas p-3 text-sm text-ink focus:border-electric focus:outline-none"
            />
          </div>

          <label className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-muted">
            <input
              type="checkbox"
              checked={noApplicantFeeConfirmed}
              onChange={(e) => setNoApplicantFeeConfirmed(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded accent-electric"
            />
            <span>
              I confirm this is a genuine vacancy and that{" "}
              <strong className="text-ink">
                applicants will never be charged any recruitment, visa, or processing fees.
              </strong>
            </span>
          </label>

          {status.state === "error" ? (
            <p role="alert" className="text-xs font-medium text-red-400">
              {status.message}
            </p>
          ) : null}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={status.state === "loading"}
          >
            {status.state === "loading" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Submitting for review...
              </>
            ) : (
              "Submit Job for Moderation"
            )}
          </Button>
        </form>
      )}
    </div>
  );
}
