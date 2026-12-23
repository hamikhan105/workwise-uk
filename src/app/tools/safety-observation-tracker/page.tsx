import type { Metadata } from "next";
import { SafetyObservationClient } from "@/components/tools/safety-observation-client";

export const metadata: Metadata = {
  title: "Safety Observation & Near-Miss Tracker — Free HSE Field Log",
  description:
    "Log unsafe acts, unsafe conditions, near misses, and positive observations with corrective action tracking, browser persistence, CSV export, and print reports.",
  alternates: { canonical: "/tools/safety-observation-tracker" },
};

export default function SafetyObservationTrackerPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="border-b border-hairline/15 pb-7">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
          — Site Safety Operations · ISO 45001 Clause 10.2
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-sand-ink dark:text-sand sm:text-5xl">
          Safety Observation{" "}
          <em className="font-serif font-normal italic text-ink">Tracker.</em>
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
          Record site unsafe acts, unsafe conditions, near misses, and positive safety interventions. All entries stay privately in your browser with instant CSV and print export.
        </p>
      </div>
      <div className="mt-8">
        <SafetyObservationClient />
      </div>
    </div>
  );
}
