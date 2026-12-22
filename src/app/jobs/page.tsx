import type { Metadata } from "next";
import { AegisHSEApp } from "@/components/aegis/aegis-app";

export const metadata: Metadata = {
  title: "GCC HSE Jobs Directory — UAE, Saudi Arabia, Qatar, Oman, Kuwait & Bahrain",
  description:
    "Filter verified tax-free Health, Safety & Environment (HSE) jobs across the 6 GCC nations by NEBOSH, OSHA, IOSH, and CSP credentials.",
};

export default function JobsPage() {
  return <AegisHSEApp initialRoute="jobs" />;
}
