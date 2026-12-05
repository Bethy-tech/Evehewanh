import type { Metadata } from "next";
import { LearningView } from "@/components/learning/LearningView";

export const metadata: Metadata = {
  title: "Learn About GBV",
  description: "Simple GBV learning categories for understanding rights, consent, wellbeing, and support.",
};

export default function LearnPage() {
  return <LearningView />;
}
