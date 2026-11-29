import type { Metadata } from "next";
import { NavigatorView } from "@/components/ai/NavigatorView";

export const metadata: Metadata = {
  title: "AI Support Navigator",
  description:
    "Explore support options and guidance locally in your browser with strict privacy and safety guardrails.",
};

export default function NavigatorPage() {
  return <NavigatorView />;
}
