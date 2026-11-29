import type { Metadata } from "next";
import { AdminDashboardView } from "@/components/admin/AdminDashboardView";

export const metadata: Metadata = {
  title: "Admin Demo Console",
  description:
    "Demonstration-only service directory stewardship console for SheCanReach. Contains zero survivor records.",
};

export default function AdminPage() {
  return <AdminDashboardView />;
}
