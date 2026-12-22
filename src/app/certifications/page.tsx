import type { Metadata } from "next";
import { AegisHSEApp } from "@/components/aegis/aegis-app";

export const metadata: Metadata = {
  title: "HSE Certifications — NEBOSH, OSHA, IOSH & GCC Recognition Matrix",
  description:
    "Compare NEBOSH IGC, NEBOSH Diploma, OSHA 30, and IOSH Managing Safely credentials for UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain.",
};

export default function CertificationsPage() {
  return <AegisHSEApp initialRoute="certifications" />;
}
