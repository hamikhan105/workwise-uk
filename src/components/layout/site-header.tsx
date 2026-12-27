"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { Building2, LogOut, Menu, Search, ShieldCheck, User, X } from "lucide-react";
import { HEADER_NAV, SITE_CONFIG } from "@/config/site";
import { buildJobSearchHref } from "@/lib/validation";
import { ThemeToggle } from "@/components/theme-toggle";
import { LinkButton } from "@/components/ui/button";
import { GulfLogo } from "@/components/brand/gulf-logo";

interface SessionUser {
  id: string;
  email: string;
  fullName: string;
  role: "job_seeker" | "employer" | "admin";
}

export function SiteHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sessionUser, setSessionUser] = useState<SessionUser | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/session", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { user?: SessionUser | null } | null) => {
        if (active && data && "user" in data) {
          setSessionUser(data.user ?? null);
        }
      })
      .catch(() => {
        // Ignore silent session check errors
      });
    return () => {
      active = false;
    };
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleQuickSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push(buildJobSearchHref(searchQuery));
    setSearchOpen(false);
    setMobileOpen(false);
  };

  const handleSignOut = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // Ignore network errors on logout
    }
    setSessionUser(null);
    router.refresh();
  };

  const dashboardHref =
    sessionUser?.role === "admin"
      ? "/admin"
      : sessionUser?.role === "employer"
        ? "/employer"
        : "/candidate";

  const dashboardLabel =
    sessionUser?.role === "admin"
      ? "Admin"
      : sessionUser?.role === "employer"
        ? "Employer"
        : "Candidate";

  return (
    <header className="sticky top-0 z-40 border-b border-gulfblue-border/90 bg-canvas/95 shadow-[0_6px_24px_-14px_rgba(9,38,84,0.22)] backdrop-blur-md dark:border-hairline/20">
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Gulf Opportunities Logo + Primary 3D Maroon Navigation Tabs */}
        <div className="flex items-center gap-4 lg:gap-6">
          <Link
            href="/"
            className="group inline-flex shrink-0 items-center text-ink transition-transform duration-200 hover:scale-[1.02]"
            aria-label={`${SITE_CONFIG.name} home`}
          >
            <GulfLogo compact />
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1.5 lg:flex">
            {HEADER_NAV.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-bold tracking-wide ${
                    active ? "tab-maroon-3d-active" : "tab-maroon-3d"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right: Search, Theme Toggle, Account / Login, Post a Job */}
        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-expanded={searchOpen}
            aria-label="Toggle site search"
            className="btn-3d inline-flex h-9 items-center gap-2 rounded-lg border border-gulfblue-border bg-surface px-3 text-xs font-semibold text-gulfblue-deep hover:border-gulfblue-mid hover:bg-gulfblue-soft dark:border-hairline/25 dark:text-ink"
          >
            <Search className="h-3.5 w-3.5 text-maroon" aria-hidden="true" />
            <span>Search</span>
          </button>

          <ThemeToggle />

          {sessionUser ? (
            <div className="flex items-center gap-1.5">
              <Link
                href={dashboardHref}
                className="btn-3d inline-flex h-9 items-center gap-1.5 rounded-lg border border-gulfblue-border bg-surface px-3 text-xs font-semibold text-gulfblue-deep hover:border-gulfblue-mid hover:bg-gulfblue-soft dark:border-hairline/25 dark:text-ink"
              >
                {sessionUser.role === "admin" ? (
                  <ShieldCheck className="h-3.5 w-3.5 text-maroon" aria-hidden="true" />
                ) : sessionUser.role === "employer" ? (
                  <Building2 className="h-3.5 w-3.5 text-maroon" aria-hidden="true" />
                ) : (
                  <User className="h-3.5 w-3.5 text-maroon" aria-hidden="true" />
                )}
                <span>{dashboardLabel}</span>
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                aria-label="Sign out"
                title="Sign out"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gulfblue-border bg-surface text-ink-muted transition-colors hover:border-maroon hover:text-maroon dark:border-hairline/25"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <>
              <Link
                href="/candidate"
                className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-ink-muted transition-colors hover:bg-gulfblue-soft/70 hover:text-gulfblue-deep dark:hover:text-white"
              >
                Candidates
              </Link>
              <Link
                href="/employer"
                className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-ink-muted transition-colors hover:bg-gulfblue-soft/70 hover:text-gulfblue-deep dark:hover:text-white"
              >
                Employers
              </Link>
              <Link
                href="/login"
                className="btn-3d rounded-lg border border-gulfblue-border bg-surface px-3 py-1.5 text-xs font-semibold text-gulfblue-deep hover:border-gulfblue-mid hover:bg-gulfblue-soft dark:border-hairline/25 dark:text-ink"
              >
                Sign in
              </Link>
            </>
          )}

          <LinkButton href="/post-a-job" variant="primary" size="sm">
            Post a Job
          </LinkButton>
        </div>

        {/* Mobile / Tablet controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-maroon/30 bg-maroon-light text-maroon transition-colors hover:bg-maroon hover:text-white"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Expandable Desktop Search Bar */}
      {searchOpen ? (
        <div className="hidden border-t border-gulfblue-border bg-gulfblue-mist/95 backdrop-blur-md dark:border-hairline/20 dark:bg-surface/95 lg:block">
          <form
            onSubmit={handleQuickSearch}
            role="search"
            className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8"
          >
            <Search className="h-4 w-4 text-maroon" aria-hidden="true" />
            <label htmlFor="header-quick-search" className="sr-only">
              Search Gulf jobs, certifications, or cities
            </label>
            <input
              id="header-quick-search"
              type="search"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search NEBOSH, Civil Engineer, ICU Nurse, Dubai, Riyadh, Doha..."
              className="w-full bg-transparent text-sm font-medium text-ink placeholder:text-ink-subtle focus:outline-none"
            />
            <button
              type="submit"
              className="tab-maroon-3d-active rounded-lg px-4 py-1.5 text-xs font-bold"
            >
              Find Jobs
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
              className="rounded-lg p-1.5 text-ink-subtle transition-colors hover:bg-surface hover:text-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      ) : null}

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          className="border-t border-gulfblue-border bg-canvas px-4 pb-6 pt-4 shadow-xl dark:border-hairline/20 lg:hidden"
        >
          <form onSubmit={handleQuickSearch} role="search" className="mb-4 flex gap-2">
            <label htmlFor="mobile-quick-search" className="sr-only">
              Search Gulf jobs
            </label>
            <input
              id="mobile-quick-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search NEBOSH, Dubai, Riyadh..."
              className="h-10 min-w-0 flex-1 rounded-lg border border-gulfblue-border bg-surface px-3 text-sm text-ink placeholder:text-ink-subtle focus:border-maroon focus:outline-none"
            />
            <button
              type="submit"
              className="tab-maroon-3d-active rounded-lg px-4 text-xs font-bold"
            >
              Go
            </button>
          </form>

          <nav aria-label="Mobile navigation" className="flex flex-col space-y-2">
            {HEADER_NAV.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3.5 py-2.5 text-sm font-bold ${
                    active ? "tab-maroon-3d-active" : "tab-maroon-3d"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/candidate"
              className="rounded-lg px-3 py-2.5 text-sm font-semibold text-ink-muted hover:bg-gulfblue-soft hover:text-gulfblue-deep"
            >
              Candidate Dashboard
            </Link>
            <Link
              href="/employer"
              className="rounded-lg px-3 py-2.5 text-sm font-semibold text-ink-muted hover:bg-gulfblue-soft hover:text-gulfblue-deep"
            >
              Employer Portal
            </Link>
            <Link
              href="/resources"
              className="rounded-lg px-3 py-2.5 text-sm font-semibold text-ink-muted hover:bg-gulfblue-soft hover:text-gulfblue-deep"
            >
              Official Training Directories
            </Link>
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-gulfblue-border/70 pt-4">
            {sessionUser ? (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-gulfblue-border bg-surface px-3 text-sm font-semibold text-ink"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Sign out
              </button>
            ) : (
              <LinkButton href="/login" variant="outline" size="md">
                Sign in
              </LinkButton>
            )}
            <LinkButton href="/post-a-job" variant="secondary" size="md">
              Post a Job
            </LinkButton>
          </div>
        </div>
      ) : null}
    </header>
  );
}
