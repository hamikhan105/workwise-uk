import type { Metadata } from "next";
import { HseTemplatesClient } from "@/components/tools/hse-templates-client";

export const metadata: Metadata = {
  title: "Free HSE Document Templates — Toolbox Talk, PTW, JSA, RAMS & Incident Report",
  description:
    "Customizable, print-ready and downloadable HSE document templates for GCC projects: Daily Toolbox Talk, Permit to Work, Job Safety Analysis, Method Statement, and Incident Report.",
  alternates: { canonical: "/tools/hse-templates" },
};

export default function HseTemplatesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="border-b border-hairline/15 pb-7">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
          — Free Field Documentation · Printable &amp; Customizable
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-sand-ink dark:text-sand sm:text-5xl">
          HSE document{" "}
          <em className="font-serif font-normal italic text-ink">templates.</em>
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
          Edit directly in your browser, download as Markdown, or print clean PDF copies for Toolbox Talks, Permits to Work (PTW), Job Safety Analysis (JSA), RAMS outlines, and Incident Reports.
        </p>
      </div>
      <div className="mt-8">
        <HseTemplatesClient />
      </div>
    </div>
  );
}
