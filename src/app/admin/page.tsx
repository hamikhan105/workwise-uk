"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Briefcase,
  Building2,
  CheckCircle2,
  Flag,
  Lock,
  RefreshCw,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import { Button, LinkButton } from "@/components/ui/button";
import { EmptyState, LoadingState } from "@/components/ui/states";
import { JOB_CATEGORIES } from "@/config/site";
import { HSE_CERTIFICATIONS } from "@/data/certifications";

type AdminTab =
  | "jobs"
  | "employers"
  | "reports"
  | "users"
  | "catalog"
  | "analytics"
  | "audit";

interface AdminPayload {
  supabaseConfigured: boolean;
  admin: { email: string; fullName: string };
  jobs: Array<{
    id: string;
    slug: string;
    title: string;
    company_name: string;
    country: string;
    city: string;
    status: string;
    is_featured: boolean;
    expires_at: string;
  }>;
  companies: Array<{
    id: string;
    name: string;
    country?: string | null;
    corporate_email?: string | null;
    trade_license_ref?: string | null;
    is_verified: boolean;
    verification_status: string;
  }>;
  verificationRequests: Array<{
    id: string;
    company_id: string;
    trade_license_ref: string;
    corporate_email: string;
    status: string;
    created_at: string;
  }>;
  reports: Array<{
    id: string;
    job_slug: string;
    reason: string;
    details: string;
    created_at: string;
  }>;
  messages: Array<{
    id: string;
    name: string;
    email: string;
    subject: string;
    type: string;
    created_at: string;
  }>;
  profiles: Array<{
    id: string;
    email: string;
    full_name?: string | null;
    role: string;
    country?: string | null;
    created_at: string;
  }>;
  auditLogs: Array<{
    id: string;
    actor_email?: string | null;
    actor_role: string;
    action: string;
    entity_type: string;
    entity_id?: string | null;
    created_at: string;
  }>;
  ingestionRuns: Array<{
    id: string;
    source_name: string;
    fetched_count: number;
    inserted_count: number;
    skipped_duplicates: number;
    status: string;
    created_at: string;
  }>;
  analyticsCount: number;
}

