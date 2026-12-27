"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Bell,
  Bookmark,
  Briefcase,
  CheckCircle2,
  Download,
  FileText,
  Loader2,
  Lock,
  Plus,
  ShieldAlert,
  Trash2,
  Upload,
  User,
} from "lucide-react";
import { GCC_COUNTRIES, JOB_CATEGORIES } from "@/config/site";
import { Button, LinkButton } from "@/components/ui/button";
import { EmptyState, LoadingState } from "@/components/ui/states";

type TabId = "profile" | "cv" | "saved" | "applications" | "alerts" | "settings";

interface WorkItem {
  role: string;
  company: string;
  period: string;
}

interface EducationItem {
  degree: string;
  institution: string;
  year: string;
}

interface CertItem {
  name: string;
  issuer: string;
  year: string;
}

interface CandidateData {
  user: { id: string; email: string; fullName: string; role: string };
  profile: {
    headline?: string | null;
    summary?: string | null;
    phone?: string | null;
    country?: string | null;
    city?: string | null;
    nationality?: string | null;
    visa_status?: string | null;
    experience_years?: number | null;
    avatar_url?: string | null;
    cv_filename?: string | null;
    cv_uploaded_at?: string | null;
    skills?: string[];
    certifications?: CertItem[];
    work_experience?: WorkItem[];
    education?: EducationItem[];
    open_to_work?: boolean;
  } | null;
  savedJobs: Array<{
    id: string;
    job_slug: string;
    job_title: string;
    company_name: string;
    location?: string | null;
    created_at: string;
  }>;
  applications: Array<{
    id: string;
    job_slug: string;
    job_title: string;
    company_name: string;
    status: string;
    created_at: string;
  }>;
  alerts: Array<{
    id: string;
    keyword?: string | null;
    country?: string | null;
    category?: string | null;
    frequency: string;
  }>;
}

