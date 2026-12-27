"use client";

import React, { useEffect, useState } from "react";
import { Plus, Printer, RotateCcw, ShieldCheck, Trash2 } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { Button } from "@/components/ui/button";

interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string;
}

interface CvDraft {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  visaStatus: string;
  drivingLicense: string;
  summary: string;
  certifications: string;
  skills: string;
  education: string;
  experiences: ExperienceItem[];
  template: "charcoal" | "classic";
}

const STORAGE_KEY = "gulf-opportunities-cv-draft-v1";

const SAMPLE_CV: CvDraft = {
  fullName: "Tariq Al-Mansoor (Sample)",
  jobTitle: "Senior HSE Officer — NEBOSH IGC | ISO 45001",
  email: "tariq.sample@example.com",
  phone: "+971 50 000 0000",
  location: "Abu Dhabi, UAE",
  visaStatus: "UAE Employment Visa (Transferable)",
  drivingLicense: "Valid UAE Driving License",
  summary:
    "Results-driven HSE Officer with 6+ years of GCC civil infrastructure and MEP safety leadership across Abu Dhabi and Dubai. Proven record in OSHAD/ISO 45001 auditing, Permit-to-Work (PTW) governance, and achieving over 1.2M safe man-hours with zero LTI.",
  certifications:
    "NEBOSH International General Certificate (IGC) · IOSH Managing Safely · OSHA 30-Hour Construction · ISO 45001:2018 Lead Auditor · First Aid & Fire Warden",
  skills:
    "Risk Assessment (HIRA), Job Safety Analysis (JSA), Permit to Work (PTW), Working at Height & Scaffolding Inspection, Lifting Operations, Heat Stress Control, Incident Root-Cause Investigation, TRIR/LTIFR KPI Reporting",
  education: "B.Sc. in Occupational Health & Safety Engineering (2019)",
  template: "charcoal",
  experiences: [
    {
      id: "exp-1",
      role: "Senior HSE Officer",
      company: "Sample Gulf Infrastructure LLC",
      location: "Abu Dhabi, UAE",
      period: "2023 – Present",
      highlights:
        "Led daily safety walkdowns for 450+ site workers across deep excavation and heavy lifting zones.\nReduced recordable incidents by maintaining weekly JSA reviews and subcontractor safety audits.\nPrepared monthly OSHAD Form E reports, TRIR/LTIFR metrics, and heat-stress schedules.",
    },
    {
      id: "exp-2",
      role: "HSE Officer",
      company: "Sample MEP Contracting Co.",
      location: "Dubai, UAE",
      period: "2020 – 2023",
      highlights:
        "Verified electrical LOTO, confined space permits, and MEWP certifications prior to shift start.\nDelivered induction briefings and emergency evacuation drills for multinational crews.",
    },
  ],
};

