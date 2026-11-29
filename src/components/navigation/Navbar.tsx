"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, ShieldAlert, X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import {
  AccessibilityControls,
  LanguageSelector,
} from "@/components/accessibility/AccessibilityControls";
import { QuickExitButton } from "@/components/accessibility/QuickExitButton";

export function Navbar() {
  const pathname = usePathname();
  const { language, t } = useApp();
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const mobileOpen = openPathname === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPathname(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/support", label: t.nav.support },
    { href: "/navigator", label: t.nav.navigator },
    { href: "/report", label: t.nav.report },
    { href: "/privacy", label: t.nav.privacy },
    { href: "/about", label: t.nav.about },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-border/90 bg-bg/92 backdrop-blur-md shadow-[0_1px_16px_rgba(56,35,77,0.05)]"
          : "border-b border-transparent bg-bg/75 backdrop-blur-sm"
      )}
    >
      {language === "am" && (
        <div className="border-b border-violet/15 bg-lavender/80 px-4 py-1.5 text-center text-[11px] font-medium text-plum">
          <span className="inline-flex items-center gap-1.5">
            <ShieldAlert className="h-3.5 w-3.5 text-violet" aria-hidden="true" />
            {t.accessibility.amharicNotice}
          </span>
        </div>
      )}

      <Container>
        <nav
          aria-label="Primary navigation"
          className="flex h-16 items-center justify-between gap-3 sm:h-18"
        >
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 text-ink transition-colors"
          >
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full bg-plum text-xs font-serif italic text-white shadow-sm transition-transform duration-300 group-hover:scale-105"
              aria-hidden="true"
            >
              S
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-xl tracking-tight text-plum">
                {t.brand.name}
              </span>
              <span className="hidden font-mono text-[9px] uppercase tracking-[0.18em] text-ink-muted sm:inline-block">
                Prototype 2026
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200",
                    active
                      ? "bg-lavender text-plum font-semibold"
                      : "text-ink-muted hover:bg-lavender/50 hover:text-ink"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <LanguageSelector />
            <AccessibilityControls />
            <QuickExitButton compact className="hidden sm:inline-flex" />

            <button
              type="button"
              onClick={() =>
                setOpenPathname((prev) => (prev === pathname ? null : pathname))
              }
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-elevated text-ink transition-colors hover:bg-lavender/60 lg:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </Container>

      <div
        id="mobile-navigation"
        className={cn(
          "overflow-hidden border-b border-border bg-bg transition-all duration-300 lg:hidden",
          mobileOpen ? "max-h-[34rem] opacity-100" : "max-h-0 border-transparent opacity-0"
        )}
      >
        <Container className="flex flex-col gap-1.5 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpenPathname(null)}
              className={cn(
                "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                isActive(link.href)
                  ? "bg-lavender text-plum font-semibold"
                  : "text-ink-muted hover:bg-surface hover:text-ink"
              )}
            >
              <span>{link.label}</span>
              <ArrowUpRight className="h-4 w-4 opacity-45" aria-hidden="true" />
            </Link>
          ))}
          <Link
            href="/admin"
            onClick={() => setOpenPathname(null)}
            className="flex items-center justify-between rounded-xl px-4 py-2.5 text-xs font-mono uppercase tracking-wider text-ink-muted hover:bg-surface hover:text-ink"
          >
            <span>{t.nav.admin}</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-45" aria-hidden="true" />
          </Link>
          <div className="mt-2 flex items-center justify-between gap-3 border-t border-border pt-3 sm:hidden">
            <span className="text-xs text-ink-muted">{t.nav.quickExitHint}</span>
            <QuickExitButton compact />
          </div>
        </Container>
      </div>
    </header>
  );
}
