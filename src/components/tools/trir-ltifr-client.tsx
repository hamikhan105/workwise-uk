"use client";

import React, { useMemo, useState } from "react";
import { Gauge } from "lucide-react";
import { calculateSafetyRates } from "@/lib/calculators/safety-rates";
import { trackEvent } from "@/lib/analytics";
import { Button } from "@/components/ui/button";

const SAMPLE_SCENARIOS = [
  {
    label: "500k hrs · 2 Rec · 1 LTI",
    hours: 500000,
    rec: 2,
    lti: 1,
    dart: 1,
    lostDays: 10,
  },
  {
    label: "1.25M hrs · 3 Rec · 1 LTI",
    hours: 1250000,
    rec: 3,
    lti: 1,
    dart: 2,
    lostDays: 15,
  },
  {
    label: "2.5M hrs · Zero LTI Site",
    hours: 2500000,
    rec: 1,
    lti: 0,
    dart: 0,
    lostDays: 0,
  },
];

export function TrirLtifrClient() {
  const [hours, setHours] = useState("500000");
  const [recordables, setRecordables] = useState("2");
  const [ltis, setLtis] = useState("1");
  const [dartCases, setDartCases] = useState("1");
  const [lostWorkdays, setLostWorkdays] = useState("10");
  const [ltifrBase, setLtifrBase] = useState<1000000 | 200000>(1000000);

  const result = useMemo(
    () =>
      calculateSafetyRates({
        totalHoursWorked: Number(hours),
        recordableIncidents: Number(recordables),
        lostTimeInjuries: Number(ltis),
        dartCases: Number(dartCases),
        lostWorkdays: Number(lostWorkdays),
        ltifrBase,
      }),
    [hours, recordables, ltis, dartCases, lostWorkdays, ltifrBase]
  );

  const loadScenario = (s: (typeof SAMPLE_SCENARIOS)[number]) => {
    setHours(String(s.hours));
    setRecordables(String(s.rec));
    setLtis(String(s.lti));
    setDartCases(String(s.dart));
    setLostWorkdays(String(s.lostDays));
    trackEvent("tool_use", {
      entityType: "tool",
      entityId: "trir-ltifr-calculator",
      metadata: { scenario: s.label },
    });
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Inputs */}
      <div className="space-y-5 rounded-md border border-hairline/20 bg-surface p-6 lg:col-span-5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">
            Test Sample Project Data
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {SAMPLE_SCENARIOS.map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => loadScenario(s)}
                className="rounded border border-hairline/25 bg-canvas px-2.5 py-1 text-xs text-ink-muted hover:border-electric hover:text-ink"
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4 border-t border-hairline/15 pt-4">
          <div>
            <label htmlFor="hse-hours" className="block text-xs font-medium text-ink">
              Total Man-Hours Worked *
            </label>
            <input
              id="hse-hours"
              type="number"
              min={1}
              step="10000"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="hse-rec" className="block text-xs font-medium text-ink">
                Recordable Incidents
              </label>
              <input
                id="hse-rec"
                type="number"
                min={0}
                value={recordables}
                onChange={(e) => setRecordables(e.target.value)}
                className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
              />
            </div>

            <div>
              <label htmlFor="hse-lti" className="block text-xs font-medium text-ink">
                Lost Time Injuries (LTI)
              </label>
              <input
                id="hse-lti"
                type="number"
                min={0}
                value={ltis}
                onChange={(e) => setLtis(e.target.value)}
                className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
              />
            </div>

            <div>
              <label htmlFor="hse-dart" className="block text-xs font-medium text-ink">
                DART Cases (Optional)
              </label>
              <input
                id="hse-dart"
                type="number"
                min={0}
                value={dartCases}
                onChange={(e) => setDartCases(e.target.value)}
                className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
              />
            </div>

            <div>
              <label htmlFor="hse-days" className="block text-xs font-medium text-ink">
                Lost Workdays (Optional)
              </label>
              <input
                id="hse-days"
                type="number"
                min={0}
                value={lostWorkdays}
                onChange={(e) => setLostWorkdays(e.target.value)}
                className="mt-1.5 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-ink">LTIFR Multiplier Base</p>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setLtifrBase(1000000)}
                className={`rounded border px-3 py-2 text-xs font-medium transition-colors ${
                  ltifrBase === 1000000
                    ? "border-maroon bg-maroon text-white"
                    : "border-maroon/25 bg-maroon-light/70 text-maroon hover:bg-maroon hover:text-white dark:border-maroon-soft/35 dark:bg-maroon/20 dark:text-[#F9D6DD]"
                }`}
              >
                1,000,000 hrs (GCC / IOGP)
              </button>
              <button
                type="button"
                onClick={() => setLtifrBase(200000)}
                className={`rounded border px-3 py-2 text-xs font-medium transition-colors ${
                  ltifrBase === 200000
                    ? "border-maroon bg-maroon text-white"
                    : "border-maroon/25 bg-maroon-light/70 text-maroon hover:bg-maroon hover:text-white dark:border-maroon-soft/35 dark:bg-maroon/20 dark:text-[#F9D6DD]"
                }`}
              >
                200,000 hrs (OSHA)
              </button>
            </div>
          </div>

          <Button
            type="button"
            variant="primary"
            size="md"
            className="w-full"
            onClick={() =>
              trackEvent("tool_use", {
                entityType: "tool",
                entityId: "trir-ltifr-calculator",
              })
            }
          >
            <Gauge className="h-4 w-4" aria-hidden="true" />
            Update Safety KPIs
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
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-md border border-hairline/20 bg-canvas p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">
                  TRIR (OSHA 200,000 hrs)
                </p>
                <p className="mt-2 font-mono text-4xl font-semibold text-sand-ink dark:text-sand">
                  {result.trirOsha200k.toFixed(2)}
                </p>
                <p className="mt-2 font-mono text-[11px] text-ink-subtle">
                  {result.formulas.trir}
                </p>
              </div>

              <div className="rounded-md border border-hairline/20 bg-canvas p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">
                  LTIFR ({result.ltifrBase.toLocaleString("en-US")} hrs)
                </p>
                <p className="mt-2 font-mono text-4xl font-semibold text-sand-ink dark:text-sand">
                  {result.ltifr.toFixed(2)}
                </p>
                <p className="mt-2 font-mono text-[11px] text-ink-subtle">
                  {result.formulas.ltifr}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded border border-hairline/15 bg-canvas p-4">
                <p className="font-mono text-[10px] uppercase text-ink-subtle">
                  TRIF (1M hrs · GCC EPC)
                </p>
                <p className="mt-1 font-mono text-xl font-semibold text-ink">
                  {result.trifMillion.toFixed(2)}
                </p>
              </div>
              <div className="rounded border border-hairline/15 bg-canvas p-4">
                <p className="font-mono text-[10px] uppercase text-ink-subtle">
                  DART Rate (200k hrs)
                </p>
                <p className="mt-1 font-mono text-xl font-semibold text-ink">
                  {result.dartRate200k.toFixed(2)}
                </p>
              </div>
              <div className="rounded border border-hairline/15 bg-canvas p-4">
                <p className="font-mono text-[10px] uppercase text-ink-subtle">
                  Severity Rate ({result.ltifrBase === 1000000 ? "1M" : "200k"})
                </p>
                <p className="mt-1 font-mono text-xl font-semibold text-ink">
                  {result.severityRate.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="rounded border border-hairline/15 bg-canvas p-4 text-xs leading-relaxed text-ink-muted">
              <p className="font-semibold text-ink">Formula Check Summary</p>
              <ul className="mt-2 space-y-1 font-mono text-[11px] text-ink-subtle">
                <li>• TRIR (200k): {result.formulas.trir}</li>
                <li>• TRIF (1M): {result.formulas.trif}</li>
                <li>• LTIFR: {result.formulas.ltifr}</li>
                <li>• DART: {result.formulas.dart}</li>
                <li>• Severity: {result.formulas.severity}</li>
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
