import { Suspense } from "react";
import type { Metadata } from "next";
import { SupportDirectoryView } from "@/components/referrals/SupportDirectoryView";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Support Directory",
  description:
    "Search and filter fictional sample support listings across legal, healthcare, psychosocial, protection, and women's organizations.",
};

export default function SupportPage() {
  return (
    <Suspense
      fallback={
        <Container className="py-16 text-sm text-ink-muted">
          Loading support directory...
        </Container>
      }
    >
      <SupportDirectoryView />
    </Suspense>
  );
}
