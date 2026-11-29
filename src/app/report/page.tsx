import type { Metadata } from "next";
import { ReportingDemoView } from "@/components/reporting/ReportingDemoView";

export const metadata: Metadata = {
  title: "Confidential Reporting Demonstration",
  description:
    "Explore a consent-first confidential reporting prototype using fictional demonstration inputs with zero persistence.",
};

export default function ReportPage() {
  return <ReportingDemoView />;
}
