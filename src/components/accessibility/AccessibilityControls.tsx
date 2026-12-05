"use client";

import { useEffect, useRef, useState } from "react";
import { Eye, Globe, SlidersHorizontal, Sparkles } from "lucide-react";
import { SUPPORTED_LANGUAGES } from "@/data/sampleServices";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";

export function LanguageSelector({ className }: { className?: string }) {
  const { language, setLanguage, t } = useApp();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    window.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      window.removeEventListener("keydown", onEscape);
    };
  }, []);

  const currentLang = SUPPORTED_LANGUAGES.find((l) => l.code === language);
  const availableLanguages = SUPPORTED_LANGUAGES.filter((lang) =>
    ["en", "am", "om"].includes(lang.code)
  );

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={t.nav.languageLabel}
        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-3 text-xs font-medium text-ink transition-colors hover:border-violet/50 hover:bg-lavender/50 cursor-pointer"
      >
        <Globe className="h-3.5 w-3.5 text-violet" aria-hidden="true" />
        <span>{currentLang?.nativeName ?? "English"}</span>
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t.nav.languageLabel}
          className="absolute right-0 z-50 mt-2 w-72 rounded-2xl border border-border bg-surface-elevated p-2 shadow-xl"
        >
          <p className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
            {t.nav.languageLabel}
          </p>
          <div className="space-y-1">
            {availableLanguages.map((lang) => {
              const active = lang.code === language;
              return (
                <button
                  key={lang.code}
                  type="button"
                  disabled={!lang.selectable}
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    if (lang.selectable) {
                      setLanguage(lang.code);
                      setOpen(false);
                    }
                  }}
                  className={cn(
                    "flex w-full flex-col rounded-xl px-3 py-2 text-left transition-colors",
                    lang.selectable
                      ? active
                        ? "bg-lavender text-plum cursor-pointer"
                        : "hover:bg-surface cursor-pointer text-ink"
                      : "cursor-not-allowed opacity-55 text-ink-muted"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold">{lang.nativeName}</span>
                    <span className="rounded-full bg-surface px-2 py-0.5 font-mono text-[10px] text-ink-muted">
                      {lang.status === "available"
                        ? "Ready"
                        : lang.status === "prototype_unvalidated"
                          ? "Prototype"
                          : "Planned"}
                    </span>
                  </div>
                  <span className="mt-0.5 text-[11px] text-ink-muted">{lang.note}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function AccessibilityControls({ className }: { className?: string }) {
  const {
    accessibility,
    toggleReducedMotion,
    toggleHighContrast,
    toggleLargeText,
    t,
  } = useApp();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    window.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      window.removeEventListener("keydown", onEscape);
    };
  }, []);

  const hasActiveSetting =
    accessibility.reducedMotion ||
    accessibility.highContrast ||
    accessibility.largeText;

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={t.nav.accessibilityLabel}
        title={t.nav.accessibilityLabel}
        className={cn(
          "inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer",
          hasActiveSetting
            ? "border-plum bg-lavender text-plum"
            : "border-border bg-surface-elevated text-ink hover:border-violet/50 hover:bg-lavender/50"
        )}
      >
        <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 w-64 rounded-2xl border border-border bg-surface-elevated p-3 shadow-xl">
          <p className="mb-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
            <Eye className="h-3 w-3 text-violet" aria-hidden="true" />
            <span>{t.accessibility.title}</span>
          </p>
          <div className="space-y-1.5">
            <label className="flex cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-sm hover:bg-surface">
              <span>{t.accessibility.reducedMotion}</span>
              <input
                type="checkbox"
                checked={accessibility.reducedMotion}
                onChange={toggleReducedMotion}
                className="h-4 w-4 accent-plum cursor-pointer"
              />
            </label>
            <label className="flex cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-sm hover:bg-surface">
              <span>{t.accessibility.highContrast}</span>
              <input
                type="checkbox"
                checked={accessibility.highContrast}
                onChange={toggleHighContrast}
                className="h-4 w-4 accent-plum cursor-pointer"
              />
            </label>
            <label className="flex cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-sm hover:bg-surface">
              <span>{t.accessibility.largeText}</span>
              <input
                type="checkbox"
                checked={accessibility.largeText}
                onChange={toggleLargeText}
                className="h-4 w-4 accent-plum cursor-pointer"
              />
            </label>
          </div>
          <p className="mt-2.5 flex items-start gap-1.5 rounded-xl bg-surface px-2.5 py-2 text-[11px] leading-snug text-ink-muted">
            <Sparkles className="mt-0.5 h-3 w-3 shrink-0 text-violet" aria-hidden="true" />
            <span>{t.nav.quickExitHint}</span>
          </p>
        </div>
      )}
    </div>
  );
}
