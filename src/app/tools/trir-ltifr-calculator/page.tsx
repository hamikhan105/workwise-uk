import type { Metadata } from "next";
import { TrirLtifrClient } from "@/components/tools/trir-ltifr-client";
import { ToolSeoFooter } from "@/components/tools/tool-seo-footer";

export const metadata: Metadata = {
  title: "TRIR & LTIFR Calculator — OSHA 200k & IOGP 1M Safety Rates",
  description:
    "Free HSE safety rate calculator for TRIR (OSHA 200,000 hours), LTIFR (IOGP 1,000,000 hours), TRIF, DART Rate, and Severity Rate with step-by-step formulas.",
};

export default function TrirLtifrPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="mb-8 border-b border-hairline/15 pb-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
          — Safety Performance KPI Tool · OSHA &amp; IOGP
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-sand-ink dark:text-sand sm:text-5xl">
          TRIR &amp; LTIFR{" "}
          <em className="font-serif font-normal italic text-ink">Calculator.</em>
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
          Compute OSHA 200,000-hour TRIR/DART and GCC Oil &amp; Gas 1,000,000-hour LTIFR/TRIF figures for monthly project HSE dashboards.
        </p>
      </div>

      <TrirLtifrClient />

      <ToolSeoFooter
        toolSlug="trir-ltifr"
        formulaTitle="OSHA & IOGP Safety Rate Formulas"
        formulaLines={[
          "TRIR (OSHA 200,000 base) = (Total Recordable Incidents × 200,000) ÷ Total Hours Worked",
          "TRIF (GCC / IOGP 1,000,000 base) = (Total Recordable Incidents × 1,000,000) ÷ Total Hours Worked",
          "LTIFR (IOGP 1,000,000 base) = (Lost Time Injuries × 1,000,000) ÷ Total Hours Worked",
          "DART Rate (OSHA) = (DART Cases × 200,000) ÷ Total Hours Worked",
          "Severity Rate = (Total Lost Workdays × Multiplier Base) ÷ Total Hours Worked",
        ]}
        sourceName="OSHA 29 CFR 1904 Recordkeeping Standard & IOGP Safety Performance Indicators"
        sourceUrl="https://www.osha.gov/recordkeeping"
        lastUpdated="2026-12-20"
        howToSteps={[
          "Enter the cumulative man-hours worked across employees and subcontractors for the reporting period.",
          "Enter OSHA-recordable incidents (fatalities, LTI, restricted work, and medical treatment beyond first aid — exclude first-aid-only cases).",
          "Enter Lost Time Injuries (LTI) and select whether your project reports LTIFR on 1,000,000 hours (GCC oil & gas standard) or 200,000 hours (OSHA).",
          "Optionally add DART cases and lost workdays to generate your full monthly safety KPI card.",
        ]}
        faqs={[
          {
            question: "Why do GCC oil & gas projects use 1,000,000 hours instead of 200,000?",
            answer:
              "IOGP and most Middle East national oil operators measure LTIFR and TRIF per 1,000,000 man-hours worked, whereas U.S. OSHA uses 200,000 hours (100 workers × 40 hrs/week × 50 weeks). Multiply a 200k rate by 5 to convert to a 1M base.",
          },
          {
            question: "Should near misses or first aid cases be entered in Recordable Incidents?",
            answer:
              "No. First aid cases and near misses are tracked separately as leading/minor indicators and are not included in OSHA TRIR.",
          },
        ]}
        relatedLinks={[
          { label: "Read TRIR vs LTIFR GCC Guide", href: "/blog/trir-vs-ltifr-gcc-hse-reporting-explained" },
          { label: "Browse Health & Safety & Oil/Gas Jobs", href: "/jobs?category=health-safety" },
          { label: "UAE Gratuity Calculator", href: "/tools/uae-gratuity-calculator" },
        ]}
      />
    </div>
  );
}
