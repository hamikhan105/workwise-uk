import type { Metadata } from "next";
import { LearningCenterClient } from "@/components/learning/learning-center-client";

export const metadata: Metadata = {
  title: "HSE Learning Center — Interview Q&A, PTW, RAMS, Risk Assessment & GCC Regulations",
  description:
    "Free GCC HSE Learning Center featuring Safety Officer interview questions & answers, Risk Assessment, Permit to Work (PTW), Method Statement (RAMS), Toolbox Talk guides, HSE abbreviations dictionary, and GCC safety regulations.",
  alternates: { canonical: "/learning" },
};

export default function LearningCenterPage() {
  return <LearningCenterClient />;
}
