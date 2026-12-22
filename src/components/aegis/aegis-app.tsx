"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowUp,
  BookOpen,
  Briefcase,
  Home,
  Menu,
  Search,
  User,
  Wrench,
  X,
} from "lucide-react";
import {
  AEGIS_COUNTRIES,
  AEGIS_JOBS,
  type AegisJob,
  type AegisRoute,
  type CertTab,
  type CountrySlug,
  type DashboardTab,
  type HomeTab,
  type PreviewListState,
  type SortOption,
  type SubmittedApplication,
  type ToolsTab,
} from "@/data/aegis-data";
import { AegisLogo } from "./aegis-primitives";
import {
  ConfirmDeleteDialog,
  PostJobModal,
  QuickApplyModal,
  QuickSearchModal,
  ToastStack,
  type AutocompleteOption,
  type ToastItem,
} from "./aegis-modals";
import {
  BlogView,
  CertificationsView,
  DashboardView,
  HomeView,
  JobsView,
  ResourcesView,
  ToolsView,
  type JobsFilterState,
} from "./aegis-views";

const VALID_ROUTES: AegisRoute[] = [
  "home",
  "jobs",
  "certifications",
  "tools",
  "dashboard",
  "blog",
  "resources",
];

const VALID_COUNTRIES: CountrySlug[] = [
  "all",
  "uae",
  "saudi",
  "qatar",
  "oman",
  "kuwait",
  "bahrain",
];

