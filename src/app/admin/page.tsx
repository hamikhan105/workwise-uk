"use client";

import React, { useState } from "react";
import {
  Award,
  BarChart3,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  FileText,
  LayoutGrid,
  Mail,
  ShieldCheck,
  Trash2,
  Users,
} from "lucide-react";
import {
  DEFAULT_AD_SLOTS,
  SAMPLE_AFFILIATE_RESOURCES,
  SAMPLE_GULF_ARTICLES,
  SAMPLE_GULF_JOBS,
  type AdSlotConfig,
  type AffiliateResource,
  type GulfJob,
  type JobStatus,
} from "@/data/gulf-samples";
import { Button } from "@/components/ui/button";

type AdminTab =
  | "jobs"
  | "posts"
  | "affiliates"
  | "ads"
  | "analytics"
  | "users"
  | "messages"
  | "certificates";

const TABS: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "jobs", label: "Jobs", icon: Briefcase },
  { id: "posts", label: "Blog Posts", icon: FileText },
  { id: "affiliates", label: "Affiliate Links", icon: ExternalLink },
  { id: "ads", label: "Ad Slots", icon: LayoutGrid },
  { id: "analytics", label: "Analytics & Clicks", icon: BarChart3 },
  { id: "users", label: "Users & Roles", icon: Users },
  { id: "messages", label: "Messages & Reports", icon: Mail },
  { id: "certificates", label: "Certificates", icon: Award },
];

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>("jobs");
  const [jobs, setJobs] = useState<GulfJob[]>(SAMPLE_GULF_JOBS);
  const [posts, setPosts] = useState(
    SAMPLE_GULF_ARTICLES.map((a) => ({
      slug: a.slug,
      title: a.title,
      category: a.category,
      status: "published" as "published" | "draft",
      isSponsored: a.isSponsored,
      isSample: a.isSample,
    }))
  );
  const [affiliates, setAffiliates] = useState<AffiliateResource[]>(SAMPLE_AFFILIATE_RESOURCES);
  const [adSlots, setAdSlots] = useState<AdSlotConfig[]>(DEFAULT_AD_SLOTS);
  const [bannerMsg, setBannerMsg] = useState<string | null>(null);

  const notify = (msg: string) => {
    setBannerMsg(msg);
    setTimeout(() => setBannerMsg(null), 3500);
  };

  const updateJobStatus = (id: string, status: JobStatus) => {
    setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, status } : j)));
    notify(`Job status updated to "${status}".`);
  };

  const toggleJobFeatured = (id: string) => {
    setJobs((prev) =>
      prev.map((j) => (j.id === id ? { ...j, isFeatured: !j.isFeatured } : j))
    );
    notify("Featured placement toggled.");
  };

  const clearSampleJobs = () => {
    setJobs((prev) => prev.filter((j) => !j.isSample));
    notify("All sample jobs removed from preview state.");
  };

  const toggleAdSlot = (slotKey: string) => {
    setAdSlots((prev) =>
      prev.map((s) => (s.slotKey === slotKey ? { ...s, enabled: !s.enabled } : s))
    );
    notify(`Ad slot "${slotKey}" toggled.`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-hairline/15 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-sand-ink dark:text-sand">
            — Admin Moderation &amp; Governance Console
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Gulf Opportunities Admin
          </h1>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-ink-muted">
            Manage job moderation, blog publishing, accredited affiliate links, ad slots, click analytics, roles, messages, and Phase 3 certificates. Connect Supabase Auth + RLS (see{" "}
            <code className="rounded bg-surface px-1 py-0.5 font-mono">
              supabase/migrations/0001_initial_schema.sql
            </code>
            ) to enforce production admin authentication.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded border border-hairline/25 bg-surface px-3 py-1.5 font-mono text-[11px] text-ink-muted">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
          RLS Ready · Preview Mode
        </span>
      </div>

      {bannerMsg ? (
        <div
          role="status"
          className="mt-4 flex items-center gap-2 rounded border border-emerald-500/35 bg-emerald-500/10 px-4 py-2.5 text-xs text-ink"
        >
          <CheckCircle2 className="h-4 w-4 text-emerald-500" aria-hidden="true" />
          {bannerMsg}
        </div>
      ) : null}

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-2 border-b border-hairline/15 pb-4">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? "border-electric bg-electric text-white"
                  : "border-hairline/20 bg-surface text-ink-muted hover:text-ink"
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === "jobs" ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-ink-muted">
                {jobs.length} total listings ({jobs.filter((j) => j.status === "approved").length} approved,{" "}
                {jobs.filter((j) => j.status === "expired").length} expired)
              </p>
              <Button type="button" variant="outline" size="sm" onClick={clearSampleJobs}>
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Remove All Sample Jobs
              </Button>
            </div>

            {jobs.length === 0 ? (
              <div className="rounded-md border border-dashed border-hairline/25 p-8 text-center text-sm text-ink-subtle">
                All sample jobs cleared. Live employer submissions from Supabase will appear here.
              </div>
            ) : (
              <div className="space-y-3">
                {jobs.map((job) => (
                  <div
                    key={job.id}
                    className="flex flex-col justify-between gap-4 rounded-md border border-hairline/20 bg-surface p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-canvas px-2 py-0.5 font-mono text-[10px] uppercase text-ink-muted">
                          {job.status}
                        </span>
                        <span className="font-mono text-[10px] uppercase text-ink-subtle">
                          {job.country} · {job.city}
                        </span>
                        {job.isSample ? (
                          <span className="rounded border border-hairline/25 px-1.5 py-0.5 font-mono text-[10px] text-ink-subtle">
                            Sample
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1.5 text-sm font-semibold text-ink">{job.title}</p>
                      <p className="text-xs text-ink-subtle">
                        {job.company} · Expires {job.expiresAt.slice(0, 10)}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Button
                        type="button"
                        variant={job.status === "approved" ? "primary" : "outline"}
                        size="sm"
                        onClick={() => updateJobStatus(job.id, "approved")}
                      >
                        Approve
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => updateJobStatus(job.id, "expired")}
                      >
                        Expire
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => toggleJobFeatured(job.id)}
                      >
                        {job.isFeatured ? "Unfeature" : "Feature"}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : null}

        {activeTab === "posts" ? (
          <div className="space-y-3">
            {posts.map((post) => (
              <div
                key={post.slug}
                className="flex flex-col justify-between gap-3 rounded-md border border-hairline/20 bg-surface p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase text-ink-subtle">
                    {post.category} · {post.status} {post.isSponsored ? "· Sponsored" : ""}
                  </span>
                  <p className="mt-1 text-sm font-semibold text-ink">{post.title}</p>
                </div>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setPosts((prev) =>
                        prev.map((p) =>
                          p.slug === post.slug
                            ? { ...p, status: p.status === "published" ? "draft" : "published" }
                            : p
                        )
                      );
                      notify("Post visibility updated.");
                    }}
                  >
                    {post.status === "published" ? "Unpublish" : "Publish"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {activeTab === "affiliates" ? (
          <div className="space-y-3">
            {affiliates.map((aff) => (
              <div
                key={aff.id}
                className="flex flex-col justify-between gap-3 rounded-md border border-hairline/20 bg-surface p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-sm font-semibold text-ink">{aff.title}</p>
                  <p className="text-xs text-ink-subtle">
                    {aff.providerName} · {aff.accreditationInfo} · Clicks tracked: {aff.clicksCount}
                  </p>
                </div>
                <Button
                  type="button"
                  variant={aff.isActive ? "primary" : "outline"}
                  size="sm"
                  onClick={() => {
                    setAffiliates((prev) =>
                      prev.map((a) =>
                        a.id === aff.id ? { ...a, isActive: !a.isActive } : a
                      )
                    );
                    notify("Affiliate link status updated.");
                  }}
                >
                  {aff.isActive ? "Active" : "Disabled"}
                </Button>
              </div>
            ))}
          </div>
        ) : null}

        {activeTab === "ads" ? (
          <div className="space-y-3">
            {adSlots.map((slot) => (
              <div
                key={slot.slotKey}
                className="flex flex-col justify-between gap-3 rounded-md border border-hairline/20 bg-surface p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-sm font-semibold text-ink">{slot.label}</p>
                  <p className="text-xs text-ink-subtle">
                    Key: <code className="font-mono">{slot.slotKey}</code> · {slot.placement}
                  </p>
                </div>
                <Button
                  type="button"
                  variant={slot.enabled ? "primary" : "outline"}
                  size="sm"
                  onClick={() => toggleAdSlot(slot.slotKey)}
                >
                  {slot.enabled ? "Enabled" : "Disabled"}
                </Button>
              </div>
            ))}
          </div>
        ) : null}

        {activeTab === "analytics" ? (
          <div className="rounded-md border border-hairline/20 bg-surface p-6">
            <h2 className="text-lg font-semibold text-sand-ink dark:text-sand">
              Real Event Analytics (Zero Fake Numbers)
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Events from <code className="font-mono">/api/analytics</code> (<code className="font-mono">page_view</code>,{" "}
              <code className="font-mono">apply_click</code>, <code className="font-mono">tool_use</code>,{" "}
              <code className="font-mono">affiliate_click</code>) populate automatically once your Supabase project URL &amp; anon key are configured in{" "}
              <code className="font-mono">.env.local</code>.
            </p>
            <dl className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {["Page Visits", "Apply Clicks", "Tool Uses", "Affiliate Clicks"].map((label) => (
                <div key={label} className="rounded border border-hairline/15 bg-canvas p-4">
                  <dt className="font-mono text-[10px] uppercase text-ink-subtle">{label}</dt>
                  <dd className="mt-1 font-mono text-2xl font-semibold text-ink">0</dd>
                  <p className="mt-1 text-[11px] text-ink-subtle">Connect Supabase</p>
                </div>
              ))}
            </dl>
          </div>
        ) : null}

        {activeTab === "users" ? (
          <div className="rounded-md border border-hairline/20 bg-surface p-6 text-sm text-ink-muted">
            <h2 className="text-lg font-semibold text-sand-ink dark:text-sand">
              Role-Based Access Control (Supabase RLS)
            </h2>
            <ul className="mt-4 space-y-2 text-xs">
              <li>• <strong className="text-ink">visitor</strong>: Public read of approved non-expired jobs, tools, blog, and resources.</li>
              <li>• <strong className="text-ink">job_seeker</strong>: Manage profile, saved jobs, newsletter preferences, and self-service data deletion.</li>
              <li>• <strong className="text-ink">employer</strong>: Submit pending jobs and manage own company listings.</li>
              <li>• <strong className="text-ink">admin</strong>: Full moderation access verified via <code className="font-mono">public.is_admin()</code> RLS policy.</li>
            </ul>
          </div>
        ) : null}

        {activeTab === "messages" ? (
          <div className="rounded-md border border-hairline/20 bg-surface p-6 text-sm text-ink-muted">
            <h2 className="text-lg font-semibold text-sand-ink dark:text-sand">
              Contact Messages &amp; Scam Reports Queue
            </h2>
            <p className="mt-2 text-xs leading-relaxed">
              Submissions from <code className="font-mono">/contact</code>, job scam reports (<code className="font-mono">/api/jobs/report</code>), and account data deletion requests appear here once connected to Supabase tables{" "}
              <code className="font-mono">contact_messages</code> and <code className="font-mono">job_reports</code>.
            </p>
          </div>
        ) : null}

        {activeTab === "certificates" ? (
          <div className="rounded-md border border-hairline/20 bg-surface p-6 text-sm text-ink-muted">
            <h2 className="text-lg font-semibold text-sand-ink dark:text-sand">
              Phase 3 Certificates of Completion Manager
            </h2>
            <p className="mt-2 text-xs leading-relaxed">
              Database table <code className="font-mono">public.certificates</code> is already provisioned in the Supabase migration. Every quiz certificate issued in Phase 3 displays{" "}
              <strong className="text-ink">&quot;Certificate of Completion&quot;</strong>, links to a public verification page, and explicitly states it is{" "}
              <strong className="text-ink">NOT an OSHA, IOSH, or NEBOSH qualification</strong>.
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
