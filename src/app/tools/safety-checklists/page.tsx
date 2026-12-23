import type { Metadata } from "next";
import { SafetyChecklistsClient } from "@/components/tools/safety-checklists-client";

export const metadata: Metadata = {
  title: "Interactive HSE Inspection Checklists — PPE, Fire Safety, Working at Height & Manual Handling",
  description:
    "Run free interactive site safety inspection checklists for PPE, Fire Safety, Working at Height, and Manual Handling with compliance scoring and printable PDF output.",
  alternates: { canonical: "/tools/safety-checklists" },
};

export default function SafetyChecklistsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="border-b border-hairline/15 pb-7">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
          — Interactive Field Inspections · 4 Core Checklists
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-sand-ink dark:text-sand sm:text-5xl">
          Site safety{" "}
          <em className="font-serif font-normal italic text-ink">checklists.</em>
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
          Inspect PPE, Fire Safety, Working at Height, and Manual Handling compliance with live Pass/Fail scoring, corrective action notes, and clean PDF print formatting.
        </p>
      </div>
      <div className="mt-8">
        <SafetyChecklistsClient />
      </div>
    </div>
  );
}
