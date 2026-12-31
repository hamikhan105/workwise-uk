"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Bookmark,
  Check,
  ExternalLink,
  Flag,
  Loader2,
  Send,
  Share2,
  X,
} from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { Button } from "@/components/ui/button";

interface JobDetailActionsProps {
  jobId: string;
  jobSlug: string;
  jobTitle: string;
  companyName: string;
  location: string;
  applyUrl: string;
  isSample?: boolean;
  isExpired?: boolean;
}

export function JobDetailActions({
  jobId,
  jobSlug,
  jobTitle,
  companyName,
  location,
  applyUrl,
  isSample = false,
  isExpired = false,
}: JobDetailActionsProps) {
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [applyOpen, setApplyOpen] = useState(false);
  const [coverNote, setCoverNote] = useState("");
  const [applying, setApplying] = useState(false);
  const [applyMsg, setApplyMsg] = useState<string | null>(null);

  const [reportOpen, setReportOpen] = useState(false);
  const [reason, setReason] = useState("scam_fee");
  const [details, setDetails] = useState("");
  const [reporterEmail, setReporterEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [reportResult, setReportResult] = useState<string | null>(null);

  const handleApplyClick = () => {
    trackEvent("apply_click", {
      entityType: "job",
      entityId: jobId,
      metadata: { slug: jobSlug },
    });
  };

  const handleSaveJob = async () => {
    setSaving(true);
    setSavedMsg(null);
    try {
      const res = await fetch("/api/candidate/saved-jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobSlug, jobTitle, companyName, location }),
      });
      const json = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok || !json.ok) {
        setSavedMsg(json.error || "Sign in as a Candidate to save jobs.");
        return;
      }
      setSavedMsg(json.message || "Saved to your Candidate Dashboard.");
    } catch {
      setSavedMsg("Network error while saving job.");
    } finally {
      setSaving(false);
    }
  };

  const handlePlatformApply = async (e: React.FormEvent) => {
    e.preventDefault();
    setApplying(true);
    setApplyMsg(null);
    try {
      const res = await fetch("/api/candidate/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobSlug, jobTitle, companyName, coverNote }),
      });
      const json = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok || !json.ok) {
        setApplyMsg(json.error || "Sign in as a Candidate to track applications.");
        return;
      }
      setApplyMsg(json.message || "Application recorded.");
      setCoverNote("");
    } catch {
      setApplyMsg("Network error submitting application.");
    } finally {
      setApplying(false);
    }
  };

  const handleShare = async () => {
    const shareUrl = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (navigator.share) {
        await navigator.share({ title: jobTitle, url: shareUrl });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      // Ignore canceled share sheets
    }
  };

  const handleReportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setReportResult(null);
    try {
      const res = await fetch("/api/jobs/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobSlug, reason, details, reporterEmail }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok || !data.ok) {
        setReportResult(data.error ?? "Could not submit report.");
      } else {
        setReportResult(data.message ?? "Report submitted to moderation.");
        setDetails("");
      }
    } catch {
      setReportResult("Network error submitting report.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-3">
      {isExpired ? (
        <p className="rounded border border-amber-500/35 bg-amber-500/10 p-3 text-xs text-ink-muted">
          This vacancy has expired. Applications are closed.
        </p>
      ) : isSample ? (
        <p className="rounded border border-amber-500/35 bg-amber-500/10 p-3 text-xs text-ink-muted">
          This is a clearly labeled layout preview listing. External apply links activate for live employer-approved vacancies.
        </p>
      ) : (
        <a
          href={applyUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleApplyClick}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-electric px-4 text-sm font-semibold text-white transition-colors hover:bg-electric-hover"
        >
          <span>Apply on Official Employer Portal</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      )}

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={handleSaveJob}
          disabled={saving}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-md border border-hairline/25 bg-canvas px-3 text-xs font-medium text-ink hover:border-electric hover:text-electric"
        >
          <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
          {saving ? "Saving..." : "Save Job"}
        </button>

        <button
          type="button"
          onClick={() => setApplyOpen((prev) => !prev)}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-md border border-hairline/25 bg-canvas px-3 text-xs font-medium text-ink hover:border-electric hover:text-electric"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          Apply / Track
        </button>
      </div>

      {savedMsg ? (
        <p role="status" className="text-xs text-ink-muted">
          {savedMsg}{" "}
          {savedMsg.toLowerCase().includes("sign in") ||
          savedMsg.toLowerCase().includes("authentication") ? (
            <Link href="/login" className="text-electric underline">
              Sign in →
            </Link>
          ) : null}
        </p>
      ) : null}

      {applyOpen ? (
        <form
          onSubmit={handlePlatformApply}
          className="space-y-3 rounded-md border border-hairline/20 bg-canvas p-4"
        >
          <p className="text-xs font-semibold text-ink">
            Apply with your Gulf Opportunities Candidate Profile
          </p>
          <textarea
            rows={3}
            value={coverNote}
            onChange={(e) => setCoverNote(e.target.value)}
            placeholder="Brief note highlighting your GCC experience, visa status, and certifications..."
            className="w-full rounded border border-hairline/25 bg-surface p-2 text-xs text-ink"
          />
          <Button type="submit" variant="primary" size="sm" disabled={applying} className="w-full">
            {applying ? "Submitting..." : "Submit Application"}
          </Button>
          {applyMsg ? (
            <p role="status" className="text-xs text-ink-muted">
              {applyMsg}{" "}
              {applyMsg.toLowerCase().includes("authentication") ||
              applyMsg.toLowerCase().includes("sign in") ? (
                <Link href="/login" className="text-electric underline">
                  Sign in →
                </Link>
              ) : null}
            </p>
          ) : null}
        </form>
      ) : null}

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={handleShare}
          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md border border-hairline/20 bg-canvas px-3 text-xs text-ink-muted hover:text-ink"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
              Share
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => setReportOpen((prev) => !prev)}
          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md border border-hairline/20 bg-canvas px-3 text-xs text-ink-muted hover:border-red-500/40 hover:text-red-500"
        >
          <Flag className="h-3.5 w-3.5" aria-hidden="true" />
          Report Job
        </button>
      </div>

      {reportOpen ? (
        <form
          onSubmit={handleReportSubmit}
          className="space-y-3 rounded-md border border-hairline/20 bg-canvas p-4"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-ink">Report Suspicious / Expired Job</p>
            <button
              type="button"
              onClick={() => setReportOpen(false)}
              aria-label="Close report form"
              className="text-ink-subtle hover:text-ink"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <div>
            <label htmlFor="report-reason" className="block text-xs text-ink-muted">
              Reason
            </label>
            <select
              id="report-reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="mt-1 h-9 w-full rounded border border-hairline/25 bg-surface px-2 text-xs text-ink"
            >
              <option value="scam_fee">Asked for applicant / visa fee (Scam)</option>
              <option value="expired">Job is expired / closed</option>
              <option value="duplicate">Duplicate listing</option>
              <option value="misleading">Misleading salary or details</option>
              <option value="other">Other issue</option>
            </select>
          </div>

          <div>
            <label htmlFor="report-details" className="block text-xs text-ink-muted">
              Details
            </label>
            <textarea
              id="report-details"
              rows={3}
              required
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Briefly describe what happened..."
              className="mt-1 w-full rounded border border-hairline/25 bg-surface p-2 text-xs text-ink"
            />
          </div>

          <div>
            <label htmlFor="report-email" className="block text-xs text-ink-muted">
              Your email (optional)
            </label>
            <input
              id="report-email"
              type="email"
              value={reporterEmail}
              onChange={(e) => setReporterEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1 h-9 w-full rounded border border-hairline/25 bg-surface px-2.5 text-xs text-ink"
            />
          </div>

          <Button type="submit" variant="primary" size="sm" disabled={submitting} className="w-full">
            {submitting ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                Sending report...
              </>
            ) : (
              "Submit Report"
            )}
          </Button>

          {reportResult ? (
            <p role="status" className="text-xs text-ink-muted">
              {reportResult}
            </p>
          ) : null}
        </form>
      ) : null}
    </div>
  );
}