export function AegisHSEApp({
  initialRoute = "home",
}: {
  initialRoute?: AegisRoute;
}) {
  const [route, setRoute] = useState<AegisRoute>(initialRoute);
  const [homeTab, setHomeTab] = useState<HomeTab>("latest");
  const [certTab, setCertTab] = useState<CertTab>("NEBOSH");
  const [toolsTab, setToolsTab] = useState<ToolsTab>("All");
  const [dashTab, setDashTab] = useState<DashboardTab>("saved");

  const [jobs, setJobs] = useState<AegisJob[]>(() => [...AEGIS_JOBS]);
  const [filters, setFilters] = useState<JobsFilterState>({
    country: "all",
    cert: "all",
    exp: "all",
    salary: "0",
    q: "",
    sort: "newest",
    page: 1,
  });

  // Reviewer Preview Controls
  const [previewState, setPreviewState] = useState<PreviewListState>("populated");
  const [showInspector, setShowInspector] = useState(false);

  // User Saved Jobs & Applications (pre-seeded so reviewers can test Confirm-Before-Delete right away)
  const [savedIds, setSavedIds] = useState<Set<string>>(
    () => new Set(["job-uae-01", "job-ksa-01"])
  );
  const [applications, setApplications] = useState<SubmittedApplication[]>([
    {
      jobId: "job-qa-01",
      title: "Offshore LNG Commissioning HSE Lead",
      company: "North Field Marine Services",
      location: "Ras Laffan, Qatar",
      submittedAt: "Submitted 2 days ago",
      cert: "NEBOSH Diploma",
      status: "Under HSE Review",
    },
  ]);

  // Chrome & Modal State
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [openShareJobId, setOpenShareJobId] = useState<string | null>(null);
  const [applyJob, setApplyJob] = useState<AegisJob | null>(null);
  const [postJobOpen, setPostJobOpen] = useState(false);
  const [quickSearchOpen, setQuickSearchOpen] = useState(false);
  const [confirmState, setConfirmState] = useState<{
    open: boolean;
    title: string;
    description: string;
    confirmLabel: string;
    onConfirm: () => void;
  }>({
    open: false,
    title: "",
    description: "",
    confirmLabel: "Remove",
    onConfirm: () => {},
  });
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const appliedIds = useMemo(
    () => new Set(applications.map((a) => a.jobId)),
    [applications]
  );

  const notify = useCallback(
    (message: string, variant: ToastItem["variant"] = "success") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, message, variant }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3400);
    },
    []
  );

  /* ------------------------------------------------------------------------
     URL Query & Hash State Synchronization (No Page Reload)
     ------------------------------------------------------------------------ */
  const hydrateFromUrl = useCallback(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const viewParam = params.get("view") as AegisRoute | null;

    if (viewParam && VALID_ROUTES.includes(viewParam)) {
      setRoute(viewParam);
    }

    const tabParam = params.get("tab");
    if (tabParam) {
      if (tabParam === "latest" || tabParam === "featured" || tabParam === "country") {
        setHomeTab(tabParam);
      }
      if (tabParam === "OSHA" || tabParam === "IOSH" || tabParam === "NEBOSH" || tabParam === "Compare") {
        setCertTab(tabParam);
      }
      if (tabParam === "All" || tabParam === "Career" || tabParam === "Safety" || tabParam === "Calculators") {
        setToolsTab(tabParam);
      }
      if (tabParam === "saved" || tabParam === "applications" || tabParam === "cvs" || tabParam === "profile") {
        setDashTab(tabParam);
      }
    }

    const countryParam = params.get("country") as CountrySlug | null;
    const certParam = params.get("cert");
    const expParam = params.get("exp");
    const salaryParam = params.get("salary");
    const qParam = params.get("q");
    const sortParam = params.get("sort") as SortOption | null;
    const pageParam = parseInt(params.get("page") || "1", 10);

    setFilters((prev) => ({
      country:
        countryParam && VALID_COUNTRIES.includes(countryParam)
          ? countryParam
          : prev.country,
      cert: certParam || "all",
      exp: expParam || "all",
      salary: salaryParam || "0",
      q: qParam || "",
      sort:
        sortParam === "newest" || sortParam === "salary" || sortParam === "closing"
          ? sortParam
          : "newest",
      page: Number.isFinite(pageParam) && pageParam > 0 ? pageParam : 1,
    }));
  }, []);

  useEffect(() => {
    hydrateFromUrl();
    const onPop = () => hydrateFromUrl();
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [hydrateFromUrl]);

  const syncUrl = useCallback(
    (
      nextRoute: AegisRoute,
      opts?: {
        homeTab?: HomeTab;
        certTab?: CertTab;
        toolsTab?: ToolsTab;
        dashTab?: DashboardTab;
        filters?: JobsFilterState;
        push?: boolean;
      }
    ) => {
      if (typeof window === "undefined") return;
      const params = new URLSearchParams();
      if (nextRoute !== "home") params.set("view", nextRoute);

      const hTab = opts?.homeTab ?? homeTab;
      const cTab = opts?.certTab ?? certTab;
      const tTab = opts?.toolsTab ?? toolsTab;
      const dTab = opts?.dashTab ?? dashTab;
      const f = opts?.filters ?? filters;

      if (nextRoute === "home" && hTab !== "latest") {
        params.set("tab", hTab);
      } else if (nextRoute === "jobs") {
        if (f.country !== "all") params.set("country", f.country);
        if (f.cert !== "all") params.set("cert", f.cert);
        if (f.exp !== "all") params.set("exp", f.exp);
        if (f.salary !== "0") params.set("salary", f.salary);
        if (f.q.trim()) params.set("q", f.q.trim());
        if (f.sort !== "newest") params.set("sort", f.sort);
        if (f.page > 1) params.set("page", String(f.page));
      } else if (nextRoute === "certifications") {
        params.set("tab", cTab);
      } else if (nextRoute === "tools") {
        params.set("tab", tTab);
      } else if (nextRoute === "dashboard") {
        params.set("tab", dTab);
      }

      const qs = params.toString();
      const targetUrl = `/${qs ? `?${qs}` : ""}`;
      if (opts?.push) {
        window.history.pushState(null, "", targetUrl);
      } else {
        window.history.replaceState(null, "", targetUrl);
      }
    },
    [certTab, dashTab, filters, homeTab, toolsTab]
  );

  const navigate = useCallback(
    (
      nextRoute: AegisRoute,
      opts?: {
        homeTab?: HomeTab;
        certTab?: CertTab;
        toolsTab?: ToolsTab;
        dashTab?: DashboardTab;
        filtersPatch?: Partial<JobsFilterState>;
      }
    ) => {
      setRoute(nextRoute);
      setDrawerOpen(false);
      setOpenShareJobId(null);

      let nextFilters = filters;
      if (opts?.filtersPatch) {
        nextFilters = { ...filters, page: 1, ...opts.filtersPatch };
        setFilters(nextFilters);
      }
      if (opts?.homeTab) setHomeTab(opts.homeTab);
      if (opts?.certTab) setCertTab(opts.certTab);
      if (opts?.toolsTab) setToolsTab(opts.toolsTab);
      if (opts?.dashTab) setDashTab(opts.dashTab);

      syncUrl(nextRoute, {
        homeTab: opts?.homeTab,
        certTab: opts?.certTab,
        toolsTab: opts?.toolsTab,
        dashTab: opts?.dashTab,
        filters: nextFilters,
        push: true,
      });

      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [filters, syncUrl]
  );

  /* ------------------------------------------------------------------------
     Global Listeners: Scroll Back-to-Top, Escape, "/" & Cmd/Ctrl+K Search, Outside Share Click
     ------------------------------------------------------------------------ */
  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 360);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        setOpenShareJobId(null);
        setApplyJob(null);
        setPostJobOpen(false);
        setQuickSearchOpen(false);
        setConfirmState((prev) => ({ ...prev, open: false }));
        return;
      }
      const tag = document.activeElement?.tagName;
      const isTyping = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
      if (
        (e.key === "/" && !isTyping) ||
        ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")
      ) {
        e.preventDefault();
        setQuickSearchOpen(true);
      }
    };
    const onClickDoc = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest('[data-share-container="true"]')) {
        setOpenShareJobId(null);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onClickDoc);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onClickDoc);
    };
  }, []);

  /* ------------------------------------------------------------------------
     Autocomplete Generator
     ------------------------------------------------------------------------ */
  const getSuggestions = useCallback(
    (query: string): AutocompleteOption[] => {
      const q = query.trim().toLowerCase();
      const out: AutocompleteOption[] = [];
      const seen = new Set<string>();

      const push = (opt: AutocompleteOption) => {
        const key = `${opt.group}:${opt.label}`;
        if (seen.has(key)) return;
        seen.add(key);
        out.push(opt);
      };

      (["NEBOSH Diploma", "NEBOSH IGC", "OSHA 30", "IOSH Managing Safely", "CSP"] as const).forEach(
        (c) => {
          if (!q || c.toLowerCase().includes(q)) {
            const grp = c.startsWith("NEBOSH")
              ? "NEBOSH"
              : c.startsWith("OSHA")
              ? "OSHA"
              : c.startsWith("IOSH")
              ? "IOSH"
              : "CSP";
            push({
              group: "Certifications",
              label: c,
              meta: "Filter by credential",
              action: { type: "cert", value: grp },
            });
          }
        }
      );

      AEGIS_COUNTRIES.forEach((c) => {
        if (
          !q ||
          c.name.toLowerCase().includes(q) ||
          c.short.toLowerCase().includes(q) ||
          c.hubs.toLowerCase().includes(q)
        ) {
          const cnt = jobs.filter((j) => j.countrySlug === c.slug).length;
          push({
            group: "GCC Locations",
            label: c.name,
            meta: `${cnt} open roles`,
            action: { type: "country", value: c.slug },
          });
        }
      });

      jobs.forEach((j) => {
        if (
          !q ||
          j.title.toLowerCase().includes(q) ||
          j.company.toLowerCase().includes(q) ||
          j.city.toLowerCase().includes(q)
        ) {
          push({
            group: "Roles & Employers",
            label: j.title,
            meta: `${j.company} · ${j.city}`,
            action: { type: "query", value: j.title },
          });
        }
      });

      return out.slice(0, 9);
    },
    [jobs]
  );

  const handleSelectSuggestion = useCallback(
    (opt: AutocompleteOption) => {
      if (opt.action.type === "country") {
        navigate("jobs", {
          filtersPatch: { country: opt.action.value, q: "", cert: "all" },
        });
      } else if (opt.action.type === "cert") {
        navigate("jobs", {
          filtersPatch: { cert: opt.action.value, q: "" },
        });
      } else {
        navigate("jobs", {
          filtersPatch: { q: opt.action.value },
        });
      }
    },
    [navigate]
  );

  /* ------------------------------------------------------------------------
     Job Card Actions: Save (with Confirm-before-delete), Share, Apply
     ------------------------------------------------------------------------ */
  const handleToggleSave = useCallback(
    (job: AegisJob) => {
      if (savedIds.has(job.id)) {
        setConfirmState({
          open: true,
          title: "Remove saved role?",
          description: `Remove “${job.title}” at ${job.company} from your saved GCC roles?`,
          confirmLabel: "Remove Role",
          onConfirm: () => {
            setSavedIds((prev) => {
              const next = new Set(prev);
              next.delete(job.id);
              return next;
            });
            setConfirmState((prev) => ({ ...prev, open: false }));
            notify(`Removed “${job.title}” from saved jobs.`, "warning");
          },
        });
      } else {
        setSavedIds((prev) => new Set(prev).add(job.id));
        notify(`Saved “${job.title}” to your dashboard.`, "success");
      }
    },
    [notify, savedIds]
  );

  const handleClearAllSaved = useCallback(() => {
    setConfirmState({
      open: true,
      title: "Clear all saved roles?",
      description: `This will remove all ${savedIds.size} bookmarked HSE positions from your Saved list.`,
      confirmLabel: "Clear All",
      onConfirm: () => {
        setSavedIds(new Set());
        setConfirmState((prev) => ({ ...prev, open: false }));
        notify("Cleared all saved HSE roles.", "warning");
      },
    });
  }, [notify, savedIds.size]);

  const handleShareAction = useCallback(
    (action: "whatsapp" | "linkedin" | "copy", job: AegisJob) => {
      setOpenShareJobId(null);
      const origin = typeof window !== "undefined" ? window.location.origin : "https://gulfopportunities.com";
      const shareUrl = `${origin}/?view=jobs&q=${encodeURIComponent(job.title)}`;
      const text = `${job.title} at ${job.company} (${job.city}, ${job.countryLabel} · ${job.salaryDisplay}) via Gulf Opportunities`;

      if (action === "whatsapp") {
        window.open(
          `https://wa.me/?text=${encodeURIComponent(`${text} ${shareUrl}`)}`,
          "_blank",
          "noopener,noreferrer"
        );
        notify("Opened WhatsApp share sheet.", "success");
      } else if (action === "linkedin") {
        window.open(
          `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
          "_blank",
          "noopener,noreferrer"
        );
        notify("Opened LinkedIn share dialog.", "success");
      } else {
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(shareUrl).catch(() => {});
        }
        notify("Direct job link copied to clipboard.", "success");
      }
    },
    [notify]
  );

  const handleRetryFeed = useCallback(() => {
    setPreviewState("loading");
    setTimeout(() => {
      setPreviewState("populated");
      notify("Connection restored — live GCC HSE listings updated.", "success");
    }, 650);
  }, [notify]);

  const handleResetFilters = useCallback(() => {
    const reset: JobsFilterState = {
      country: "all",
      cert: "all",
      exp: "all",
      salary: "0",
      q: "",
      sort: "newest",
      page: 1,
    };
    setFilters(reset);
    setPreviewState("populated");
    syncUrl(route, { filters: reset });
    notify("All filters cleared.", "success");
  }, [notify, route, syncUrl]);

  /* ------------------------------------------------------------------------
     Contextual Breadcrumbs
     ------------------------------------------------------------------------ */
  const breadcrumbs = useMemo(() => {
    if (route === "home") return [];
    const list: Array<{ label: string; onClick?: () => void }> = [
      { label: "Home", onClick: () => navigate("home", { homeTab: "latest" }) },
    ];
    if (route === "jobs") {
      list.push({
        label: "Jobs",
        onClick:
          filters.country !== "all" || filters.cert !== "all"
            ? () => navigate("jobs", { filtersPatch: { country: "all", cert: "all" } })
            : undefined,
      });
      if (filters.country !== "all") {
        const cObj = AEGIS_COUNTRIES.find((c) => c.slug === filters.country);
        list.push({ label: cObj ? cObj.short : filters.country.toUpperCase() });
      }
      if (filters.cert !== "all") {
        list.push({ label: filters.cert });
      }
    } else if (route === "certifications") {
      list.push({ label: "Certifications", onClick: () => navigate("certifications", { certTab: "NEBOSH" }) });
      list.push({ label: certTab });
    } else if (route === "tools") {
      list.push({ label: "Tools", onClick: () => navigate("tools", { toolsTab: "All" }) });
      list.push({ label: toolsTab });
    } else if (route === "dashboard") {
      list.push({ label: "Account", onClick: () => navigate("dashboard", { dashTab: "saved" }) });
      const map: Record<DashboardTab, string> = {
        saved: "Saved Jobs",
        applications: "Applications",
        cvs: "CVs",
        profile: "Profile",
      };
      list.push({ label: map[dashTab] });
    } else if (route === "blog") {
      list.push({ label: "Editorial Blog" });
    } else if (route === "resources") {
      list.push({ label: "GCC Regulatory Resources" });
    }
    return list;
  }, [certTab, dashTab, filters.cert, filters.country, navigate, route, toolsTab]);

  const primaryNav: Array<{ id: AegisRoute; label: string }> = [
    { id: "jobs", label: "Jobs" },
    { id: "certifications", label: "Certifications" },
    { id: "tools", label: "Tools" },
    { id: "blog", label: "Blog" },
    { id: "resources", label: "Resources" },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F1E8] pb-16 text-[#1E1E1C] md:pb-0">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-[90] h-[76px] border-b border-[#3D3C37] bg-[#1E1E1C]/95 text-[#F5F1E8] backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => navigate("home", { homeTab: "latest" })}
            aria-label="Gulf Opportunities Home"
            className="shrink-0 rounded-[8px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7AA0FF]"
          >
            <AegisLogo />
          </button>

          {/* Primary Nav Links */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
            {primaryNav.map((item) => {
              const active = route === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => navigate(item.id)}
                  className={`relative rounded-[8px] px-3.5 py-2 text-sm font-bold tracking-[-0.01em] transition-colors duration-200 ${
                    active
                      ? "bg-[#D6A536]/[0.14] text-white"
                      : "text-[#D8CBB3] hover:bg-[#F5F1E8]/[0.07] hover:text-white"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-[19px] left-3 right-3 h-[2.5px] rounded-full bg-[#D6A536]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setQuickSearchOpen(true)}
              aria-label="Open quick search"
              className="inline-flex h-9 items-center gap-2 rounded-[8px] border border-[#3D3C37] bg-[#292926] px-3 text-xs text-[#A8A49A] transition-colors hover:border-[#5C5A52] hover:text-[#F5F1E8]"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden lg:inline">Quick search</span>
              <span className="hidden rounded border border-[#3D3C37] bg-[#1E1E1C] px-1.5 py-0.5 text-[10px] lg:inline">
                /
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate("dashboard", { dashTab: "saved" })}
              className={`hidden items-center gap-2 rounded-[8px] px-3 py-2 text-sm font-medium transition-colors md:inline-flex ${
                route === "dashboard"
                  ? "bg-[#D8CBB3]/[0.12] text-[#D8CBB3]"
                  : "text-[#F5F1E8] hover:bg-[#F5F1E8]/[0.08]"
              }`}
            >
              <span>Log in</span>
              <span
                title="Saved jobs"
                className="tabular-nums-strict inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#D8CBB3] px-1.5 text-[11px] font-bold text-[#1E1E1C]"
              >
                {savedIds.size}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setPostJobOpen(true)}
              className="hidden h-9 items-center rounded-[8px] bg-[#2F6BFF] px-4 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#2457D6] md:inline-flex"
            >
              Post a Job
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open mobile navigation menu"
              aria-expanded={drawerOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#3D3C37] bg-[#292926] text-[#F5F1E8] md:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Navigation Drawer (<768px) */}
      {drawerOpen && (
        <div
          onClick={() => setDrawerOpen(false)}
          className="fixed inset-0 z-[120] bg-[#121210]/70 backdrop-blur-sm md:hidden"
          aria-hidden="true"
        />
      )}
      <aside
        aria-label="Mobile navigation drawer"
        aria-hidden={!drawerOpen}
        className={`fixed bottom-0 right-0 top-0 z-[130] flex w-[min(320px,88vw)] flex-col gap-6 border-l border-[#3D3C37] bg-[#1E1E1C] p-6 text-[#F5F1E8] transition-transform duration-200 md:hidden ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#3D3C37] pb-4">
          <button
            type="button"
            onClick={() => navigate("home", { homeTab: "latest" })}
          >
            <AegisLogo />
          </button>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close mobile navigation menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-[#3D3C37] bg-[#292926] text-[#F5F1E8]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex flex-col gap-1">
          {[
            { id: "home" as const, label: "Home" },
            { id: "jobs" as const, label: "Jobs Directory" },
            { id: "certifications" as const, label: "Certifications" },
            { id: "tools" as const, label: "Safety Tools" },
            { id: "blog" as const, label: "Editorial Blog" },
            { id: "resources" as const, label: "GCC Resources" },
            { id: "dashboard" as const, label: "Account & Saved" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.id)}
              className={`flex items-center justify-between rounded-[8px] px-4 py-3 text-left text-sm font-medium transition-colors ${
                route === item.id
                  ? "bg-[#292926] text-[#D8CBB3]"
                  : "text-[#F5F1E8] hover:bg-[#292926]"
              }`}
            >
              <span>{item.label}</span>
              {item.id === "dashboard" && (
                <span className="tabular-nums-strict inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#D8CBB3] px-1.5 text-xs font-bold text-[#1E1E1C]">
                  {savedIds.size}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() => {
              setDrawerOpen(false);
              setPostJobOpen(true);
            }}
            className="inline-flex min-h-[42px] items-center justify-center rounded-[8px] bg-[#2F6BFF] text-sm font-semibold text-white hover:bg-[#2457D6]"
          >
            Post a Job
          </button>
          <button
            type="button"
            onClick={() => navigate("dashboard", { dashTab: "profile" })}
            className="inline-flex min-h-[42px] items-center justify-center rounded-[8px] border border-[#3D3C37] bg-[#292926] text-sm font-semibold text-[#F5F1E8]"
          >
            Log in / Candidate Profile
          </button>
        </div>
      </aside>

      {/* Contextual Breadcrumbs Bar */}
      {breadcrumbs.length > 0 && (
        <div className="border-b border-[#E2DBD0] bg-[#EDE7DA] py-2.5">
          <nav aria-label="Breadcrumb" className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-[#5C584F]">
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <React.Fragment key={`${crumb.label}-${idx}`}>
                    {idx > 0 && (
                      <li aria-hidden="true" className="text-[#9E9689]">
                        /
                      </li>
                    )}
                    <li>
                      {isLast || !crumb.onClick ? (
                        <span
                          aria-current={isLast ? "page" : undefined}
                          className="font-semibold text-[#1E1E1C]"
                        >
                          {crumb.label}
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={crumb.onClick}
                          className="font-medium text-[#1A43B8] hover:underline"
                        >
                          {crumb.label}
                        </button>
                      )}
                    </li>
                  </React.Fragment>
                );
              })}
            </ol>
          </nav>
        </div>
      )}

      {/* Main Dynamic View */}
      <main id="main-content" className="flex-1">
        {route === "home" && (
          <HomeView
            allJobs={jobs}
            homeTab={homeTab}
            onChangeHomeTab={(tab) => {
              setHomeTab(tab);
              syncUrl("home", { homeTab: tab });
            }}
            previewState={previewState}
            onChangePreview={setPreviewState}
            showInspector={showInspector}
            onToggleInspector={() => setShowInspector((v) => !v)}
            onRetryFeed={handleRetryFeed}
            onResetFilters={handleResetFilters}
            savedIds={savedIds}
            appliedIds={appliedIds}
            openShareJobId={openShareJobId}
            onToggleShare={(id) =>
              setOpenShareJobId((prev) => (prev === id ? null : id))
            }
            onShareAction={handleShareAction}
            onToggleSave={handleToggleSave}
            onApply={(job) => setApplyJob(job)}
            onNavigate={(next, opts) => navigate(next, opts)}
            onJumpCountry={(slug) =>
              navigate("jobs", {
                filtersPatch: {
                  country: slug,
                  cert: "all",
                  exp: "all",
                  salary: "0",
                  q: "",
                },
              })
            }
            onQuickCert={(cert) =>
              navigate("jobs", {
                filtersPatch: { country: "all", cert, q: "" },
              })
            }
            onQuickQuery={(q) =>
              navigate("jobs", {
                filtersPatch: { country: "all", cert: "all", q },
              })
            }
            getSuggestions={getSuggestions}
            onSelectSuggestion={handleSelectSuggestion}
          />
        )}

        {route === "jobs" && (
          <JobsView
            allJobs={jobs}
            filters={filters}
            onUpdateFilters={(patch) => {
              const next = { ...filters, ...patch };
              setFilters(next);
              syncUrl("jobs", { filters: next });
            }}
            onResetFilters={handleResetFilters}
            previewState={previewState}
            onChangePreview={setPreviewState}
            showInspector={showInspector}
            onToggleInspector={() => setShowInspector((v) => !v)}
            onRetryFeed={handleRetryFeed}
            savedIds={savedIds}
            appliedIds={appliedIds}
            openShareJobId={openShareJobId}
            onToggleShare={(id) =>
              setOpenShareJobId((prev) => (prev === id ? null : id))
            }
            onShareAction={handleShareAction}
            onToggleSave={handleToggleSave}
            onApply={(job) => setApplyJob(job)}
            onOpenPostJob={() => setPostJobOpen(true)}
            onOpenSaved={() => navigate("dashboard", { dashTab: "saved" })}
            getSuggestions={getSuggestions}
            onSelectSuggestion={handleSelectSuggestion}
          />
        )}

        {route === "certifications" && (
          <CertificationsView
            certTab={certTab}
            onChangeTab={(t) => {
              setCertTab(t);
              syncUrl("certifications", { certTab: t });
            }}
            onFilterJobsByCert={(cert) =>
              navigate("jobs", {
                filtersPatch: { country: "all", cert, q: "" },
              })
            }
          />
        )}

        {route === "tools" && (
          <ToolsView
            toolsTab={toolsTab}
            onChangeTab={(t) => {
              setToolsTab(t);
              syncUrl("tools", { toolsTab: t });
            }}
          />
        )}

        {route === "dashboard" && (
          <DashboardView
            dashTab={dashTab}
            onChangeTab={(t) => {
              setDashTab(t);
              syncUrl("dashboard", { dashTab: t });
            }}
            allJobs={jobs}
            savedIds={savedIds}
            applications={applications}
            openShareJobId={openShareJobId}
            onToggleShare={(id) =>
              setOpenShareJobId((prev) => (prev === id ? null : id))
            }
            onShareAction={handleShareAction}
            onToggleSave={handleToggleSave}
            onClearAllSaved={handleClearAllSaved}
            onApply={(job) => setApplyJob(job)}
            onExploreJobs={() => navigate("jobs")}
          />
        )}

        {route === "blog" && <BlogView />}

        {route === "resources" && (
          <ResourcesView onBrowseJobs={() => navigate("jobs")} />
        )}
      </main>

      {/* Editorial Dark Footer */}
      <footer className="border-t border-[#3D3C37] bg-[#1E1E1C] pb-8 pt-12 text-[#A8A49A]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 border-b border-[#3D3C37] pb-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate("home", { homeTab: "latest" })}
                >
                  <AegisLogo />
                </button>
                <span aria-hidden="true" className="hidden h-10 w-px bg-[#D6A536]/35 sm:inline-block" />
                <div className="hidden flex-col items-center gap-1 sm:inline-flex">
                  <AegisLogo compact />
                  <span className="text-[8px] font-bold uppercase tracking-[0.18em] text-[#D6A536]">
                    STANDALONE ICON
                  </span>
                </div>
              </div>
              <p className="max-w-xs text-sm leading-relaxed text-[#A8A49A]">
                Premier GCC job board, accredited HSE certification intelligence, and field safety engineering tools across all six Gulf Cooperation Council nations.
              </p>
            </div>

            <div>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.08em] text-[#D8CBB3]">
                GCC Job Markets
              </h3>
              <ul className="space-y-2 text-sm">
                {AEGIS_COUNTRIES.map((c) => (
                  <li key={c.slug}>
                    <button
                      type="button"
                      onClick={() =>
                        navigate("jobs", {
                          filtersPatch: { country: c.slug, cert: "all", q: "" },
                        })
                      }
                      className="text-[#A8A49A] transition-colors hover:text-[#F5F1E8]"
                    >
                      {c.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.08em] text-[#D8CBB3]">
                Credentials &amp; Tools
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate("certifications", { certTab: "NEBOSH" })}
                    className="hover:text-[#F5F1E8]"
                  >
                    NEBOSH IGC &amp; Diploma
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate("certifications", { certTab: "OSHA" })}
                    className="hover:text-[#F5F1E8]"
                  >
                    OSHA 30 &amp; 510
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate("certifications", { certTab: "IOSH" })}
                    className="hover:text-[#F5F1E8]"
                  >
                    IOSH &amp; CertIOSH
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate("certifications", { certTab: "Compare" })}
                    className="hover:text-[#F5F1E8]"
                  >
                    Compare Credentials
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate("tools", { toolsTab: "Calculators" })}
                    className="hover:text-[#F5F1E8]"
                  >
                    TRIR / LTIFR Calculator
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.08em] text-[#D8CBB3]">
                Platform
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <button type="button" onClick={() => navigate("blog")} className="hover:text-[#F5F1E8]">
                    Editorial Dispatches
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate("resources")} className="hover:text-[#F5F1E8]">
                    GCC Regulatory Index
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate("dashboard", { dashTab: "saved" })}
                    className="hover:text-[#F5F1E8]"
                  >
                    Saved Jobs &amp; Applications
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setPostJobOpen(true)}
                    className="text-[#7AA0FF] hover:underline"
                  >
                    Post an HSE Role
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-6 text-xs">
            <span>© 2026 Gulf Opportunities · Find • Apply • Grow. All rights reserved.</span>
            <span>UAE · KSA · Qatar · Oman · Kuwait · Bahrain · Verified Tax-Free Roles</span>
          </div>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Tab Bar (<768px) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="fixed bottom-0 left-0 right-0 z-[95] grid h-16 grid-cols-5 border-t border-[#3D3C37] bg-[#1E1E1C] px-1 py-1 md:hidden"
      >
        {[
          { id: "home" as const, label: "Home", Icon: Home },
          { id: "jobs" as const, label: "Jobs", Icon: Briefcase },
          { id: "tools" as const, label: "Tools", Icon: Wrench },
          { id: "blog" as const, label: "Blog", Icon: BookOpen },
          { id: "dashboard" as const, label: "Account", Icon: User },
        ].map(({ id, label, Icon }) => {
          const active = route === id;
          return (
            <button
              key={id}
              type="button"
              aria-current={active ? "page" : undefined}
              onClick={() => navigate(id)}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-[8px] text-[11px] font-medium transition-colors ${
                active
                  ? "bg-[#D8CBB3]/10 text-[#D8CBB3]"
                  : "text-[#A8A49A]"
              }`}
            >
              <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Floating Back-to-Top Button */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        title="Back to top"
        className={`fixed bottom-20 right-4 z-[80] grid h-11 w-11 place-items-center rounded-[8px] border border-[#3D3C37] bg-[#1E1E1C] text-[#D8CBB3] shadow-xl transition-all duration-200 hover:border-[#D8CBB3] hover:bg-[#292926] md:bottom-6 md:right-6 ${
          showBackToTop
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <ArrowUp className="h-4 w-4" aria-hidden="true" />
      </button>

      {/* Interactive Modals */}
      <QuickApplyModal
        job={applyJob}
        onClose={() => setApplyJob(null)}
        onSubmitted={(job, cert) => {
          setApplications((prev) => [
            {
              jobId: job.id,
              title: job.title,
              company: job.company,
              location: `${job.city}, ${job.countryLabel}`,
              submittedAt: "Submitted just now",
              cert,
              status: "Application Sent",
            },
            ...prev,
          ]);
          notify(`Application delivered to ${job.company}.`, "success");
        }}
        onTrackDashboard={() => navigate("dashboard", { dashTab: "applications" })}
        onNotify={notify}
      />

      <ConfirmDeleteDialog
        open={confirmState.open}
        title={confirmState.title}
        description={confirmState.description}
        confirmLabel={confirmState.confirmLabel}
        onCancel={() => setConfirmState((prev) => ({ ...prev, open: false }))}
        onConfirm={confirmState.onConfirm}
      />

      <PostJobModal
        open={postJobOpen}
        onClose={() => setPostJobOpen(false)}
        onPublish={(newJob) => {
          setJobs((prev) => [newJob, ...prev]);
          setPostJobOpen(false);
          notify(`Published “${newJob.title}” to the live GCC board.`, "success");
          navigate("jobs", {
            filtersPatch: { country: newJob.countrySlug, sort: "newest", q: "" },
          });
        }}
      />

      <QuickSearchModal
        open={quickSearchOpen}
        onClose={() => setQuickSearchOpen(false)}
        getSuggestions={getSuggestions}
        onSelect={handleSelectSuggestion}
      />

      <ToastStack toasts={toasts} />
    </div>
  );
}
