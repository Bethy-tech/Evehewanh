import type { Metadata } from "next";
import { PrivacyCenterView } from "@/components/privacy/PrivacyCenterView";

export const metadata: Metadata = {
  title: "Privacy & Safety Center",
  description:
    "Honest explanation of prototype data handling, local-only AI processing, and browser/device safety boundaries.",
};

export default function PrivacyPage() {
  return <PrivacyCenterView />;
}
