import type { Metadata } from "next";
import { RiskAssessmentClient } from "@/components/tools/risk-assessment-client";
import { ToolSeoFooter } from "@/components/tools/tool-seo-footer";

export const metadata: Metadata = {
  title: "5×5 Risk Assessment Calculator & JSA Matrix (ISO 45001)",
  description:
    "Interactive 5×5 Likelihood × Severity Risk Assessment Calculator with initial & residual risk scoring, ISO 45001 Hierarchy of Controls, and printable JSA output.",
  alternates: { canonical: "/tools/risk-assessment-calculator" },
};

export default function RiskAssessmentCalculatorPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="border-b border-hairline/15 pb-7">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
          — Field Safety Tool · ISO 45001 &amp; HSG65
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-sand-ink dark:text-sand sm:text-5xl">
          5×5 Risk Assessment{" "}
          <em className="font-serif font-normal italic text-ink">Calculator.</em>
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
          Calculate initial and residual risk ratings (Likelihood × Severity), verify ALARP acceptability, and print a clean Job Safety Analysis (JSA) summary directly from your browser.
        </p>
      </div>

      <div className="mt-8">
        <RiskAssessmentClient />
      </div>

      <ToolSeoFooter
        toolSlug="risk-assessment-calculator"
        formulaTitle="5×5 Risk Matrix Formula & ALARP Bands"
        formulaLines={[
          "Initial Risk Rating = Initial Likelihood (1–5) × Initial Severity (1–5)",
          "Residual Risk Rating = Residual Likelihood (1–5) × Residual Severity (1–5)",
          "Risk Reduction (%) = ((Initial Risk − Residual Risk) / Initial Risk) × 100",
          "Risk Bands: 1–4 Low | 5–9 Medium (ALARP Tolerable) | 10–15 High (PTW Required) | 16–25 Critical (Stop Work)",
        ]}
        sourceName="ISO 45001:2018 Clause 6.1.2 & HSE UK HSG65"
        sourceUrl="https://www.hse.gov.uk/simple-health-safety/risk/index.htm"
        lastUpdated="2026-12-23"
        howToSteps={[
          "Enter the specific work activity and primary hazard identified on site.",
          "Select Initial Likelihood (1–5) and Initial Severity (1–5) before additional controls.",
          "Document controls following the ISO 45001 Hierarchy of Controls (Elimination → Substitution → Engineering → Administrative → PPE).",
          "Select Residual Likelihood and Residual Severity after controls are verified, confirm ALARP acceptability, and print the JSA summary.",
        ]}
        faqs={[
          {
            question: "What does ALARP mean in a 5×5 risk assessment?",
            answer:
              "ALARP stands for 'As Low As Reasonably Practicable'. A task should not proceed while residual risk remains Critical (16–25) or High (10–15) without engineering controls and senior permit authorization.",
          },
          {
            question: "Can PPE alone lower Severity in a risk matrix?",
            answer:
              "PPE is the lowest tier in the ISO 45001 Hierarchy of Controls. Elimination, substitution, and engineering controls should always be prioritized before relying on PPE.",
          },
        ]}
        relatedLinks={[
          { label: "TRIR & LTIFR Calculator", href: "/tools/trir-ltifr-calculator" },
          { label: "Safety Observation Tracker", href: "/tools/safety-observation-tracker" },
          { label: "Field Safety Checklists", href: "/tools/safety-checklists" },
          { label: "HSE Document Templates", href: "/tools/hse-templates" },
          { label: "HSE Learning Center", href: "/learning" },
        ]}
      />
    </div>
  );
}