export default function CandidateDashboardPage() {
  const [tab, setTab] = useState<TabId>("profile");
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [data, setData] = useState<CandidateData | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // Editable Profile State
  const [headline, setHeadline] = useState("");
  const [summary, setSummary] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("UAE");
  const [city, setCity] = useState("");
  const [nationality, setNationality] = useState("");
  const [visaStatus, setVisaStatus] = useState("");
  const [experienceYears, setExperienceYears] = useState(0);
  const [skillsText, setSkillsText] = useState("");
  const [workExperience, setWorkExperience] = useState<WorkItem[]>([]);
  const [education, setEducation] = useState<EducationItem[]>([]);
  const [certifications, setCertifications] = useState<CertItem[]>([]);

  // Alert creation
  const [alertKeyword, setAlertKeyword] = useState("");
  const [alertCountry, setAlertCountry] = useState("");
  const [alertCategory, setAlertCategory] = useState("");
  const [alertFrequency, setAlertFrequency] = useState<"daily" | "weekly">("weekly");

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/candidate/profile", { cache: "no-store" });
      const json = (await res.json()) as CandidateData & { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setAuthError(json.error || "Sign in to access your Candidate Dashboard.");
        setData(null);
        return;
      }
      setData(json);
      const p = json.profile;
      setHeadline(p?.headline ?? "");
      setSummary(p?.summary ?? "");
      setPhone(p?.phone ?? "");
      setCountry(p?.country ?? "UAE");
      setCity(p?.city ?? "");
      setNationality(p?.nationality ?? "");
      setVisaStatus(p?.visa_status ?? "");
      setExperienceYears(p?.experience_years ?? 0);
      setSkillsText(Array.isArray(p?.skills) ? p.skills.join(", ") : "");
      setWorkExperience(Array.isArray(p?.work_experience) ? p.work_experience : []);
      setEducation(Array.isArray(p?.education) ? p.education : []);
      setCertifications(Array.isArray(p?.certifications) ? p.certifications : []);
    } catch {
      setAuthError("Unable to load candidate dashboard.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setNotice(null);
    setErrorMsg(null);
    try {
      const skills = skillsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const res = await fetch("/api/candidate/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          headline,
          summary,
          phone,
          country,
          city,
          nationality,
          visa_status: visaStatus,
          experience_years: Number(experienceYears) || 0,
          skills,
          work_experience: workExperience,
          education,
          certifications,
        }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setErrorMsg(json.error || "Could not save profile.");
        return;
      }
      setNotice("Candidate profile saved.");
      await loadDashboard();
    } catch {
      setErrorMsg("Network error while saving profile.");
    } finally {
      setSaving(false);
    }
  };

  const handleFileUpload = async (kind: "cv" | "avatar", file: File | null) => {
    if (!file) return;
    setSaving(true);
    setNotice(null);
    setErrorMsg(null);
    try {
      const formData = new FormData();
      formData.append("kind", kind);
      formData.append("file", file);
      const res = await fetch("/api/uploads", {
        method: "POST",
        body: formData,
      });
      const json = (await res.json()) as { ok?: boolean; error?: string; fileName?: string };
      if (!res.ok || !json.ok) {
        setErrorMsg(json.error || "Upload failed.");
        return;
      }
      setNotice(
        kind === "cv"
          ? `CV uploaded securely: ${json.fileName}`
          : `Profile photo updated: ${json.fileName}`
      );
      await loadDashboard();
    } catch {
      setErrorMsg("Upload failed due to a network error.");
    } finally {
      setSaving(false);
    }
  };

  const handleRemoveSaved = async (jobSlug: string) => {
    await fetch(`/api/candidate/saved-jobs?jobSlug=${encodeURIComponent(jobSlug)}`, {
      method: "DELETE",
    });
    await loadDashboard();
  };

  const handleWithdrawApp = async (id: string) => {
    await fetch("/api/candidate/applications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    await loadDashboard();
  };

  const handleCreateAlert = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    setErrorMsg(null);
    const res = await fetch("/api/candidate/alerts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        keyword: alertKeyword,
        country: alertCountry || null,
        category: alertCategory || null,
        frequency: alertFrequency,
      }),
    });
    const json = (await res.json()) as { ok?: boolean; error?: string };
    if (!res.ok || !json.ok) {
      setErrorMsg(json.error || "Could not create alert.");
      return;
    }
    setAlertKeyword("");
    setNotice("Job alert created.");
    await loadDashboard();
  };

  const handleDeleteAlert = async (id: string) => {
    await fetch(`/api/candidate/alerts?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    await loadDashboard();
  };

  const handleDeleteAccount = async () => {
    if (!window.confirm("Request permanent account and personal data deletion? You will be signed out.")) {
      return;
    }
    const res = await fetch("/api/account/delete", { method: "POST" });
    const json = (await res.json()) as { ok?: boolean; message?: string; error?: string };
    if (res.ok && json.ok) {
      setNotice(json.message || "Deletion request logged.");
      setData(null);
      setAuthError("Your session has been signed out.");
    } else {
      setErrorMsg(json.error || "Could not submit deletion request.");
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <LoadingState label="Loading Candidate Dashboard..." rows={4} />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className="rounded-md border border-hairline/20 bg-surface p-8 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-hairline/20 bg-canvas text-electric">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </span>
          <h1 className="mt-4 text-2xl font-semibold text-ink">
            Candidate Account Required
          </h1>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ink-muted">
            {authError ||
              "Sign in or register as a Candidate to build your GCC profile, securely upload your PDF/DOCX CV, track applications, save jobs, and configure job alerts."}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <LinkButton href="/login" variant="primary" size="md">
              Sign In / Register Candidate Account
            </LinkButton>
            <LinkButton href="/tools/cv-builder" variant="outline" size="md">
              Use Free Local CV Builder (No Login)
            </LinkButton>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-hairline/15 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
            — Candidate Dashboard
          </p>
          <h1 className="mt-1.5 text-3xl font-semibold text-sand-ink dark:text-sand">
            {data.user.fullName}
          </h1>
          <p className="mt-1 text-xs text-ink-muted">{data.user.email}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <LinkButton href="/jobs" variant="primary" size="sm">
            Browse GCC Jobs
          </LinkButton>
          <LinkButton href="/tools/cv-builder" variant="outline" size="sm">
            Build ATS CV (PDF)
          </LinkButton>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {(
          [
            { id: "profile", label: "Profile & Skills", icon: User },
            { id: "cv", label: "CV & Photo", icon: FileText },
            { id: "saved", label: `Saved Jobs (${data.savedJobs.length})`, icon: Bookmark },
            { id: "applications", label: `Applications (${data.applications.length})`, icon: Briefcase },
            { id: "alerts", label: `Job Alerts (${data.alerts.length})`, icon: Bell },
            { id: "settings", label: "Privacy & Settings", icon: ShieldAlert },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id);
                setNotice(null);
                setErrorMsg(null);
              }}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
                tab === item.id
                  ? "border-maroon bg-maroon text-white shadow-sm"
                  : "border-maroon/25 bg-maroon-light/70 text-maroon hover:border-maroon hover:bg-maroon hover:text-white dark:border-maroon-soft/35 dark:bg-maroon/20 dark:text-[#F9D6DD]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {item.label}
            </button>
          );
        })}
      </div>

      {notice ? (
        <div role="status" className="mt-5 flex items-center gap-2 rounded-md border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-xs text-ink">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
          <span>{notice}</span>
        </div>
      ) : null}

      {errorMsg ? (
        <div role="alert" className="mt-5 rounded-md border border-red-500/35 bg-red-500/10 px-4 py-3 text-xs text-red-500 dark:text-red-400">
          {errorMsg}
        </div>
      ) : null}

      <div className="mt-6">
        {tab === "profile" ? (
          <form onSubmit={handleSaveProfile} className="space-y-6 rounded-md border border-hairline/20 bg-surface p-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-ink">Professional Headline</label>
                <input
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  placeholder="e.g. NEBOSH IGC Certified Senior HSE Officer"
                  className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-ink">Phone (WhatsApp / Mobile)</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+971 50 000 0000"
                  className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-ink">Target / Current GCC Country</label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                >
                  {GCC_COUNTRIES.map((c) => (
                    <option key={c.code} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-ink">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Dubai, Riyadh, Doha..."
                  className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-ink">Nationality</label>
                <input
                  type="text"
                  value={nationality}
                  onChange={(e) => setNationality(e.target.value)}
                  className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-ink">GCC Visa Status</label>
                <input
                  type="text"
                  value={visaStatus}
                  onChange={(e) => setVisaStatus(e.target.value)}
                  placeholder="Employment Visa / Transferable Iqama / Visit Visa"
                  className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-ink">Total Years of Experience</label>
                <input
                  type="number"
                  min={0}
                  max={60}
                  value={experienceYears}
                  onChange={(e) => setExperienceYears(Number(e.target.value))}
                  className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-ink">Skills (comma-separated)</label>
                <input
                  type="text"
                  value={skillsText}
                  onChange={(e) => setSkillsText(e.target.value)}
                  placeholder="NEBOSH IGC, Permit to Work, ISO 45001, Risk Assessment"
                  className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-ink">Professional Summary</label>
              <textarea
                rows={4}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Summarize your GCC site safety, engineering, or sector experience..."
                className="mt-1 w-full rounded border border-hairline/25 bg-canvas p-3 text-sm text-ink"
              />
            </div>

            {/* Work Experience */}
            <div className="border-t border-hairline/15 pt-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-ink">Work Experience</h2>
                <button
                  type="button"
                  onClick={() =>
                    setWorkExperience((prev) => [...prev, { role: "", company: "", period: "" }])
                  }
                  className="inline-flex items-center gap-1 text-xs font-medium text-electric hover:underline"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" /> Add Experience
                </button>
              </div>
              <div className="mt-3 space-y-2.5">
                {workExperience.map((item, idx) => (
                  <div key={idx} className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    <input
                      type="text"
                      placeholder="Job Title"
                      value={item.role}
                      onChange={(e) => {
                        const next = [...workExperience];
                        next[idx] = { ...next[idx], role: e.target.value };
                        setWorkExperience(next);
                      }}
                      className="h-9 rounded border border-hairline/25 bg-canvas px-2.5 text-xs text-ink"
                    />
                    <input
                      type="text"
                      placeholder="Company"
                      value={item.company}
                      onChange={(e) => {
                        const next = [...workExperience];
                        next[idx] = { ...next[idx], company: e.target.value };
                        setWorkExperience(next);
                      }}
                      className="h-9 rounded border border-hairline/25 bg-canvas px-2.5 text-xs text-ink"
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="2022–2026"
                        value={item.period}
                        onChange={(e) => {
                          const next = [...workExperience];
                          next[idx] = { ...next[idx], period: e.target.value };
                          setWorkExperience(next);
                        }}
                        className="h-9 flex-1 rounded border border-hairline/25 bg-canvas px-2.5 text-xs text-ink"
                      />
                      <button
                        type="button"
                        onClick={() => setWorkExperience((p) => p.filter((_, i) => i !== idx))}
                        aria-label="Remove experience"
                        className="rounded border border-hairline/20 px-2 text-ink-subtle hover:text-red-500"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Certifications */}
            <div className="grid grid-cols-1 gap-6 border-t border-hairline/15 pt-4 md:grid-cols-2">
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-ink">Education</h2>
                  <button
                    type="button"
                    onClick={() =>
                      setEducation((prev) => [...prev, { degree: "", institution: "", year: "" }])
                    }
                    className="inline-flex items-center gap-1 text-xs font-medium text-electric hover:underline"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" /> Add Education
                  </button>
                </div>
                <div className="mt-2.5 space-y-2">
                  {education.map((ed, idx) => (
                    <div key={idx} className="grid grid-cols-3 gap-2">
                      <input
                        type="text"
                        placeholder="Degree"
                        value={ed.degree}
                        onChange={(e) => {
                          const next = [...education];
                          next[idx] = { ...next[idx], degree: e.target.value };
                          setEducation(next);
                        }}
                        className="h-9 rounded border border-hairline/25 bg-canvas px-2 text-xs text-ink"
                      />
                      <input
                        type="text"
                        placeholder="Institution"
                        value={ed.institution}
                        onChange={(e) => {
                          const next = [...education];
                          next[idx] = { ...next[idx], institution: e.target.value };
                          setEducation(next);
                        }}
                        className="h-9 rounded border border-hairline/25 bg-canvas px-2 text-xs text-ink"
                      />
                      <input
                        type="text"
                        placeholder="Year"
                        value={ed.year}
                        onChange={(e) => {
                          const next = [...education];
                          next[idx] = { ...next[idx], year: e.target.value };
                          setEducation(next);
                        }}
                        className="h-9 rounded border border-hairline/25 bg-canvas px-2 text-xs text-ink"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-ink">Certifications</h2>
                  <button
                    type="button"
                    onClick={() =>
                      setCertifications((prev) => [...prev, { name: "", issuer: "", year: "" }])
                    }
                    className="inline-flex items-center gap-1 text-xs font-medium text-electric hover:underline"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" /> Add Certification
                  </button>
                </div>
                <div className="mt-2.5 space-y-2">
                  {certifications.map((cert, idx) => (
                    <div key={idx} className="grid grid-cols-3 gap-2">
                      <input
                        type="text"
                        placeholder="e.g. NEBOSH IGC"
                        value={cert.name}
                        onChange={(e) => {
                          const next = [...certifications];
                          next[idx] = { ...next[idx], name: e.target.value };
                          setCertifications(next);
                        }}
                        className="h-9 rounded border border-hairline/25 bg-canvas px-2 text-xs text-ink"
                      />
                      <input
                        type="text"
                        placeholder="Awarding Body"
                        value={cert.issuer}
                        onChange={(e) => {
                          const next = [...certifications];
                          next[idx] = { ...next[idx], issuer: e.target.value };
                          setCertifications(next);
                        }}
                        className="h-9 rounded border border-hairline/25 bg-canvas px-2 text-xs text-ink"
                      />
                      <input
                        type="text"
                        placeholder="Year"
                        value={cert.year}
                        onChange={(e) => {
                          const next = [...certifications];
                          next[idx] = { ...next[idx], year: e.target.value };
                          setCertifications(next);
                        }}
                        className="h-9 rounded border border-hairline/25 bg-canvas px-2 text-xs text-ink"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <Button type="submit" variant="primary" size="md" disabled={saving}>
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Saving...
                </>
              ) : (
                "Save Candidate Profile"
              )}
            </Button>
          </form>
        ) : null}

        {tab === "cv" ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-md border border-hairline/20 bg-surface p-6">
              <h2 className="text-lg font-semibold text-ink">Upload CV / Resume</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                Accepted formats: PDF or DOCX up to 5 MB. Files are validated by binary signature and stored in a private Supabase bucket accessible only to you and employers you apply to.
              </p>
              {data.profile?.cv_filename ? (
                <p className="mt-3 rounded border border-hairline/15 bg-canvas px-3 py-2 font-mono text-xs text-ink">
                  Current CV: {data.profile.cv_filename}
                </p>
              ) : null}
              <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-md bg-electric px-4 py-2.5 text-xs font-semibold text-white hover:bg-electric-hover">
                <Upload className="h-4 w-4" aria-hidden="true" />
                <span>Choose PDF or DOCX CV</span>
                <input
                  type="file"
                  accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  className="sr-only"
                  onChange={(e) => handleFileUpload("cv", e.target.files?.[0] ?? null)}
                />
              </label>
            </div>

            <div className="rounded-md border border-hairline/20 bg-surface p-6">
              <h2 className="text-lg font-semibold text-ink">Profile Photo</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                Accepted formats: JPG, PNG, or WebP up to 2 MB.
              </p>
              <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-md border border-hairline/25 bg-canvas px-4 py-2.5 text-xs font-semibold text-ink hover:border-electric">
                <Upload className="h-4 w-4" aria-hidden="true" />
                <span>Upload Profile Photo</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                  onChange={(e) => handleFileUpload("avatar", e.target.files?.[0] ?? null)}
                />
              </label>
            </div>
          </div>
        ) : null}

        {tab === "saved" ? (
          data.savedJobs.length === 0 ? (
            <EmptyState
              title="No saved jobs yet"
              description="Bookmark roles from any GCC job detail page to track them here."
              action={<LinkButton href="/jobs" variant="primary" size="md">Browse GCC Jobs</LinkButton>}
            />
          ) : (
            <div className="space-y-3">
              {data.savedJobs.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-hairline/20 bg-surface p-4"
                >
                  <div>
                    <Link href={`/jobs/${item.job_slug}`} className="font-semibold text-ink hover:text-electric">
                      {item.job_title}
                    </Link>
                    <p className="text-xs text-ink-muted">
                      {item.company_name} {item.location ? `· ${item.location}` : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <LinkButton href={`/jobs/${item.job_slug}`} variant="outline" size="sm">
                      View Role
                    </LinkButton>
                    <button
                      type="button"
                      onClick={() => handleRemoveSaved(item.job_slug)}
                      className="rounded border border-hairline/20 px-2.5 py-1.5 text-xs text-ink-subtle hover:text-red-500"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : null}

        {tab === "applications" ? (
          data.applications.length === 0 ? (
            <EmptyState
              title="No submitted applications yet"
              description="Applications submitted through Gulf Opportunities appear here with real-time status updates."
              action={<LinkButton href="/jobs" variant="primary" size="md">Explore Open Roles</LinkButton>}
            />
          ) : (
            <div className="space-y-3">
              {data.applications.map((app) => (
                <div
                  key={app.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-hairline/20 bg-surface p-4"
                >
                  <div>
                    <Link href={`/jobs/${app.job_slug}`} className="font-semibold text-ink hover:text-electric">
                      {app.job_title}
                    </Link>
                    <p className="text-xs text-ink-muted">
                      {app.company_name} · Applied {app.created_at.slice(0, 10)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="rounded border border-hairline/20 bg-canvas px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-ink">
                      {app.status.replace("_", " ")}
                    </span>
                    {app.status !== "withdrawn" ? (
                      <button
                        type="button"
                        onClick={() => handleWithdrawApp(app.id)}
                        className="text-xs text-ink-subtle hover:text-red-500"
                      >
                        Withdraw
                      </button>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          )
        ) : null}

        {tab === "alerts" ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleCreateAlert}
              className="space-y-4 rounded-md border border-hairline/20 bg-surface p-6 lg:col-span-5"
            >
              <h2 className="text-lg font-semibold text-ink">Create GCC Job Alert</h2>
              <div>
                <label className="block text-xs font-medium text-ink">Keyword</label>
                <input
                  type="text"
                  value={alertKeyword}
                  onChange={(e) => setAlertKeyword(e.target.value)}
                  placeholder="e.g. NEBOSH, Civil Engineer, ICU Nurse"
                  className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-ink">Country</label>
                <select
                  value={alertCountry}
                  onChange={(e) => setAlertCountry(e.target.value)}
                  className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                >
                  <option value="">All 6 GCC Countries</option>
                  {GCC_COUNTRIES.map((c) => (
                    <option key={c.code} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-ink">Sector</label>
                <select
                  value={alertCategory}
                  onChange={(e) => setAlertCategory(e.target.value)}
                  className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                >
                  <option value="">All 15 Sectors</option>
                  {JOB_CATEGORIES.map((cat) => (
                    <option key={cat.slug} value={cat.slug}>{cat.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-ink">Frequency</label>
                <select
                  value={alertFrequency}
                  onChange={(e) => setAlertFrequency(e.target.value as "daily" | "weekly")}
                  className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                >
                  <option value="weekly">Weekly digest</option>
                  <option value="daily">Daily alerts</option>
                </select>
              </div>
              <Button type="submit" variant="primary" size="md" className="w-full">
                Save Job Alert
              </Button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {data.alerts.length === 0 ? (
                <EmptyState
                  title="No active job alerts"
                  description="Create targeted alerts by country, sector, or certification keyword."
                />
              ) : (
                data.alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="flex items-center justify-between rounded-md border border-hairline/20 bg-surface p-4"
                  >
                    <div className="text-sm">
                      <p className="font-semibold text-ink">
                        {alert.keyword || "All Roles"} · {alert.country || "All GCC"}
                      </p>
                      <p className="text-xs text-ink-subtle">
                        {alert.category || "All sectors"} · {alert.frequency}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteAlert(alert.id)}
                      className="rounded border border-hairline/20 px-2.5 py-1 text-xs text-ink-subtle hover:text-red-500"
                    >
                      Delete
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        ) : null}

        {tab === "settings" ? (
          <div className="space-y-4 rounded-md border border-hairline/20 bg-surface p-6">
            <h2 className="text-lg font-semibold text-ink">Account Privacy &amp; Data Controls</h2>
            <p className="text-xs leading-relaxed text-ink-muted">
              You can export a full JSON copy of your profile, saved jobs, applications, and alerts at any time, or request permanent account deletion.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="/api/account/export"
                className="inline-flex items-center gap-2 rounded-md border border-hairline/25 bg-canvas px-4 py-2 text-xs font-semibold text-ink hover:border-electric"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Export My Personal Data (JSON)
              </a>
              <button
                type="button"
                onClick={handleDeleteAccount}
                className="inline-flex items-center gap-2 rounded-md border border-red-500/35 bg-red-500/10 px-4 py-2 text-xs font-semibold text-red-500 hover:bg-red-500/20"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                Request Account Deletion
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
