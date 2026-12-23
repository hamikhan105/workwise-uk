import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getActiveJobs } from "@/lib/jobs-repository";
import { JobsBoard } from "@/components/jobs/jobs-board";
import { LoadingState } from "@/components/ui/states";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "GCC Jobs Directory — 15 Sectors Across UAE, Saudi Arabia, Qatar, Oman, Kuwait & Bahrain",
  description:
    "Search and filter Gulf jobs across 15 sectors led by HSE & Safety, Civil/Mechanical/Electrical Engineering, Oil & Gas, Healthcare, Nursing, IT, and Logistics across all 6 GCC nations.",
  alternates: { canonical: "/jobs" },
};

export default async function JobsPage() {
  const { jobs, source } = await getActiveJobs();

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <LoadingState label="Loading GCC Jobs Directory..." rows={5} />
        </div>
      }
    >
      <JobsBoard jobs={jobs} showDevSamples={source === "dev_samples"} />
    </Suspense>
  );
}
