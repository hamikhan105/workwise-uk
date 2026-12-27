"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  BarChart3,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  FileDown,
  Lock,
  Pencil,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Upload,
  Users,
} from "lucide-react";
import { GCC_COUNTRIES } from "@/config/site";
import { Button, LinkButton } from "@/components/ui/button";
import { EmptyState, LoadingState } from "@/components/ui/states";

type EmployerTab = "overview" | "company" | "jobs" | "applications";

interface EmployerDashboardData {
  company: {
    id: string;
    name: string;
    website?: string | null;
    country?: string | null;
    city?: string | null;
    industry?: string | null;
    company_size?: string | null;
    description?: string | null;
    corporate_email?: string | null;
    is_verified: boolean;
    verification_status: "unverified" | "pending" | "verified" | "rejected";
    trade_license_ref?: string | null;
  } | null;
  jobs: Array<{
    id: string;
    slug: string;
    title: string;
    country: string;
    city: string;
    status: string;
    expires_at: string;
  }>;
  applications: Array<{
    id: string;
    job_title: string;
    candidate_name: string;
    candidate_email: string;
    cover_note?: string | null;
    cv_filename?: string | null;
    status: string;
    created_at: string;
  }>;
  analytics: {
    totalJobs: number;
    activeJobs: number;
    pendingJobs: number;
    totalApplications: number;
    shortlistedCount: number;
  };
}

