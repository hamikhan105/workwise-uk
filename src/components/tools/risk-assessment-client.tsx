"use client";

import React, { useMemo, useState } from "react";
import { Printer, ShieldAlert } from "lucide-react";
import { calculateRiskAssessment, type RiskBand } from "@/lib/calculators/risk-assessment";
import { Button } from "@/components/ui/button";

const LIKELIHOOD_LABELS = [
  "1 — Rare (May occur in exceptional cases)",
  "2 — Unlikely (Could occur occasionally)",
  "3 — Possible (Might occur during project)",
  "4 — Likely (Will probably occur)",
  "5 — Almost Certain (Expected frequently)",
];

const SEVERITY_LABELS = [
  "1 — Negligible (First aid only / minor delay)",
  "2 — Minor (Medical treatment, no lost time)",
  "3 — Moderate (Lost Time Injury / reversible harm)",
  "4 — Major (Permanent disability / severe injury)",
  "5 — Catastrophic (Fatality / multiple casualties)",
];

function bandBadgeClass(band: RiskBand): string {
  switch (band) {
    case "Low":
      return "border-emerald-500/40 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400";
    case "Medium":
      return "border-amber-500/40 bg-amber-500/15 text-amber-600 dark:text-amber-400";
    case "High":
      return "border-orange-500/40 bg-orange-500/15 text-orange-600 dark:text-orange-400";
    case "Critical":
      return "border-red-500/40 bg-red-500/15 text-red-600 dark:text-red-400";
  }
}

