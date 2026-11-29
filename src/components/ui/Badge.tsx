import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "accent" | "sage";
  className?: string;
}

const badgeVariants = {
  default: "bg-surface text-ink-muted border-border",
  accent: "bg-accent-soft text-accent border-accent/20",
  sage: "bg-sage/10 text-sage border-sage/20",
};

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider",
        badgeVariants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
