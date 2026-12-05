"use client";

import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { Container } from "@/components/ui/Container";
import {
  AccessibilityControls,
  LanguageSelector,
} from "@/components/accessibility/AccessibilityControls";
import { QuickExitButton } from "@/components/accessibility/QuickExitButton";

export function Navbar() {
  const pathname = usePathname();
  const { language, t } = useApp();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E0EAE2] bg-white/95 backdrop-blur-md">
      {pathname !== "/" && language === "am" && (
        <div className="border-b border-[#DCEADF] bg-[#F0F6F1] px-4 py-1.5 text-center text-[11px] font-medium text-[#315D40]">
          <span className="inline-flex items-center gap-1.5">
            <ShieldAlert className="h-3.5 w-3.5 text-[#1E5E42]" aria-hidden="true" />
            {t.accessibility.amharicNotice}
          </span>
        </div>
      )}

      <Container>
        <nav
          aria-label="Primary navigation"
          className="flex h-16 items-center justify-between gap-3 sm:h-18"
        >
          <div className="flex items-center gap-5">
            <Link
              href="/"
              aria-current={pathname === "/" ? "page" : undefined}
              className="text-sm font-medium text-[#315D40] underline-offset-4 hover:text-[#1E5E42] hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E5E42]"
            >
              {t.nav.home}
            </Link>
            <Link
              href="/profile"
              aria-current={pathname.startsWith("/profile") ? "page" : undefined}
              className="inline-flex items-center rounded-full px-3 py-2 text-sm font-semibold text-[#1E5E42] transition-colors hover:bg-[#EDF6F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5E42]"
            >
              {t.nav.profile}
            </Link>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <LanguageSelector />
            <AccessibilityControls />
            <QuickExitButton compact />
          </div>
        </nav>
      </Container>
    </header>
  );
}
