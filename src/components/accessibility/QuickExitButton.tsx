"use client";

import { LogOut } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";

interface QuickExitButtonProps {
  className?: string;
  compact?: boolean;
}

export function QuickExitButton({ className, compact = false }: QuickExitButtonProps) {
  const { t, enterWeatherDisguise } = useApp();

  const handleQuickExit = () => {
    enterWeatherDisguise();
    window.location.replace("/");
  };

  return (
    <button
      type="button"
      onClick={handleQuickExit}
      title={t.nav.quickExitHint}
      aria-label={`${t.nav.quickExit} — ${t.nav.quickExitHint}`}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-plum/25 bg-plum px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-violet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum cursor-pointer",
        compact && "px-3 py-1.5",
        className
      )}
    >
      <LogOut className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{t.nav.quickExit}</span>
    </button>
  );
}
