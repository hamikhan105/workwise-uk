"use client";

import React, { useMemo, useState } from "react";
import { Printer, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

type ChecklistId = "ppe" | "fire" | "height" | "manual";
type CheckValue = "pass" | "fail" | "na" | "unset";

interface ChecklistDef {
  id: ChecklistId;
  title: string;
  standard: string;
  items: string[];
}

const CHECKLISTS: ChecklistDef[] = [
  {
    id: "ppe",
    title: "PPE Inspection Checklist",
    standard: "OSHA 1926 Subpart E / EN ISO 20345 / ANSI Z87.1",
    items: [
      "Hard hats (EN 397 / ANSI Z89.1) worn by all site personnel with chin straps where working at height.",
      "Safety footwear (steel/composite toe & puncture-resistant midsole) in good condition.",
      "High-visibility reflective vests worn across vehicle and lifting zones.",
      "Impact-rated safety glasses / goggles worn during grinding, chipping, or chemical handling.",
      "Task-specific hand protection (cut-resistant, chemical, or insulated electrical gloves) available and undamaged.",
      "Hearing protection (earplugs/earmuffs) enforced in zones exceeding 85 dB(A).",
      "Respiratory protection (fit-tested N95/P3 or half-mask) used for silica dust, welding fumes, or coatings.",
    ],
  },
  {
    id: "fire",
    title: "Fire Safety Inspection Checklist",
    standard: "NFPA 10 / GCC Civil Defence Life Safety Codes",
    items: [
      "Portable fire extinguishers inspected monthly with valid tag, safety pin, intact seal, and pressure gauge in green zone.",
      "Emergency exit routes, staircases, and assembly points completely unobstructed and clearly illuminated.",
      "Flammable liquids & LPG/acetylene cylinders stored upright, chained, segregated from oxidizers, and shaded from direct GCC sun.",
      "Active Hot Work Permit displayed, combustible materials cleared (min. 11m / 35ft), fire blanket & dedicated Fire Watcher present.",
      "Fire alarm call points and emergency contact numbers clearly posted in multilingual formats.",
      "Electrical distribution boards closed, labeled, ELCB/RCD tested, and free of overloaded extensions.",
      "Housekeeping maintained: oily rags, timber scrap, and packaging removed daily.",
    ],
  },
  {
    id: "height",
    title: "Working at Height Checklist",
    standard: "OSHA 1926 Subpart M / UAE OSHAD CoP 23 / QCS",
    items: [
      "Valid Working at Height Permit and task-specific JSA briefed to crew prior to ascending.",
      "Scaffolding erected by certified scaffolders and displays a valid, signed Green Scaffold Tag (inspected within 7 days).",
      "Guardrails (top rail, mid-rail) and toe-boards installed on all open edges above 1.8m–2.0m.",
      "Full-body harnesses, shock-absorbing lanyards, and SRLs inspected for fraying, burn marks, or damaged hooks.",
      "Certified overhead anchor points verified (min. 22.2 kN / 5,000 lbs per worker) with 100% tie-off maintained.",
      "Tool lanyards used and rigid barricades + warning signage installed below to prevent dropped-object injuries.",
      "Documented emergency suspension-trauma rescue plan and rescue kit available on site.",
    ],
  },
  {
    id: "manual",
    title: "Manual Handling Checklist",
    standard: "HSE UK MAC Tool / ISO 11228 Ergonomics",
    items: [
      "Mechanical lifting aids (trolleys, pallet jacks, hoists, forklifts) considered before manual lifting.",
      "Load weight, center of gravity, sharp edges, and surface temperature assessed prior to lifting.",
      "Two-person team lift or load splitting arranged for items exceeding 20–25 kg or awkward geometry.",
      "Travel pathway cleared of tripping hazards, oil spills, cables, and uneven ramps.",
      "Workers briefed on proper posture: feet shoulder-width apart, bend knees (not back), keep load close to waist, avoid twisting.",
      "Appropriate grip gloves worn and rest breaks scheduled during repetitive handling in high ambient heat.",
    ],
  },
];

export function SafetyChecklistsClient() {
  const [activeId, setActiveId] = useState<ChecklistId>("ppe");
  const [siteName, setSiteName] = useState("");
  const [inspectorName, setInspectorName] = useState("");
  const [values, setValues] = useState<Record<string, CheckValue>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});

  const active = CHECKLISTS.find((c) => c.id === activeId) ?? CHECKLISTS[0];

  const stats = useMemo(() => {
    let pass = 0;
    let fail = 0;
    let na = 0;
    active.items.forEach((_, idx) => {
      const v = values[`${active.id}-${idx}`] ?? "unset";
      if (v === "pass") pass += 1;
      else if (v === "fail") fail += 1;
      else if (v === "na") na += 1;
    });
    const applicable = pass + fail;
    const scorePct = applicable > 0 ? Math.round((pass / applicable) * 100) : null;
    return { pass, fail, na, scorePct };
  }, [active, values]);

  const setItemVal = (idx: number, val: CheckValue) => {
    setValues((prev) => ({ ...prev, [`${active.id}-${idx}`]: val }));
  };

  const resetActive = () => {
    setValues((prev) => {
      const next = { ...prev };
      active.items.forEach((_, idx) => {
        delete next[`${active.id}-${idx}`];
      });
      return next;
    });
    setNotes((prev) => {
      const next = { ...prev };
      active.items.forEach((_, idx) => {
        delete next[`${active.id}-${idx}`];
      });
      return next;
    });
  };

  return (
    <div className="space-y-6">
      {/* Checklist Selector */}
      <div className="no-print flex flex-wrap gap-2">
        {CHECKLISTS.map((cl) => (
          <button
            key={cl.id}
            type="button"
            onClick={() => setActiveId(cl.id)}
            className={`rounded-md border px-3.5 py-2 text-xs font-medium transition-colors ${
              activeId === cl.id
                ? "border-maroon bg-maroon text-white shadow-sm"
                : "border-maroon/25 bg-maroon-light/70 text-maroon hover:border-maroon hover:bg-maroon hover:text-white dark:border-maroon-soft/35 dark:bg-maroon/20 dark:text-[#F9D6DD]"
            }`}
          >
            {cl.title}
          </button>
        ))}
      </div>

      {/* Header & Score Card */}
      <div className="rounded-md border border-hairline/20 bg-surface p-6">
        <div className="flex flex-col justify-between gap-4 border-b border-hairline/15 pb-5 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
              Reference: {active.standard}
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-ink">{active.title}</h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded border border-hairline/20 bg-canvas px-4 py-2 text-center">
              <p className="font-mono text-[10px] uppercase text-ink-subtle">Compliance</p>
              <p className="font-mono text-xl font-bold text-ink">
                {stats.scorePct !== null ? `${stats.scorePct}%` : "—"}
              </p>
            </div>
            <div className="no-print flex gap-2">
              <Button type="button" variant="outline" size="sm" onClick={resetActive}>
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset
              </Button>
              <Button type="button" variant="primary" size="sm" onClick={() => window.print()}>
                <Printer className="h-3.5 w-3.5" aria-hidden="true" /> Print PDF
              </Button>
            </div>
          </div>
        </div>

        {/* Metadata inputs */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <input
            type="text"
            value={siteName}
            onChange={(e) => setSiteName(e.target.value)}
            placeholder="Project / Site Name"
            className="h-9 rounded border border-hairline/25 bg-canvas px-3 text-xs text-ink"
          />
          <input
            type="text"
            value={inspectorName}
            onChange={(e) => setInspectorName(e.target.value)}
            placeholder="Inspector Name & Title"
            className="h-9 rounded border border-hairline/25 bg-canvas px-3 text-xs text-ink"
          />
          <div className="flex items-center justify-end gap-3 font-mono text-xs text-ink-subtle">
            <span className="text-emerald-500">Pass: {stats.pass}</span>
            <span className="text-red-500">Fail: {stats.fail}</span>
            <span>N/A: {stats.na}</span>
          </div>
        </div>

        {/* Checklist Items */}
        <div className="mt-5 space-y-3">
          {active.items.map((text, idx) => {
            const key = `${active.id}-${idx}`;
            const current = values[key] ?? "unset";
            return (
              <div
                key={key}
                className="rounded border border-hairline/15 bg-canvas p-4"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <p className="text-sm text-ink">
                    <span className="mr-2 font-mono text-xs text-ink-subtle">
                      {String(idx + 1).padStart(2, "0")}.
                    </span>
                    {text}
                  </p>
                  <div className="flex shrink-0 gap-1.5">
                    {(
                      [
                        { v: "pass", label: "Pass", cls: "border-emerald-500 bg-emerald-500 text-white" },
                        { v: "fail", label: "Fail", cls: "border-red-500 bg-red-500 text-white" },
                        { v: "na", label: "N/A", cls: "border-ink bg-ink text-canvas" },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.v}
                        type="button"
                        onClick={() => setItemVal(idx, opt.v)}
                        className={`rounded border px-2.5 py-1 text-xs font-medium ${
                          current === opt.v
                            ? opt.cls
                            : "border-hairline/25 bg-surface text-ink-muted hover:text-ink"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
                {current === "fail" ? (
                  <input
                    type="text"
                    value={notes[key] ?? ""}
                    onChange={(e) => setNotes((p) => ({ ...p, [key]: e.target.value }))}
                    placeholder="Record corrective action required & target close-out date..."
                    className="mt-2.5 h-8 w-full rounded border border-red-500/35 bg-surface px-2.5 text-xs text-ink"
                  />
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
