import type { Metadata } from "next";
import { SalaryGuideClient } from "@/components/salary/salary-guide-client";

export const metadata: Metadata = {
  title: "GCC Salary Guide — UAE, Saudi Arabia, Qatar, Oman, Kuwait & Bahrain Benchmarks",
  description:
    "Indicative monthly salary ranges for HSE, Engineering, Oil & Gas, Healthcare, Nursing, IT, and Finance across all 6 GCC nations with local currency and USD comparisons.",
  alternates: { canonical: "/salary-guide" },
};

export default function SalaryGuidePage() {
  return <SalaryGuideClient />;
}