export default function EmployerDashboardPage() {
  const [tab, setTab] = useState<EmployerTab>("overview");
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [data, setData] = useState<EmployerDashboardData | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Company profile form
  const [name, setName] = useState("");
  const [website, setWebsite] = useState("");
  const [country, setCountry] = useState("UAE");
  const [city, setCity] = useState("");
  const [industry, setIndustry] = useState("");
  const [companySize, setCompanySize] = useState("");
  const [description, setDescription] = useState("");
  const [corporateEmail, setCorporateEmail] = useState("");

  // Verification form
  const [tradeLicenseRef, setTradeLicenseRef] = useState("");
  const [verifNotes, setVerifNotes] = useState("");

  // Inline Job Editor
  const [editingJobId, setEditingJobId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editCity, setEditCity] = useState("");
  const [editExpiresAt, setEditExpiresAt] = useState("");

  const loadPortal = useCallback(async () => {
    setLoading(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/employer/dashboard", { cache: "no-store" });
      const json = (await res.json()) as EmployerDashboardData & { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setAuthError(json.error || "Sign in with an Employer account to access the Employer Portal.");
        setData(null);
        return;
      }
      setData(json);
      if (json.company) {
        setName(json.company.name || "");
        setWebsite(json.company.website || "");
        setCountry(json.company.country || "UAE");
        setCity(json.company.city || "");
        setIndustry(json.company.industry || "");
        setCompanySize(json.company.company_size || "");
        setDescription(json.company.description || "");
        setCorporateEmail(json.company.corporate_email || "");
        setTradeLicenseRef(json.company.trade_license_ref || "");
      }
    } catch {
      setAuthError("Unable to load Employer Portal.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPortal();
  }, [loadPortal]);

  const handleSaveCompany = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    setErrorMsg(null);
    const res = await fetch("/api/employer/dashboard", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        website,
        country,
        city,
        industry,
        company_size: companySize,
        description,
        corporate_email: corporateEmail,
      }),
    });
    const json = (await res.json()) as { ok?: boolean; error?: string; message?: string };
    if (!res.ok || !json.ok) {
      setErrorMsg(json.error || "Failed to update company profile.");
      return;
    }
    setNotice(json.message || "Company profile saved.");
    await loadPortal();
  };

  const handleRequestVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    setErrorMsg(null);
    const res = await fetch("/api/employer/dashboard", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "request_verification",
        tradeLicenseRef,
        corporateEmail,
        notes: verifNotes,
      }),
    });
    const json = (await res.json()) as { ok?: boolean; error?: string; message?: string };
    if (!res.ok || !json.ok) {
      setErrorMsg(json.error || "Could not submit verification request.");
      return;
    }
    setNotice(json.message || "Verification request submitted.");
    await loadPortal();
  };

  const handleLogoUpload = async (file: File | null) => {
    if (!file) return;
    setNotice(null);
    setErrorMsg(null);
    const fd = new FormData();
    fd.append("kind", "company_logo");
    fd.append("file", file);
    const res = await fetch("/api/uploads", { method: "POST", body: fd });
    const json = (await res.json()) as { ok?: boolean; error?: string };
    if (!res.ok || !json.ok) {
      setErrorMsg(json.error || "Logo upload failed.");
      return;
    }
    setNotice("Company logo uploaded.");
    await loadPortal();
  };

  const handleAppStatus = async (applicationId: string, status: string) => {
    await fetch("/api/employer/dashboard", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "update_application", applicationId, status }),
    });
    await loadPortal();
  };

  const handleExpireJob = async (jobId: string) => {
    await fetch("/api/employer/dashboard", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "expire_job", jobId }),
    });
    await loadPortal();
  };

  const handleDeleteJob = async (jobId: string) => {
    if (!window.confirm("Delete this job listing permanently?")) return;
    await fetch(`/api/employer/dashboard?jobId=${encodeURIComponent(jobId)}`, {
      method: "DELETE",
    });
    await loadPortal();
  };

  const handleSaveJobEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingJobId) return;
    setNotice(null);
    setErrorMsg(null);
    const res = await fetch("/api/employer/dashboard", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "update_job",
        jobId: editingJobId,
        title: editTitle,
        city: editCity,
        expiresAt: editExpiresAt,
      }),
    });
    const json = (await res.json()) as { ok?: boolean; error?: string };
    if (!res.ok || !json.ok) {
      setErrorMsg(json.error || "Could not update job.");
      return;
    }
    setEditingJobId(null);
    setNotice("Job listing updated.");
    await loadPortal();
  };

  const handleViewCv = async (applicationId: string) => {
    setErrorMsg(null);
    try {
      const res = await fetch(`/api/employer/cv/${encodeURIComponent(applicationId)}`, {
        cache: "no-store",
      });
      const json = (await res.json()) as { ok?: boolean; signedUrl?: string; error?: string };
      if (!res.ok || !json.ok || !json.signedUrl) {
        setErrorMsg(json.error || "Unable to open candidate CV.");
        return;
      }
      window.open(json.signedUrl, "_blank", "noopener,noreferrer");
    } catch {
      setErrorMsg("Network error requesting signed CV link.");
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <LoadingState label="Loading Employer Portal..." rows={4} />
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
          <h1 className="mt-4 text-2xl font-semibold text-ink">Employer Account Required</h1>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ink-muted">
            {authError ||
              "Register or sign in as an Employer to manage your company profile, complete trade license verification, publish GCC roles, and review applicants."}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <LinkButton href="/login" variant="primary" size="md">
              Sign In / Register Employer Account
            </LinkButton>
            <LinkButton href="/post-a-job" variant="outline" size="md">
              Submit a Single Job Listing
            </LinkButton>
          </div>
        </div>
      </div>
    );
  }

  const verified = Boolean(data.company?.is_verified);
  const verifStatus = data.company?.verification_status ?? "unverified";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-hairline/15 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
            — Employer Recruitment Portal
          </p>
          <div className="mt-1.5 flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-semibold text-sand-ink dark:text-sand">
              {data.company?.name || "Your Company Workspace"}
            </h1>
            {verified ? (
              <span className="inline-flex items-center gap-1 rounded border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-emerald-500">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Verified Employer
              </span>
            ) : verifStatus === "pending" ? (
              <span className="inline-flex items-center gap-1 rounded border border-amber-500/35 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-amber-500">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                Verification Pending Review
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded border border-hairline/25 bg-canvas px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                Unverified Employer
              </span>
            )}
          </div>
        </div>
        <LinkButton href="/post-a-job" variant="primary" size="md">
          Post a New GCC Job
        </LinkButton>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {(
          [
            { id: "overview", label: "Analytics & Overview", icon: BarChart3 },
            { id: "company", label: "Company & Verification", icon: Building2 },
            { id: "jobs", label: `My Jobs (${data.jobs.length})`, icon: Briefcase },
            { id: "applications", label: `Applications (${data.applications.length})`, icon: Users },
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
        {tab === "overview" ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
            {[
              { label: "Total Jobs", value: data.analytics.totalJobs },
              { label: "Active Approved", value: data.analytics.activeJobs },
              { label: "Pending Review", value: data.analytics.pendingJobs },
              { label: "Applications", value: data.analytics.totalApplications },
              { label: "Shortlisted", value: data.analytics.shortlistedCount },
            ].map((stat) => (
              <div key={stat.label} className="rounded-md border border-hairline/20 bg-surface p-5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                  {stat.label}
                </p>
                <p className="mt-2 font-mono text-2xl font-semibold text-ink">{stat.value}</p>
              </div>
            ))}
          </div>
        ) : null}

        {tab === "company" ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleSaveCompany}
              className="space-y-4 rounded-md border border-hairline/20 bg-surface p-6 lg:col-span-7"
            >
              <h2 className="text-lg font-semibold text-ink">Company Profile</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-ink">Company Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-ink">Official Website (https://)</label>
                  <input
                    type="url"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://company.com"
                    className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-ink">Headquarters Country</label>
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
                    className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-ink">Primary Industry</label>
                  <input
                    type="text"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    placeholder="Energy, EPC Construction, Healthcare..."
                    className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-ink">Company Size</label>
                  <input
                    type="text"
                    value={companySize}
                    onChange={(e) => setCompanySize(e.target.value)}
                    placeholder="50–250 employees"
                    className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-ink">Company Overview</label>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="mt-1 w-full rounded border border-hairline/25 bg-canvas p-3 text-sm text-ink"
                />
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button type="submit" variant="primary" size="md">
                  Save Company Profile
                </Button>
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-hairline/25 bg-canvas px-3.5 py-2 text-xs font-medium text-ink hover:border-electric">
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  Upload Company Logo
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="sr-only"
                    onChange={(e) => handleLogoUpload(e.target.files?.[0] ?? null)}
                  />
                </label>
              </div>
            </form>

            <form
              onSubmit={handleRequestVerification}
              className="space-y-4 rounded-md border border-hairline/20 bg-surface p-6 lg:col-span-5"
            >
              <h2 className="text-lg font-semibold text-ink">Employer Verification Workflow</h2>
              <p className="text-xs leading-relaxed text-ink-muted">
                We never mark any employer as Verified until our compliance team validates your GCC commercial registration / trade license and corporate email domain.
              </p>
              <div>
                <label className="block text-xs font-medium text-ink">
                  Commercial Registration / Trade License Number *
                </label>
                <input
                  type="text"
                  required
                  value={tradeLicenseRef}
                  onChange={(e) => setTradeLicenseRef(e.target.value)}
                  placeholder="e.g. DED-CN-1234567 / CR-1010XXXXXX"
                  className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-ink">Corporate Domain Email *</label>
                <input
                  type="email"
                  required
                  value={corporateEmail}
                  onChange={(e) => setCorporateEmail(e.target.value)}
                  placeholder="hr@yourcompany.ae"
                  className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-ink">Compliance Notes</label>
                <textarea
                  rows={3}
                  value={verifNotes}
                  onChange={(e) => setVerifNotes(e.target.value)}
                  placeholder="Optional reference details for manual verification..."
                  className="mt-1 w-full rounded border border-hairline/25 bg-canvas p-2.5 text-xs text-ink"
                />
              </div>
              <Button type="submit" variant="primary" size="md" className="w-full" disabled={verified}>
                {verified ? "Employer Verified" : "Submit for Verification Review"}
              </Button>
            </form>
          </div>
        ) : null}

        {tab === "jobs" ? (
          data.jobs.length === 0 ? (
            <EmptyState
              title="No jobs posted yet"
              description="Submit your first GCC vacancy. Every listing undergoes moderation and zero-applicant-fee checks before going live."
              action={<LinkButton href="/post-a-job" variant="primary" size="md">Post a Job</LinkButton>}
            />
          ) : (
            <div className="space-y-3">
              {data.jobs.map((job) => (
                <div
                  key={job.id}
                  className="rounded-md border border-hairline/20 bg-surface p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <Link href={`/jobs/${job.slug}`} className="font-semibold text-ink hover:text-electric">
                        {job.title}
                      </Link>
                      <p className="text-xs text-ink-muted">
                        {job.city}, {job.country} · Expires {job.expires_at.slice(0, 10)}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded border border-hairline/20 bg-canvas px-2 py-0.5 font-mono text-[10px] uppercase text-ink">
                        {job.status}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingJobId(job.id);
                          setEditTitle(job.title);
                          setEditCity(job.city);
                          setEditExpiresAt(job.expires_at.slice(0, 10));
                        }}
                        className="inline-flex items-center gap-1 rounded border border-hairline/25 px-2.5 py-1 text-xs text-ink-muted hover:text-ink"
                      >
                        <Pencil className="h-3 w-3" aria-hidden="true" /> Edit
                      </button>
                      {job.status !== "expired" ? (
                        <button
                          type="button"
                          onClick={() => handleExpireJob(job.id)}
                          className="rounded border border-hairline/25 px-2.5 py-1 text-xs text-ink-muted hover:text-ink"
                        >
                          Close / Expire
                        </button>
                      ) : null}
                      <button
                        type="button"
                        onClick={() => handleDeleteJob(job.id)}
                        aria-label="Delete job"
                        className="rounded border border-hairline/25 p-1.5 text-ink-subtle hover:text-red-500"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  {editingJobId === job.id ? (
                    <form
                      onSubmit={handleSaveJobEdit}
                      className="mt-4 grid grid-cols-1 gap-3 border-t border-hairline/15 pt-4 sm:grid-cols-4"
                    >
                      <input
                        type="text"
                        required
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        placeholder="Job Title"
                        className="h-9 rounded border border-hairline/25 bg-canvas px-2.5 text-xs text-ink sm:col-span-2"
                      />
                      <input
                        type="text"
                        required
                        value={editCity}
                        onChange={(e) => setEditCity(e.target.value)}
                        placeholder="City"
                        className="h-9 rounded border border-hairline/25 bg-canvas px-2.5 text-xs text-ink"
                      />
                      <input
                        type="date"
                        required
                        value={editExpiresAt}
                        onChange={(e) => setEditExpiresAt(e.target.value)}
                        className="h-9 rounded border border-hairline/25 bg-canvas px-2.5 text-xs text-ink"
                      />
                      <div className="flex gap-2 sm:col-span-4">
                        <Button type="submit" variant="primary" size="sm">
                          Save Changes
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setEditingJobId(null)}
                        >
                          Cancel
                        </Button>
                      </div>
                    </form>
                  ) : null}
                </div>
              ))}
            </div>
          )
        ) : null}

        {tab === "applications" ? (
          data.applications.length === 0 ? (
            <EmptyState
              title="No candidate applications yet"
              description="Applications submitted to your company's vacancies will appear here for authorized shortlisting."
            />
          ) : (
            <div className="space-y-3">
              {data.applications.map((app) => (
                <div
                  key={app.id}
                  className="flex flex-col justify-between gap-3 rounded-md border border-hairline/20 bg-surface p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-semibold text-ink">
                      {app.candidate_name}{" "}
                      <span className="text-xs font-normal text-ink-subtle">({app.candidate_email})</span>
                    </p>
                    <p className="text-xs text-ink-muted">
                      Role: {app.job_title} · Applied {app.created_at.slice(0, 10)}
                    </p>
                    {app.cover_note ? (
                      <p className="mt-1.5 text-xs text-ink-subtle">{app.cover_note}</p>
                    ) : null}
                    {app.cv_filename ? (
                      <button
                        type="button"
                        onClick={() => handleViewCv(app.id)}
                        className="mt-2 inline-flex items-center gap-1.5 rounded border border-electric/35 bg-electric/10 px-2.5 py-1 font-mono text-[11px] font-medium text-electric hover:bg-electric hover:text-white"
                      >
                        <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                        View Authorized CV ({app.cv_filename})
                      </button>
                    ) : null}
                  </div>
                  <div>
                    <label className="sr-only">Application status</label>
                    <select
                      value={app.status}
                      onChange={(e) => handleAppStatus(app.id, e.target.value)}
                      className="h-9 rounded border border-hairline/25 bg-canvas px-2.5 text-xs text-ink"
                    >
                      <option value="submitted">Submitted</option>
                      <option value="under_review">Under Review</option>
                      <option value="shortlisted">Shortlisted</option>
                      <option value="interview">Interview</option>
                      <option value="offered">Offered</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : null}
      </div>
    </div>
  );
}
