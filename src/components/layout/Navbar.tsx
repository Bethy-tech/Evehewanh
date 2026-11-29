"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/ui/ThemeProvider";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, mounted } = useTheme();
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const mobileOpen = openPathname === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPathname(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string) => {
    if (href === "/work") return pathname.startsWith("/work");
    if (href.startsWith("/#")) return pathname === "/";
    return pathname === href;
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-border/80 bg-bg/85 backdrop-blur-md"
          : "border-b border-transparent bg-bg/60 backdrop-blur-sm"
      )}
    >
      <Container>
        <nav
          aria-label="Primary navigation"
          className="flex h-18 items-center justify-between gap-4 sm:h-20"
        >
          <Link
            href="/"
            className="group inline-flex items-baseline gap-1 font-serif text-2xl tracking-tight text-ink transition-colors"
          >
            <span>Beth</span>
            <span
              className="inline-block h-1.5 w-1.5 rounded-full bg-accent transition-transform duration-300 group-hover:scale-125"
              aria-hidden="true"
            />
            <span className="ml-2 hidden font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted sm:inline-block">
              Studio
            </span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {siteConfig.navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200",
                    active
                      ? "text-ink bg-surface"
                      : "text-ink-muted hover:text-ink hover:bg-surface/60"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                mounted
                  ? `Switch to ${theme === "light" ? "dark" : "light"} theme`
                  : "Toggle color theme"
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-elevated text-ink transition-colors hover:border-ink/40 hover:bg-surface cursor-pointer"
            >
              {mounted && theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <div className="hidden sm:block">
              <Button href="/contact" size="sm" variant="primary">
                <span>Start a project</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Button>
            </div>

            <button
              type="button"
              onClick={() =>
                setOpenPathname((prev) => (prev === pathname ? null : pathname))
              }
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-elevated text-ink transition-colors hover:bg-surface md:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>
      </Container>

      <div
        id="mobile-navigation"
        className={cn(
          "overflow-hidden border-b border-border bg-bg transition-all duration-300 md:hidden",
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 border-transparent opacity-0"
        )}
      >
        <Container className="flex flex-col gap-2 py-5">
          {siteConfig.navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpenPathname(null)}
              className={cn(
                "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                isActive(link.href)
                  ? "bg-surface text-ink"
                  : "text-ink-muted hover:bg-surface/70 hover:text-ink"
              )}
            >
              <span>{link.label}</span>
              <ArrowUpRight className="h-4 w-4 opacity-50" />
            </Link>
          ))}
          <div className="pt-2">
            <Button href="/contact" variant="secondary" className="w-full">
              <span>Start a project</span>
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </div>
        </Container>
      </div>
    </header>
  );
}
