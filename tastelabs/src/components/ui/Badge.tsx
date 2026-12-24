import type { ReactNode } from "react";

export function Badge({
  children,
  variant = "neutral",
  className = "",
}: {
  children: ReactNode;
  variant?: "neutral" | "primary" | "warning" | "sample";
  className?: string;
}) {
  const styles = {
    neutral: "bg-surface-secondary text-[var(--text-secondary)] border-hairline",
    primary: "bg-secondary text-primary border-secondary",
    warning: "bg-accent text-foreground border-[var(--warning)]/40",
    sample: "bg-accent/70 text-foreground border-[var(--warning)]/50",
  }[variant];

  return (
    <span
      className={`technical-label inline-flex items-center rounded-[var(--radius-xs)] border px-2 py-1 uppercase ${styles} ${className}`}
    >
      {children}
    </span>
  );
}
