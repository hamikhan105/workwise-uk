"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  KeyRound,
  Loader2,
  ShieldCheck,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";

type AuthMode = "login" | "register" | "reset" | "admin";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("login");
  const [registerRole, setRegisterRole] = useState<"job_seeker" | "employer">("job_seeker");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [adminAccessKey, setAdminAccessKey] = useState("");
  const [supabaseConfigured, setSupabaseConfigured] = useState<boolean | null>(null);

  const [status, setStatus] = useState<
    | { state: "idle" }
    | { state: "loading" }
    | { state: "success"; message: string }
    | { state: "error"; message: string }
  >({ state: "idle" });

  useEffect(() => {
    fetch("/api/auth/session", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { supabaseConfigured?: boolean } | null) => {
        if (data && typeof data.supabaseConfigured === "boolean") {
          setSupabaseConfigured(data.supabaseConfigured);
        }
      })
      .catch(() => {
        // Ignore
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ state: "loading" });

    try {
      if (mode === "reset") {
        const res = await fetch("/api/auth/reset-password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        });
        const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
        if (!res.ok || !data.ok) {
          setStatus({ state: "error", message: data.error || "Reset failed." });
          return;
        }
        setStatus({
          state: "success",
          message: data.message || "Password reset instructions sent if the account exists.",
        });
        return;
      }

      if (mode === "register") {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email,
            password,
            fullName,
            companyName: registerRole === "employer" ? companyName : undefined,
            role: registerRole,
          }),
        });
        const data = (await res.json()) as {
          ok?: boolean;
          message?: string;
          error?: string;
          requiresEmailVerification?: boolean;
          user?: { role: string } | null;
        };
        if (!res.ok || !data.ok) {
          setStatus({ state: "error", message: data.error || "Registration failed." });
          return;
        }
        if (data.requiresEmailVerification) {
          setStatus({
            state: "success",
            message:
              data.message ||
              "Account created. Please check your inbox to verify your email before signing in.",
          });
          return;
        }
        router.push(registerRole === "employer" ? "/employer" : "/candidate");
        router.refresh();
        return;
      }

      // Login or Admin Access Key login
      const payload =
        mode === "admin"
          ? { adminAccessKey }
          : { email, password };

      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        user?: { role: "job_seeker" | "employer" | "admin" };
      };

      if (!res.ok || !data.ok) {
        setStatus({ state: "error", message: data.error || "Sign in failed." });
        return;
      }

      const role = data.user?.role;
      const target =
        role === "admin" ? "/admin" : role === "employer" ? "/employer" : "/candidate";
      router.push(target);
      router.refresh();
    } catch {
      setStatus({ state: "error", message: "Network error. Please try again." });
    }
  };

  return (
    <div className="mx-auto max-w-xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
        — Accounts &amp; Role-Based Access
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-sand-ink dark:text-sand">
        {mode === "register"
          ? "Create a Gulf Opportunities account"
          : mode === "reset"
            ? "Reset your password"
            : mode === "admin"
              ? "Administrator access"
              : "Sign in to Gulf Opportunities"}
      </h1>
      <p className="mt-2 text-sm text-ink-muted">
        Browsing GCC jobs, certification guides, and all safety tools is free without an account. Sign in to save jobs, upload your CV, post vacancies, or manage verification.
      </p>

      {supabaseConfigured === false && mode !== "admin" ? (
        <div
          role="note"
          className="mt-5 flex items-start gap-3 rounded-md border border-amber-500/35 bg-amber-500/10 p-4 text-xs leading-relaxed text-ink-muted"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
          <div>
            <p className="font-semibold text-ink">Supabase Auth Configuration Pending</p>
            <p className="mt-1">
              Live user accounts require <code className="font-mono">NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
              <code className="font-mono">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, and{" "}
              <code className="font-mono">SUPABASE_SERVICE_ROLE_KEY</code> to be set in your deployment environment. No mock accounts are simulated.
            </p>
          </div>
        </div>
      ) : null}

      {/* Mode Switcher */}
      <div
        role="tablist"
        aria-label="Authentication mode"
        className="mt-6 grid grid-cols-4 gap-1.5 rounded-md border border-maroon/25 bg-maroon-light/60 p-1 dark:border-maroon-soft/30 dark:bg-surface"
      >
        {(
          [
            { id: "login", label: "Sign In" },
            { id: "register", label: "Register" },
            { id: "reset", label: "Reset" },
            { id: "admin", label: "Admin" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={mode === tab.id}
            onClick={() => {
              setMode(tab.id);
              setStatus({ state: "idle" });
            }}
            className={`rounded px-2 py-2 text-xs font-medium transition-colors ${
              mode === tab.id
                ? "bg-maroon text-white shadow-sm"
                : "text-maroon hover:bg-maroon/10 dark:text-[#F9D6DD] dark:hover:bg-maroon/30"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-5 space-y-4 rounded-md border border-hairline/20 bg-surface p-6"
      >
        {mode === "register" ? (
          <>
            <div>
              <p className="text-xs font-medium text-ink">Account Type</p>
              <div className="mt-2 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setRegisterRole("job_seeker")}
                  className={`flex items-center justify-center gap-2 rounded border px-3 py-2.5 text-xs font-medium ${
                    registerRole === "job_seeker"
                      ? "border-electric bg-electric/10 text-electric"
                      : "border-hairline/25 bg-canvas text-ink-muted"
                  }`}
                >
                  <User className="h-4 w-4" aria-hidden="true" />
                  Candidate
                </button>
                <button
                  type="button"
                  onClick={() => setRegisterRole("employer")}
                  className={`flex items-center justify-center gap-2 rounded border px-3 py-2.5 text-xs font-medium ${
                    registerRole === "employer"
                      ? "border-electric bg-electric/10 text-electric"
                      : "border-hairline/25 bg-canvas text-ink-muted"
                  }`}
                >
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                  Employer
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="auth-fullname" className="block text-xs font-medium text-ink">
                Full Name *
              </label>
              <input
                id="auth-fullname"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink focus:border-electric focus:outline-none"
              />
            </div>

            {registerRole === "employer" ? (
              <div>
                <label htmlFor="auth-company" className="block text-xs font-medium text-ink">
                  Company / Organization Name *
                </label>
                <input
                  id="auth-company"
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Registered GCC company name"
                  className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink focus:border-electric focus:outline-none"
                />
                <p className="mt-1 text-[11px] text-ink-subtle">
                  New employer accounts start as Unverified until trade license review is approved.
                </p>
              </div>
            ) : null}
          </>
        ) : null}

        {mode === "admin" ? (
          <div>
            <label htmlFor="auth-admin-key" className="block text-xs font-medium text-ink">
              Server Admin Access Key *
            </label>
            <div className="relative mt-1.5">
              <KeyRound
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle"
                aria-hidden="true"
              />
              <input
                id="auth-admin-key"
                type="password"
                required
                value={adminAccessKey}
                onChange={(e) => setAdminAccessKey(e.target.value)}
                placeholder="Enter ADMIN_ACCESS_KEY"
                className="h-10 w-full rounded border border-hairline/25 bg-canvas pl-9 pr-3 text-sm text-ink focus:border-electric focus:outline-none"
              />
            </div>
            <p className="mt-1.5 text-[11px] text-ink-subtle">
              Verified server-side with timing-safe comparison. Admins with a Supabase <code className="font-mono">role=&apos;admin&apos;</code> profile can also use standard Sign In.
            </p>
          </div>
        ) : (
          <>
            <div>
              <label htmlFor="auth-email" className="block text-xs font-medium text-ink">
                Email Address *
              </label>
              <input
                id="auth-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink focus:border-electric focus:outline-none"
              />
            </div>

            {mode !== "reset" ? (
              <div>
                <label htmlFor="auth-password" className="block text-xs font-medium text-ink">
                  Password *
                </label>
                <input
                  id="auth-password"
                  type="password"
                  required
                  minLength={8}
                  autoComplete={mode === "register" ? "new-password" : "current-password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink focus:border-electric focus:outline-none"
                />
              </div>
            ) : null}
          </>
        )}

        <Button
          type="submit"
          variant="primary"
          size="md"
          disabled={status.state === "loading"}
          className="w-full"
        >
          {status.state === "loading" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Processing...
            </>
          ) : mode === "register" ? (
            "Create Account"
          ) : mode === "reset" ? (
            "Send Password Reset Link"
          ) : mode === "admin" ? (
            "Verify Admin Access"
          ) : (
            "Sign In"
          )}
        </Button>

        {status.state === "success" ? (
          <div
            role="status"
            className="flex items-start gap-2 rounded border border-emerald-500/35 bg-emerald-500/10 p-3 text-xs text-ink-muted"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
            <span>{status.message}</span>
          </div>
        ) : null}

        {status.state === "error" ? (
          <p
            role="alert"
            className="rounded border border-red-500/35 bg-red-500/10 p-3 text-xs text-red-500 dark:text-red-400"
          >
            {status.message}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline/15 pt-4 text-xs text-ink-subtle">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
            HttpOnly Signed Session · RLS Enforced
          </span>
          <Link href="/privacy" className="text-electric hover:underline">
            Privacy &amp; Data Rights →
          </Link>
        </div>
      </form>
    </div>
  );
}
