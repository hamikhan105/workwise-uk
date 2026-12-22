"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const [role, setRole] = useState<"job_seeker" | "employer" | "admin">("job_seeker");
  const [email, setEmail] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(
      `Magic-link sign-in flow prepared for ${email} (${role}). Connect NEXT_PUBLIC_SUPABASE_URL & NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local to activate live Supabase Auth.`
    );
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-14 sm:px-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
        — Accounts &amp; Role Access
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-sand-ink dark:text-sand">
        Sign in to Gulf Opportunities
      </h1>
      <p className="mt-2 text-sm text-ink-muted">
        Browsing jobs and using all free HSE tools requires no account. Sign in to save roles, manage employer listings, or access admin moderation.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-6 space-y-4 rounded-md border border-hairline/20 bg-surface p-6"
      >
        <div>
          <p className="text-xs font-medium text-ink">Account Role</p>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {(["job_seeker", "employer", "admin"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`rounded border px-2 py-2 text-xs font-medium capitalize ${
                  role === r
                    ? "border-electric bg-electric text-white"
                    : "border-hairline/25 bg-canvas text-ink-muted"
                }`}
              >
                {r.replace("_", " ")}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="login-email" className="block text-xs font-medium text-ink">
            Email Address
          </label>
          <input
            id="login-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
          />
        </div>

        <Button type="submit" variant="primary" size="md" className="w-full">
          Send Sign-In Link
        </Button>

        {notice ? (
          <p role="status" className="rounded border border-hairline/20 bg-canvas p-3 text-xs text-ink-muted">
            {notice}
          </p>
        ) : null}

        <div className="flex items-center justify-between border-t border-hairline/15 pt-4 text-xs text-ink-subtle">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
            Supabase RLS Protected
          </span>
          <Link href="/contact" className="text-electric hover:underline">
            Delete account / data →
          </Link>
        </div>
      </form>
    </div>
  );
}
