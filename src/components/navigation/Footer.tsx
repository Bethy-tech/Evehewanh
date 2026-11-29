"use client";

import Link from "next/link";
import { ArrowUp, ShieldCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Container } from "@/components/ui/Container";
import { QuickExitButton } from "@/components/accessibility/QuickExitButton";

export function Footer() {
  const { t } = useApp();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-surface/65 text-ink">
      <Container className="py-14 sm:py-18">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-4 lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-violet/20 bg-surface-elevated px-3.5 py-1.5 text-xs text-plum">
              <ShieldCheck className="h-3.5 w-3.5 text-violet" aria-hidden="true" />
              <span>{t.brand.prototypeBadge}</span>
            </div>

            <div className="space-y-2">
              <p className="font-serif text-3xl tracking-tight text-plum">
                {t.brand.name}
              </p>
              <p className="text-base font-medium text-ink">{t.brand.tagline}</p>
              <p className="max-w-md text-sm leading-relaxed text-ink-muted">
                {t.brand.coreMessage}
              </p>
            </div>

            <div className="pt-1">
              <QuickExitButton />
              <p className="mt-2 max-w-sm text-xs text-ink-muted">
                {t.nav.quickExitHint}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-10">
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                Platform
              </p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link href="/about" className="text-ink hover:text-violet transition-colors">
                    {t.footer.aboutLink}
                  </Link>
                </li>
                <li>
                  <Link href="/support" className="text-ink hover:text-violet transition-colors">
                    {t.footer.supportLink}
                  </Link>
                </li>
                <li>
                  <Link href="/navigator" className="text-ink hover:text-violet transition-colors">
                    {t.footer.navigatorLink}
                  </Link>
                </li>
                <li>
                  <Link href="/report" className="text-ink hover:text-violet transition-colors">
                    {t.nav.report}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                Safety & Trust
              </p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link href="/privacy" className="text-ink hover:text-violet transition-colors">
                    {t.footer.privacyLink}
                  </Link>
                </li>
                <li>
                  <Link href="/about#accessibility" className="text-ink hover:text-violet transition-colors">
                    {t.footer.accessibilityLink}
                  </Link>
                </li>
                <li>
                  <Link href="/about#project" className="text-ink hover:text-violet transition-colors">
                    {t.footer.contactLink}
                  </Link>
                </li>
                <li>
                  <Link href="/admin" className="text-ink-muted hover:text-violet transition-colors">
                    {t.footer.adminLink}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 space-y-3 sm:col-span-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                Context
              </p>
              <p className="text-xs leading-relaxed text-ink-muted">
                {t.footer.prototypeNote}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-ink-muted">
            SheCanReach — {t.brand.tagline}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-3.5 py-1.5 font-mono text-xs text-ink transition-colors hover:border-plum cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </Container>
    </footer>
  );
}
