import type { Metadata } from "next";
import { ReportingDemoView } from "@/components/reporting/ReportingDemoView";

export const metadata: Metadata = {
  title: "Report and Support",
  description:
    "A guided support-planning experience. EVE does not submit reports or contact services.",
};

export default function ReportPage() {
  return <ReportingDemoView />;
}