export function CvBuilderClient() {
  const [draft, setDraft] = useState<CvDraft>(SAMPLE_CV);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setDraft(JSON.parse(saved) as CvDraft);
      }
    } catch {
      // Fallback to sample draft
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Ignore private mode storage errors
    }
  }, [draft]);

  const updateField = <K extends keyof CvDraft>(key: K, value: CvDraft[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const updateExperience = (
    id: string,
    key: keyof Omit<ExperienceItem, "id">,
    value: string
  ) => {
    setDraft((prev) => ({
      ...prev,
      experiences: prev.experiences.map((exp) =>
        exp.id === id ? { ...exp, [key]: value } : exp
      ),
    }));
  };

  const addExperience = () => {
    setDraft((prev) => ({
      ...prev,
      experiences: [
        ...prev.experiences,
        {
          id: `exp-${Date.now()}`,
          role: "HSE Engineer / Officer",
          company: "Company Name",
          location: "Riyadh, Saudi Arabia",
          period: "2021 – 2023",
          highlights: "Describe your measurable HSE impact, audits, and safe man-hours.",
        },
      ],
    }));
  };

  const removeExperience = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((exp) => exp.id !== id),
    }));
  };

  const handlePrintPdf = () => {
    trackEvent("tool_use", {
      entityType: "tool",
      entityId: "cv-builder",
      metadata: { template: draft.template, action: "export_pdf" },
    });
    window.print();
  };

  const handleReset = () => {
    setDraft(SAMPLE_CV);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  const certList = draft.certifications
    .split(/[·,\n]/)
    .map((s) => s.trim())
    .filter(Boolean);

  const skillList = draft.skills
    .split(/[,;\n]/)
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-md border border-hairline/20 bg-surface p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
            Template:
          </span>
          <button
            type="button"
            onClick={() => updateField("template", "charcoal")}
            className={`rounded border px-3 py-1 text-xs font-medium transition-colors ${
              draft.template === "charcoal"
                ? "border-maroon bg-maroon text-white"
                : "border-maroon/25 bg-maroon-light/70 text-maroon hover:bg-maroon hover:text-white dark:border-maroon-soft/35 dark:bg-maroon/20 dark:text-[#F9D6DD]"
            }`}
          >
            Executive Gulf
          </button>
          <button
            type="button"
            onClick={() => updateField("template", "classic")}
            className={`rounded border px-3 py-1 text-xs font-medium transition-colors ${
              draft.template === "classic"
                ? "border-maroon bg-maroon text-white"
                : "border-maroon/25 bg-maroon-light/70 text-maroon hover:bg-maroon hover:text-white dark:border-maroon-soft/35 dark:bg-maroon/20 dark:text-[#F9D6DD]"
            }`}
          >
            Classic ATS Clean
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" variant="outline" size="sm" onClick={handleReset}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Load Sample
          </Button>
          <Button type="button" variant="primary" size="sm" onClick={handlePrintPdf}>
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            Export / Save PDF
          </Button>
        </div>
      </div>

      {savedNotice ? (
        <p className="no-print text-xs text-emerald-400">Sample Gulf HSE CV restored.</p>
      ) : null}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Editor Panel */}
        <div className="no-print space-y-5 lg:col-span-5">
          <div className="rounded-md border border-hairline/20 bg-surface p-5">
            <div className="flex items-center gap-2 text-xs text-ink-muted">
              <ShieldCheck className="h-4 w-4 text-emerald-500" aria-hidden="true" />
              <span>Privacy first: your CV draft is saved only in your browser.</span>
            </div>

            <div className="mt-4 space-y-3.5">
              <div>
                <label htmlFor="cv-name" className="block text-xs font-medium text-ink">
                  Full Name
                </label>
                <input
                  id="cv-name"
                  value={draft.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  className="mt-1 h-9 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                />
              </div>

              <div>
                <label htmlFor="cv-title" className="block text-xs font-medium text-ink">
                  Target HSE Title &amp; Headline Credentials
                </label>
                <input
                  id="cv-title"
                  value={draft.jobTitle}
                  onChange={(e) => updateField("jobTitle", e.target.value)}
                  className="mt-1 h-9 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="cv-email" className="block text-xs font-medium text-ink">
                    Email
                  </label>
                  <input
                    id="cv-email"
                    value={draft.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className="mt-1 h-9 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                  />
                </div>
                <div>
                  <label htmlFor="cv-phone" className="block text-xs font-medium text-ink">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="cv-phone"
                    value={draft.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    className="mt-1 h-9 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="cv-location" className="block text-xs font-medium text-ink">
                    Current City &amp; Country
                  </label>
                  <input
                    id="cv-location"
                    value={draft.location}
                    onChange={(e) => updateField("location", e.target.value)}
                    className="mt-1 h-9 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                  />
                </div>
                <div>
                  <label htmlFor="cv-visa" className="block text-xs font-medium text-ink">
                    GCC Visa Status
                  </label>
                  <input
                    id="cv-visa"
                    value={draft.visaStatus}
                    onChange={(e) => updateField("visaStatus", e.target.value)}
                    className="mt-1 h-9 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="cv-license" className="block text-xs font-medium text-ink">
                  GCC Driving License (Optional)
                </label>
                <input
                  id="cv-license"
                  value={draft.drivingLicense}
                  onChange={(e) => updateField("drivingLicense", e.target.value)}
                  className="mt-1 h-9 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                />
              </div>

              <div>
                <label htmlFor="cv-summary" className="block text-xs font-medium text-ink">
                  Professional Summary
                </label>
                <textarea
                  id="cv-summary"
                  rows={3}
                  value={draft.summary}
                  onChange={(e) => updateField("summary", e.target.value)}
                  className="mt-1 w-full rounded border border-hairline/25 bg-canvas p-2.5 text-sm text-ink"
                />
              </div>

              <div>
                <label htmlFor="cv-certs" className="block text-xs font-medium text-ink">
                  HSE Certifications (NEBOSH / IOSH / OSHA — separate by comma or ·)
                </label>
                <textarea
                  id="cv-certs"
                  rows={2}
                  value={draft.certifications}
                  onChange={(e) => updateField("certifications", e.target.value)}
                  className="mt-1 w-full rounded border border-hairline/25 bg-canvas p-2.5 text-sm text-ink"
                />
              </div>

              <div>
                <label htmlFor="cv-skills" className="block text-xs font-medium text-ink">
                  Core Safety Skills (comma separated)
                </label>
                <textarea
                  id="cv-skills"
                  rows={2}
                  value={draft.skills}
                  onChange={(e) => updateField("skills", e.target.value)}
                  className="mt-1 w-full rounded border border-hairline/25 bg-canvas p-2.5 text-sm text-ink"
                />
              </div>

              <div>
                <label htmlFor="cv-edu" className="block text-xs font-medium text-ink">
                  Education
                </label>
                <input
                  id="cv-edu"
                  value={draft.education}
                  onChange={(e) => updateField("education", e.target.value)}
                  className="mt-1 h-9 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                />
              </div>
            </div>
          </div>

          {/* Work Experience Editor */}
          <div className="rounded-md border border-hairline/20 bg-surface p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-ink">Work Experience</h2>
              <Button type="button" variant="outline" size="sm" onClick={addExperience}>
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Add Role
              </Button>
            </div>

            <div className="mt-4 space-y-4">
              {draft.experiences.map((exp) => (
                <div
                  key={exp.id}
                  className="space-y-2.5 rounded border border-hairline/20 bg-canvas p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <input
                      value={exp.role}
                      onChange={(e) => updateExperience(exp.id, "role", e.target.value)}
                      placeholder="Role title"
                      className="h-8 flex-1 rounded border border-hairline/20 bg-surface px-2.5 text-xs font-medium text-ink"
                    />
                    <button
                      type="button"
                      onClick={() => removeExperience(exp.id)}
                      aria-label="Remove role"
                      className="rounded p-1.5 text-ink-subtle hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    <input
                      value={exp.company}
                      onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                      placeholder="Company"
                      className="h-8 rounded border border-hairline/20 bg-surface px-2 text-xs text-ink"
                    />
                    <input
                      value={exp.location}
                      onChange={(e) => updateExperience(exp.id, "location", e.target.value)}
                      placeholder="City, Country"
                      className="h-8 rounded border border-hairline/20 bg-surface px-2 text-xs text-ink"
                    />
                    <input
                      value={exp.period}
                      onChange={(e) => updateExperience(exp.id, "period", e.target.value)}
                      placeholder="2022 – Present"
                      className="h-8 rounded border border-hairline/20 bg-surface px-2 text-xs text-ink"
                    />
                  </div>
                  <textarea
                    rows={3}
                    value={exp.highlights}
                    onChange={(e) => updateExperience(exp.id, "highlights", e.target.value)}
                    placeholder="One achievement bullet per line"
                    className="w-full rounded border border-hairline/20 bg-surface p-2 text-xs text-ink"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Live ATS Print Sheet */}
        <div className="lg:col-span-7">
          <div className="cv-print-sheet rounded-md border border-hairline/25 bg-white p-6 text-[#1E1E1C] shadow-lg sm:p-10">
            <header
              className={
                draft.template === "charcoal"
                  ? "-mx-6 -mt-6 mb-6 rounded-t-md bg-[#1E1E1C] p-6 text-[#F5F1EA] sm:-mx-10 sm:-mt-10 sm:p-8"
                  : "mb-6 border-b-2 border-[#1E1E1C] pb-4"
              }
            >
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {draft.fullName || "Your Name"}
              </h2>
              <p
                className={`mt-1 text-sm font-medium ${
                  draft.template === "charcoal" ? "text-[#D8CBB3]" : "text-[#2F6BFF]"
                }`}
              >
                {draft.jobTitle}
              </p>
              <div
                className={`mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs ${
                  draft.template === "charcoal" ? "text-[#D8CBB3]/90" : "text-[#48443C]"
                }`}
              >
                {draft.location ? <span>{draft.location}</span> : null}
                {draft.phone ? <span>{draft.phone}</span> : null}
                {draft.email ? <span>{draft.email}</span> : null}
                {draft.visaStatus ? <span>Visa: {draft.visaStatus}</span> : null}
                {draft.drivingLicense ? <span>{draft.drivingLicense}</span> : null}
              </div>
            </header>

            <div className="space-y-5 text-xs leading-relaxed">
              {draft.summary ? (
                <section>
                  <h3 className="border-b border-[#1E1E1C]/15 pb-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#1E1E1C]">
                    Professional Summary
                  </h3>
                  <p className="mt-2 text-[#333330]">{draft.summary}</p>
                </section>
              ) : null}

              {certList.length > 0 ? (
                <section>
                  <h3 className="border-b border-[#1E1E1C]/15 pb-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#1E1E1C]">
                    HSE Certifications &amp; Qualifications
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {certList.map((cert) => (
                      <span
                        key={cert}
                        className="rounded border border-[#1E1E1C]/20 bg-[#F6F3EC] px-2 py-0.5 text-[11px] font-medium text-[#1E1E1C]"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </section>
              ) : null}

              <section>
                <h3 className="border-b border-[#1E1E1C]/15 pb-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#1E1E1C]">
                  Work Experience
                </h3>
                <div className="mt-3 space-y-4">
                  {draft.experiences.map((exp) => (
                    <div key={exp.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-bold text-[#1E1E1C]">
                          {exp.role} — <span className="font-medium">{exp.company}</span>
                        </p>
                        <span className="font-mono text-[11px] text-[#5C564A]">
                          {exp.location} · {exp.period}
                        </span>
                      </div>
                      <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[#333330]">
                        {exp.highlights
                          .split("\n")
                          .map((line) => line.trim())
                          .filter(Boolean)
                          .map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {skillList.length > 0 ? (
                <section>
                  <h3 className="border-b border-[#1E1E1C]/15 pb-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#1E1E1C]">
                    Core Safety &amp; Technical Skills
                  </h3>
                  <p className="mt-2 text-[#333330]">{skillList.join(" · ")}</p>
                </section>
              ) : null}

              {draft.education ? (
                <section>
                  <h3 className="border-b border-[#1E1E1C]/15 pb-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#1E1E1C]">
                    Education
                  </h3>
                  <p className="mt-2 text-[#333330]">{draft.education}</p>
                </section>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