export function RiskAssessmentClient() {
  const [taskName, setTaskName] = useState("Steel Erection at 6m Elevation");
  const [hazardDesc, setHazardDesc] = useState("Fall from height & dropped tools");
  const [controls, setControls] = useState(
    "Engineering: Inspected green-tag scaffold with guardrails & toe-boards.\nAdministrative: Working at Height PTW, exclusion zone below, pre-shift TBT.\nPPE: Full-body harness with 100% tie-off, chin-strap hard hat, tool lanyards."
  );

  const [initialLikelihood, setInitialLikelihood] = useState(4);
  const [initialSeverity, setInitialSeverity] = useState(5);
  const [residualLikelihood, setResidualLikelihood] = useState(2);
  const [residualSeverity, setResidualSeverity] = useState(3);

  const result = useMemo(
    () =>
      calculateRiskAssessment({
        initialLikelihood,
        initialSeverity,
        residualLikelihood,
        residualSeverity,
      }),
    [initialLikelihood, initialSeverity, residualLikelihood, residualSeverity]
  );

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Inputs */}
        <section className="space-y-5 rounded-md border border-hairline/20 bg-surface p-6 lg:col-span-7">
          <h2 className="text-lg font-semibold text-ink">1. Hazard &amp; ISO 45001 Controls</h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="ra-task" className="block text-xs font-medium text-ink">
                Work Activity / Task
              </label>
              <input
                id="ra-task"
                type="text"
                value={taskName}
                onChange={(e) => setTaskName(e.target.value)}
                className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
              />
            </div>
            <div>
              <label htmlFor="ra-hazard" className="block text-xs font-medium text-ink">
                Primary Hazard Identified
              </label>
              <input
                id="ra-hazard"
                type="text"
                value={hazardDesc}
                onChange={(e) => setHazardDesc(e.target.value)}
                className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-hairline/15 pt-4 sm:grid-cols-2">
            <div>
              <label htmlFor="ra-init-l" className="block text-xs font-medium text-ink">
                Initial Likelihood (Before Controls)
              </label>
              <select
                id="ra-init-l"
                value={initialLikelihood}
                onChange={(e) => setInitialLikelihood(Number(e.target.value))}
                className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-2.5 text-xs text-ink"
              >
                {LIKELIHOOD_LABELS.map((lbl, idx) => (
                  <option key={lbl} value={idx + 1}>{lbl}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="ra-init-s" className="block text-xs font-medium text-ink">
                Initial Severity (Before Controls)
              </label>
              <select
                id="ra-init-s"
                value={initialSeverity}
                onChange={(e) => setInitialSeverity(Number(e.target.value))}
                className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-2.5 text-xs text-ink"
              >
                {SEVERITY_LABELS.map((lbl, idx) => (
                  <option key={lbl} value={idx + 1}>{lbl}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="ra-controls" className="block text-xs font-medium text-ink">
              Control Measures (Elimination → Substitution → Engineering → Administrative → PPE)
            </label>
            <textarea
              id="ra-controls"
              rows={4}
              value={controls}
              onChange={(e) => setControls(e.target.value)}
              className="mt-1 w-full rounded border border-hairline/25 bg-canvas p-3 text-xs leading-relaxed text-ink"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-hairline/15 pt-4 sm:grid-cols-2">
            <div>
              <label htmlFor="ra-res-l" className="block text-xs font-medium text-ink">
                Residual Likelihood (After Controls)
              </label>
              <select
                id="ra-res-l"
                value={residualLikelihood}
                onChange={(e) => setResidualLikelihood(Number(e.target.value))}
                className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-2.5 text-xs text-ink"
              >
                {LIKELIHOOD_LABELS.map((lbl, idx) => (
                  <option key={lbl} value={idx + 1}>{lbl}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="ra-res-s" className="block text-xs font-medium text-ink">
                Residual Severity (After Controls)
              </label>
              <select
                id="ra-res-s"
                value={residualSeverity}
                onChange={(e) => setResidualSeverity(Number(e.target.value))}
                className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-2.5 text-xs text-ink"
              >
                {SEVERITY_LABELS.map((lbl, idx) => (
                  <option key={lbl} value={idx + 1}>{lbl}</option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Live Output & 5x5 Matrix */}
        <section className="space-y-5 rounded-md border border-hairline/20 bg-surface p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-ink">2. Risk Rating Output</h2>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="no-print"
              onClick={() => window.print()}
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" /> Print JSA
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded border border-hairline/20 bg-canvas p-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                Initial Risk (L × S)
              </p>
              <p className="mt-1 font-mono text-3xl font-bold text-ink">
                {result.initialScore}
                <span className="text-xs font-normal text-ink-subtle"> / 25</span>
              </p>
              <span
                className={`mt-2 inline-block rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${bandBadgeClass(
                  result.initialBand
                )}`}
              >
                {result.initialBand}
              </span>
            </div>

            <div className="rounded border border-hairline/20 bg-canvas p-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                Residual Risk (L × S)
              </p>
              <p className="mt-1 font-mono text-3xl font-bold text-ink">
                {result.residualScore}
                <span className="text-xs font-normal text-ink-subtle"> / 25</span>
              </p>
              <span
                className={`mt-2 inline-block rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${bandBadgeClass(
                  result.residualBand
                )}`}
              >
                {result.residualBand}
              </span>
            </div>
          </div>

          <div className="rounded border border-hairline/20 bg-canvas p-4 text-xs leading-relaxed text-ink-muted">
            <p className="font-semibold text-ink">
              Risk Reduction: {result.riskReductionPercent}% · ALARP Status:{" "}
              {result.isAlarpAcceptable ? "Acceptable with Controls" : "Further Controls Required"}
            </p>
            <p className="mt-1.5">{result.residualAction}</p>
          </div>

          {/* Interactive 5x5 Matrix Visual */}
          <div>
            <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
              5×5 Matrix (Rows: Likelihood 5→1 · Cols: Severity 1→5)
            </p>
            <div className="grid grid-cols-5 gap-1 font-mono text-xs">
              {[5, 4, 3, 2, 1].map((l) =>
                [1, 2, 3, 4, 5].map((s) => {
                  const score = l * s;
                  const isInit = l === initialLikelihood && s === initialSeverity;
                  const isRes = l === residualLikelihood && s === residualSeverity;
                  const color =
                    score <= 4
                      ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300"
                      : score <= 9
                        ? "bg-amber-500/20 text-amber-700 dark:text-amber-300"
                        : score <= 15
                          ? "bg-orange-500/25 text-orange-700 dark:text-orange-300"
                          : "bg-red-500/25 text-red-700 dark:text-red-300";

                  return (
                    <div
                      key={`${l}-${s}`}
                      className={`flex h-10 flex-col items-center justify-center rounded border text-center ${color} ${
                        isRes
                          ? "border-2 border-electric font-bold"
                          : isInit
                            ? "border-2 border-ink font-bold"
                            : "border-hairline/15"
                      }`}
                    >
                      <span>{score}</span>
                      {isRes ? <span className="text-[8px]">RES</span> : isInit ? <span className="text-[8px]">INIT</span> : null}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="flex items-start gap-2 text-[11px] text-ink-subtle">
            <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              Formula: Risk Rating = Likelihood (1–5) × Severity (1–5). Always verify against your operator&apos;s project-specific RAM matrix (ADNOC, Aramco, QCS, PDO).
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
