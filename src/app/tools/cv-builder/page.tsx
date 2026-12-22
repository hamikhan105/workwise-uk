import type { Metadata } from "next";
import { CvBuilderClient } from "@/components/tools/cv-builder-client";
import { ToolSeoFooter } from "@/components/tools/tool-seo-footer";

export const metadata: Metadata = {
  title: "Free Gulf HSE CV Builder (ATS PDF Export)",
  description:
    "Create an ATS-friendly UAE, Saudi Arabia, Qatar, Oman, Kuwait, or Bahrain HSE CV featuring NEBOSH, IOSH, and OSHA certifications and export cleanly to PDF.",
};

export default function CvBuilderPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="no-print mb-8 border-b border-hairline/15 pb-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
          — Free Career Tool · Privacy-First PDF Export
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-sand-ink dark:text-sand sm:text-5xl">
          Gulf HSE CV Builder{" "}
          <em className="font-serif font-normal italic text-ink">(PDF).</em>
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
          Tailored for GCC employers: highlights NEBOSH/IOSH/OSHA credentials, GCC visa status, driving license, and measurable safe man-hours. Zero server storage.
        </p>
      </div>

      <CvBuilderClient />

      <ToolSeoFooter
        toolSlug="cv-builder"
        formulaTitle="ATS Formatting Method & Privacy Architecture"
        formulaLines={[
          "Layout Standard: Single-column ATS-parseable hierarchy (Contact → Summary → HSE Certifications → Experience → Skills → Education).",
          "PDF Engine: Native browser print-to-PDF (@media print) strips site chrome and exports crisp selectable text with zero watermarks.",
          "Data Storage: 100% browser localStorage; Gulf Opportunities never uploads or stores your personal CV data on servers.",
        ]}
        sourceName="GCC EPC & Construction ATS Recruitment Standards"
        lastUpdated="2026-12-20"
        howToSteps={[
          "Replace the pre-filled sample details with your full name, GCC city, visa status, and contact number.",
          "List your verifiable OSHA, IOSH, NEBOSH, and ISO 45001 certifications near the top of the CV.",
          "Add measurable site safety achievements (e.g. safe man-hours achieved, audits closed, permits managed).",
          "Choose Executive Gulf or Classic ATS Clean, click 'Export / Save PDF', and select 'Save as PDF' in the print dialog.",
        ]}
        faqs={[
          {
            question: "Should I include visa status and driving license on a Gulf HSE CV?",
            answer:
              "Yes. Employers in UAE, Saudi Arabia, and Qatar often filter candidates by immediate availability, transferable residency visa, and valid GCC driving license for multi-site safety inspections.",
          },
          {
            question: "Is my CV uploaded to Gulf Opportunities servers?",
            answer:
              "No. Your CV draft is kept strictly in your browser's localStorage and printed locally to PDF.",
          },
        ]}
        relatedLinks={[
          { label: "Browse Gulf HSE Jobs", href: "/jobs" },
          { label: "UAE Gratuity Calculator", href: "/tools/uae-gratuity-calculator" },
          { label: "TRIR / LTIFR Calculator", href: "/tools/trir-ltifr-calculator" },
        ]}
      />
    </div>
  );
}