export default function AdminDashboardPage() {
  const [tab, setTab] = useState<AdminTab>("jobs");
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [data, setData] = useState<AdminPayload | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const loadAdmin = useCallback(async () => {
    setLoading(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/admin", { cache: "no-store" });
      const json = (await res.json()) as AdminPayload & { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setAuthError(json.error || "Administrator authentication required.");
        setData(null);
        return;
      }
      setData(json);
    } catch {
      setAuthError("Unable to load Admin Panel.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAdmin();
  }, [loadAdmin]);

  const runAction = async (payload: Record<string, unknown>, successMsg: string) => {
    setNotice(null);
    const res = await fetch("/api/admin", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setNotice(successMsg);
      await loadAdmin();
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <LoadingState label="Verifying Administrator Session..." rows={4} />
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
            Restricted — Administrator Access Only
          </h1>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ink-muted">
            {authError ||
              "This moderation panel is protected by server-side Role-Based Access Control (RBAC). Sign in with an Administrator account or server ADMIN_ACCESS_KEY."}
          </p>
          <div className="mt-6">
            <LinkButton href="/login" variant="primary" size="md">
              Go to Admin Sign-In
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
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-sand-ink dark:text-sand">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            RBAC Admin Panel · {data.admin.email}
          </p>
          <h1 className="mt-1.5 text-3xl font-semibold text-ink">
            Gulf Opportunities Moderation Console
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              runAction({ action: "expire_outdated_jobs" }, "Expired all past-deadline jobs.")
            }
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            Run Job Auto-Expiry
          </Button>
          <Button type="button" variant="outline" size="sm" onClick={loadAdmin}>
            Refresh
          </Button>
        </div>
      </div>

      {!data.supabaseConfigured ? (
        <div className="mt-6 flex items-start gap-3 rounded-md border border-amber-500/35 bg-amber-500/10 p-4 text-xs leading-relaxed text-ink-muted">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
          <p>
            <strong className="text-ink">Database Not Yet Connected:</strong> Set{" "}
            <code className="font-mono">NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
            <code className="font-mono">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, and{" "}
            <code className="font-mono">SUPABASE_SERVICE_ROLE_KEY</code> and apply migrations{" "}
            <code className="font-mono">0001_initial_schema.sql</code> +{" "}
            <code className="font-mono">0002_full_platform_upgrade.sql</code> to populate live queues.
          </p>
        </div>
      ) : null}

      {notice ? (
        <div role="status" className="mt-5 flex items-center gap-2 rounded-md border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-xs text-ink">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
          <span>{notice}</span>
        </div>
      ) : null}

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {(
          [
            { id: "jobs", label: `Jobs (${data.jobs.length})`, icon: Briefcase },
            { id: "employers", label: `Employers (${data.companies.length})`, icon: Building2 },
            { id: "reports", label: `Reports & Messages (${data.reports.length + data.messages.length})`, icon: Flag },
            { id: "users", label: `Users (${data.profiles.length})`, icon: Users },
            { id: "catalog", label: "Categories & Certs", icon: Star },
            { id: "analytics", label: "Analytics & Feeds", icon: BarChart3 },
            { id: "audit", label: `Audit Logs (${data.auditLogs.length})`, icon: Activity },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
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

      <div className="mt-6">
        {tab === "jobs" ? (
          data.jobs.length === 0 ? (
            <EmptyState
              title="No jobs in moderation queue"
              description="Submitted employer vacancies and authorized feed imports will appear here for approval."
            />
          ) : (
            <div className="space-y-3">
              {data.jobs.map((job) => (
                <div
                  key={job.id}
                  className="flex flex-col justify-between gap-3 rounded-md border border-hairline/20 bg-surface p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-semibold text-ink">{job.title}</p>
                    <p className="text-xs text-ink-muted">
                      {job.company_name} · {job.city}, {job.country} · Expires {job.expires_at.slice(0, 10)}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded border border-hairline/20 bg-canvas px-2 py-0.5 font-mono text-[10px] uppercase text-ink">
                      {job.status}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        runAction({ action: "set_job_status", id: job.id, status: "approved" }, "Job approved.")
                      }
                      className="rounded border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-500"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        runAction({ action: "set_job_status", id: job.id, status: "rejected" }, "Job rejected.")
                      }
                      className="rounded border border-red-500/40 bg-red-500/10 px-2.5 py-1 text-xs font-medium text-red-500"
                    >
                      Reject
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        runAction(
                          { action: "toggle_featured", id: job.id, isFeatured: !job.is_featured },
                          job.is_featured ? "Removed featured flag." : "Marked as featured."
                        )
                      }
                      className="rounded border border-hairline/25 px-2.5 py-1 text-xs text-ink-muted hover:text-ink"
                    >
                      {job.is_featured ? "Unfeature" : "Feature"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : null}

        {tab === "employers" ? (
          data.companies.length === 0 ? (
            <EmptyState
              title="No employer records yet"
              description="Registered employer companies and pending trade license verifications appear here."
            />
          ) : (
            <div className="space-y-3">
              {data.companies.map((c) => (
                <div
                  key={c.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-hairline/20 bg-surface p-4"
                >
                  <div>
                    <p className="font-semibold text-ink">{c.name}</p>
                    <p className="text-xs text-ink-muted">
                      {c.country || "GCC"} · {c.corporate_email || "No email"} · License:{" "}
                      {c.trade_license_ref || "Not submitted"}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded border border-hairline/20 bg-canvas px-2 py-0.5 font-mono text-[10px] uppercase text-ink">
                      {c.is_verified ? "verified" : c.verification_status}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        runAction(
                          { action: "verify_employer", id: c.id, approve: true },
                          `Verified ${c.name}.`
                        )
                      }
                      className="rounded border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-500"
                    >
                      Verify Employer
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        runAction(
                          { action: "verify_employer", id: c.id, approve: false },
                          `Revoked / rejected verification for ${c.name}.`
                        )
                      }
                      className="rounded border border-red-500/40 bg-red-500/10 px-2.5 py-1 text-xs font-medium text-red-500"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : null}

        {tab === "reports" ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-ink">Reported Jobs ({data.reports.length})</h2>
              {data.reports.length === 0 ? (
                <EmptyState title="No job reports" description="Scam or expiry reports will appear here." />
              ) : (
                data.reports.map((r) => (
                  <div key={r.id} className="rounded-md border border-hairline/20 bg-surface p-4 text-xs">
                    <p className="font-semibold text-ink">
                      {r.job_slug} · <span className="text-red-500">{r.reason}</span>
                    </p>
                    <p className="mt-1 text-ink-muted">{r.details}</p>
                    <p className="mt-1 font-mono text-[10px] text-ink-subtle">{r.created_at.slice(0, 16)}</p>
                  </div>
                ))
              )}
            </div>
            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-ink">Contact &amp; Privacy Messages ({data.messages.length})</h2>
              {data.messages.length === 0 ? (
                <EmptyState title="No messages" description="Contact and account deletion requests appear here." />
              ) : (
                data.messages.map((m) => (
                  <div key={m.id} className="rounded-md border border-hairline/20 bg-surface p-4 text-xs">
                    <p className="font-semibold text-ink">{m.subject}</p>
                    <p className="mt-1 text-ink-muted">
                      {m.name} ({m.email}) · {m.type}
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-ink-subtle">{m.created_at.slice(0, 16)}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        ) : null}

        {tab === "users" ? (
          data.profiles.length === 0 ? (
            <EmptyState title="No registered user profiles yet" description="Candidates, employers, and admins appear here once Supabase Auth is active." />
          ) : (
            <div className="overflow-x-auto rounded-md border border-hairline/20 bg-surface">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-hairline/20 bg-canvas font-mono uppercase text-ink-subtle">
                  <tr>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3">Joined</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline/15">
                  {data.profiles.map((p) => (
                    <tr key={p.id}>
                      <td className="px-4 py-3 font-medium text-ink">{p.full_name || "—"}</td>
                      <td className="px-4 py-3 text-ink-muted">{p.email}</td>
                      <td className="px-4 py-3 font-mono uppercase text-electric">{p.role}</td>
                      <td className="px-4 py-3 font-mono text-ink-subtle">{p.created_at.slice(0, 10)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        ) : null}

        {tab === "catalog" ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-md border border-hairline/20 bg-surface p-5">
              <h2 className="text-base font-semibold text-ink">
                Active GCC Job Categories ({JOB_CATEGORIES.length})
              </h2>
              <ul className="mt-3 space-y-1.5 text-xs text-ink-muted">
                {JOB_CATEGORIES.map((c) => (
                  <li key={c.slug} className="flex justify-between border-b border-hairline/10 pb-1">
                    <span className="font-medium text-ink">{c.label}</span>
                    <span className="font-mono text-ink-subtle">{c.slug}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-md border border-hairline/20 bg-surface p-5">
              <h2 className="text-base font-semibold text-ink">
                Published HSE Certifications ({HSE_CERTIFICATIONS.length})
              </h2>
              <ul className="mt-3 space-y-1.5 text-xs text-ink-muted">
                {HSE_CERTIFICATIONS.map((c) => (
                  <li key={c.slug} className="flex justify-between border-b border-hairline/10 pb-1">
                    <span className="font-medium text-ink">{c.code}</span>
                    <span className="font-mono text-ink-subtle">{c.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}

        {tab === "analytics" ? (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-md border border-hairline/20 bg-surface p-5">
                <p className="font-mono text-[10px] uppercase text-ink-subtle">Recorded Events</p>
                <p className="mt-1 font-mono text-2xl font-semibold text-ink">{data.analyticsCount}</p>
              </div>
              <div className="rounded-md border border-hairline/20 bg-surface p-5">
                <p className="font-mono text-[10px] uppercase text-ink-subtle">Ingestion Runs</p>
                <p className="mt-1 font-mono text-2xl font-semibold text-ink">{data.ingestionRuns.length}</p>
              </div>
              <div className="rounded-md border border-hairline/20 bg-surface p-5">
                <p className="font-mono text-[10px] uppercase text-ink-subtle">Verified Employers</p>
                <p className="mt-1 font-mono text-2xl font-semibold text-emerald-500">
                  {data.companies.filter((c) => c.is_verified).length}
                </p>
              </div>
              <div className="rounded-md border border-hairline/20 bg-surface p-5">
                <p className="font-mono text-[10px] uppercase text-ink-subtle">Open Reports</p>
                <p className="mt-1 font-mono text-2xl font-semibold text-amber-500">
                  {data.reports.length}
                </p>
              </div>
            </div>
            <div className="rounded-md border border-hairline/20 bg-surface p-5 text-xs text-ink-muted">
              <p className="font-semibold text-ink">Authorized Job Feed Ingestion Endpoint</p>
              <p className="mt-1">
                POST <code className="font-mono">/api/jobs/ingest</code> with{" "}
                <code className="font-mono">Authorization: Bearer &lt;JOB_INGEST_API_KEY&gt;</code> validates incoming partner feeds, deduplicates via SHA-256 hash, expires old listings, and queues records for moderation without labeling them verified.
              </p>
            </div>
          </div>
        ) : null}

        {tab === "audit" ? (
          data.auditLogs.length === 0 ? (
            <EmptyState title="No audit logs recorded yet" description="Moderation, verification, and security events appear here chronologically." />
          ) : (
            <div className="space-y-2">
              {data.auditLogs.map((log) => (
                <div
                  key={log.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-hairline/20 bg-surface px-4 py-3 text-xs"
                >
                  <div>
                    <span className="font-mono font-semibold text-electric">{log.action}</span>
                    <span className="ml-2 text-ink-muted">
                      on {log.entity_type} {log.entity_id ? `(${log.entity_id})` : ""}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-ink-subtle">
                    {log.actor_email || log.actor_role} · {log.created_at.slice(0, 19).replace("T", " ")}
                  </span>
                </div>
              ))}
            </div>
          )
        ) : null}
      </div>
    </div>
  );
}
