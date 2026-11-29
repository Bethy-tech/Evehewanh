import type { Metadata } from "next";
import { AboutView } from "@/components/common/AboutView";

export const metadata: Metadata = {
  title: "About SheCanReach",
  description:
    "Mission, human-centered user groups, Ethiopian language architecture, and accessibility standards behind SheCanReach.",
};

export default function AboutPage() {
  return <AboutView />;
}
