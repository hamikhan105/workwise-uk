"use client";

import React, { useState } from "react";
import {
  Check,
  ExternalLink,
  Flag,
  Loader2,
  Share2,
  X,
} from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { Button } from "@/components/ui/button";

interface JobDetailActionsProps {
  jobId: string;
  jobSlug: string;
  jobTitle: string;
  applyUrl: string;
}

export function JobDetailActions({
  jobId,
  jobSlug,
  jobTitle,
  applyUrl,
}: JobDetailActionsProps) {
  const [copied, setCopied] = useState(false);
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
        body: JSON.stringify({
          jobId,
          jobSlug,
          reason,
          details,
          reporterEmail,
        }),
      });
      const json = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok || !json.ok) {
        setReportResult(json.error ?? "Could not submit report.");
      } else {
        setReportResult(json.message ?? "Report received. Our moderation team will inspect this listing.");
        setDetails("");
      }
    } catch {
      setReportResult("Network error submitting report. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-3">
      <a
        href={applyUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleApplyClick}
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md border border-electric bg-electric px-5 text-sm font-semibold text-white shadow-electric-glow transition-colors hover:bg-electric-hover"
      >
        Apply on Employer Site
        <ExternalLink className="h-4 w-4" aria-hidden="true" />
      </a>

      <div className="grid grid-cols-2 gap-2.5">
        <Button type="button" variant="outline" size="md" onClick={handleShare}>
          {copied ? (
            <>
              <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
              Link Copied
            </>
          ) : (
            <>
              <Share2 className="h-4 w-4" aria-hidden="true" />
              Share Job
            </>
          )}
        </Button>

        <Button
          type="button"
          variant="outline"
          size="md"
          onClick={() => {
            setReportOpen((prev) => !prev);
            setReportResult(null);
          }}
        >
          <Flag className="h-4 w-4" aria-hidden="true" />
          Report Listing
        </Button>
      </div>

      {reportOpen ? (
        <form
          onSubmit={handleReportSubmit}
          className="mt-3 space-y-3 rounded-md border border-hairline/25 bg-canvas p-4"
        >
          <div className="flex items-center justify-between">
            <p className="font-mono text-xs uppercase tracking-wider text-ink">
              Report Suspicious or Expired Job
            </p>
            <button
              type="button"
              onClick={() => setReportOpen(false)}
              aria-label="Close report form"
              className="text-ink-subtle hover:text-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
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
              className="mt-1 h-9 w-full rounded border border-hairline/25 bg-surface px-2.5 text-xs text-ink"
            >
              <option value="scam_fee">Asking applicant for money / visa fee</option>
              <option value="expired">Job is expired or closed</option>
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
