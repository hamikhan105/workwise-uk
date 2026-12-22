"use client";

import React, { useMemo, useState } from "react";
import { Calculator, Info, ShieldCheck } from "lucide-react";
import { calculateUaeGratuity } from "@/lib/calculators/uae-gratuity";
import { trackEvent } from "@/lib/analytics";
import { Button } from "@/components/ui/button";

const PRESETS = [
  { label: "3 yrs · 10,000 AED", basic: 10000, years: 3, months: 0, unpaid: 0 },
  { label: "7 yrs · 12,000 AED", basic: 12000, years: 7, months: 0, unpaid: 0 },
  { label: "4 yrs 6 mos · 8,500 AED", basic: 8500, years: 4, months: 6, unpaid: 0 },
  { label: "26 yrs Cap Test · 10,000 AED", basic: 10000, years: 26, months: 0, unpaid: 0 },
];

export function UaeGratuityClient() {
  const [basicSalary, setBasicSalary] = useState("10000");
  const [years, setYears] = useState("5");
  const [months, setMonths] = useState("0");
  const [days, setDays] = useState("0");
  const [unpaidLeaveDays, setUnpaidLeaveDays] = useState("0");

  const result = useMemo(
    () =>
      calculateUaeGratuity({
        monthlyBasicSalaryAed: Number(basicSalary),
        years: Number(years),
        months: Number(months),
        days: Number(days),
        unpaidLeaveDays: Number(unpaidLeaveDays),
      }),
    [basicSalary, years, months, days, unpaidLeaveDays]
  );

  const applyPreset = (p: (typeof PRESETS)[number]) => {
    setBasicSalary(String(p.basic));
    setYears(String(p.years));
    setMonths(String(p.months));
    setDays("0");
    setUnpaidLeaveDays(String(p.unpaid));
    trackEvent("tool_use", {
      entityType: "tool",
      entityId: "uae-gratuity-calculator",
      metadata: { preset: p.label },
    });
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Inputs */}
      <div className="space-y-5 rounded-md border border-hairline/20 bg-surface p-6 lg:col-span-5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">
            Quick Sample Scenarios
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => applyPreset(p)}
                className="rounded border border-hairline/25 bg-canvas px-2.5 py-1 text-xs text-ink-muted hover:border-electric hover:text-ink"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4 border-t border-hairline/15 pt-4">
          <div>
            <label htmlFor="uae-basic" className="block text-xs font-medium text-ink">
              Last Drawn Monthly Basic Salary (AED) *
            </label>
            <input
              id="uae-basic"
              type="number"
              min={1}
              step="100"
              value={basicSalary}
              onChange={(e) => setBasicSalary(e.target.value)}
              className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink focus:border-electric focus:outline-none"
            />
            <p className="mt-1 text-[11px] text-ink-subtle">
              Enter basic wage only (exclude housing, transport, and site allowances).
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label htmlFor="uae-years" className="block text-xs font-medium text-ink">
                Years
              </label>
              <input
                id="uae-years"
                type="number"
                min={0}
                max={60}
                value={years}
                onChange={(e) => setYears(e.target.value)}
                className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
              />
            </div>
            <div>
              <label htmlFor="uae-months" className="block text-xs font-medium text-ink">
                Months
              </label>
              <input
                id="uae-months"
                type="number"
                min={0}
                max={11}
                value={months}
                onChange={(e) => setMonths(e.target.value)}
                className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
              />
            </div>
            <div>
              <label htmlFor="uae-days" className="block text-xs font-medium text-ink">
                Extra Days
              </label>
              <input
                id="uae-days"
                type="number"
                min={0}
                max={364}
                value={days}
                onChange={(e) => setDays(e.target.value)}
                className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
              />
            </div>
          </div>

          <div>
            <label htmlFor="uae-unpaid" className="block text-xs font-medium text-ink">
              Unpaid Leave Days (Deducted per Art. 51)
            </label>
            <input
              id="uae-unpaid"
              type="number"
              min={0}
              value={unpaidLeaveDays}
              onChange={(e) => setUnpaidLeaveDays(e.target.value)}
              className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
            />
          </div>

          <Button
            type="button"
            variant="primary"
            size="md"
            className="w-full"
            onClick={() =>
              trackEvent("tool_use", {
                entityType: "tool",
                entityId: "uae-gratuity-calculator",
              })
            }
          >
            <Calculator className="h-4 w-4" aria-hidden="true" />
            Recalculate Estimate
          </Button>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-5 rounded-md border border-hairline/20 bg-surface p-6 sm:p-8 lg:col-span-7">
        {!result.valid ? (
          <div role="alert" className="rounded border border-red-500/35 bg-red-500/10 p-4 text-sm text-red-300">
            {result.error}
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-hairline/15 pb-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">
                  Estimated End-of-Service Gratuity
                </p>
                <p className="mt-2 font-mono text-4xl font-semibold tracking-tight text-sand-ink dark:text-sand sm:text-5xl">
                  AED {result.totalGratuityAed.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded border border-hairline/20 bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink-muted">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                {result.eligible ? "Eligible (≥ 1 yr)" : "Under 1 Year"}
              </span>
            </div>

            {result.isCapped ? (
              <div className="flex items-start gap-2.5 rounded border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs text-ink-muted">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>
                  Statutory 2-year maximum cap applied: AED{" "}
                  {result.statutoryCapAed.toLocaleString("en-US")} (uncapped value was AED{" "}
                  {result.uncappedGratuityAed.toLocaleString("en-US")}).
                </span>
              </div>
            ) : null}

            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded border border-hairline/15 bg-canvas p-3">
                <dt className="font-mono text-[10px] uppercase text-ink-subtle">Daily Basic</dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-ink">
                  AED {result.dailyBasicWageAed.toLocaleString("en-US")}
                </dd>
              </div>
              <div className="rounded border border-hairline/15 bg-canvas p-3">
                <dt className="font-mono text-[10px] uppercase text-ink-subtle">Service Years</dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-ink">
                  {result.effectiveServiceYears} yrs
                </dd>
              </div>
              <div className="rounded border border-hairline/15 bg-canvas p-3">
                <dt className="font-mono text-[10px] uppercase text-ink-subtle">First 5 Yrs (21d)</dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-ink">
                  AED {result.tier1GratuityAed.toLocaleString("en-US")}
                </dd>
              </div>
              <div className="rounded border border-hairline/15 bg-canvas p-3">
                <dt className="font-mono text-[10px] uppercase text-ink-subtle">After 5 Yrs (30d)</dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-ink">
                  AED {result.tier2GratuityAed.toLocaleString("en-US")}
                </dd>
              </div>
            </dl>

            <div className="rounded border border-hairline/15 bg-canvas p-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                Step-by-Step Calculation Breakdown
              </p>
              <ul className="mt-2.5 space-y-1.5 font-mono text-xs text-ink-muted">
                {result.formulaSteps.map((step) => (
                  <li key={step}>• {step}</li>
                ))}
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
