import type { Metadata } from "next";
import { UaeGratuityClient } from "@/components/tools/uae-gratuity-client";
import { ToolSeoFooter } from "@/components/tools/tool-seo-footer";

export const metadata: Metadata = {
  title: "UAE Gratuity Calculator 2026 (MOHRE Decree-Law No. 33 of 2021)",
  description:
    "Calculate your UAE end-of-service gratuity under Federal Decree-Law No. 33 of 2021 (Article 51). Includes 21-day & 30-day tiers, pro-rata partial years, unpaid leave deduction, and the 2-year cap.",
};

export default function UaeGratuityPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="mb-8 border-b border-hairline/15 pb-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
          — UAE Labor Law Tool · Article 51
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-sand-ink dark:text-sand sm:text-5xl">
          UAE Gratuity{" "}
          <em className="font-serif font-normal italic text-ink">Calculator.</em>
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
          Estimate your private-sector UAE end-of-service benefit based on your last drawn basic salary and continuous service period.
        </p>
      </div>

      <UaeGratuityClient />

      <ToolSeoFooter
        toolSlug="uae-gratuity"
        formulaTitle="UAE Statutory Gratuity Formula (Article 51)"
        formulaLines={[
          "Daily Basic Wage = Monthly Basic Salary ÷ 30",
          "Service < 1 full year ⇒ Gratuity = 0 AED",
          "Years 1 to 5 ⇒ Daily Basic Wage × 21 × min(Effective Service Years, 5)",
          "Years > 5 ⇒ Daily Basic Wage × 30 × max(Effective Service Years − 5, 0)",
          "Statutory Ceiling ⇒ Total Gratuity ≤ Monthly Basic Salary × 24 (2 years' total basic wage)",
        ]}
        sourceName="UAE Ministry of Human Resources & Emiratisation (MOHRE) — Federal Decree-Law No. 33 of 2021, Article 51"
        sourceUrl="https://www.mohre.gov.ae/"
        lastUpdated="2026-12-20"
        howToSteps={[
          "Enter your last drawn monthly basic salary in AED (found in your MOHRE employment contract — exclude housing, transport, or overtime allowances).",
          "Enter your completed years, months, and extra days of continuous service.",
          "Add any unpaid leave days so they are accurately deducted from qualifying service.",
          "Review the step-by-step tier breakdown and statutory 2-year cap check.",
        ]}
        faqs={[
          {
            question: "Does this calculator apply to DIFC or ADGM employees?",
            answer:
              "No. DIFC uses the DEWS savings plan and ADGM has its own employment regulations. This calculator follows UAE mainland & standard free-zone Federal Decree-Law No. 33 of 2021.",
          },
          {
            question: "Are partial years included after 1 year of service?",
            answer:
              "Yes. Once an employee completes at least 1 full year of continuous service, fractions of a year are calculated pro-rata under Article 51.",
          },
          {
            question: "What if I resigned before completing 5 years?",
            answer:
              "Under Federal Decree-Law No. 33 of 2021, resignation no longer reduces gratuity by one-third or two-thirds as under the old law. Full statutory 21/30-day entitlement applies after 1 full year.",
          },
        ]}
        relatedLinks={[
          { label: "Read UAE Gratuity Law Guide", href: "/blog/uae-gratuity-law-guide-2026-article-51" },
          { label: "Browse UAE HSE Jobs", href: "/jobs?country=UAE" },
          { label: "Build a Gulf HSE CV (PDF)", href: "/tools/cv-builder" },
        ]}
      />
    </div>
  );
}
