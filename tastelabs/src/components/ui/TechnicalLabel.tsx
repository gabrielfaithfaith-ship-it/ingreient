import type { ReactNode } from "react";

export function TechnicalLabel({
  children,
  className = "",
  tone = "muted",
}: {
  children: ReactNode;
  className?: string;
  tone?: "muted" | "primary" | "on-dark";
}) {
  const toneClass =
    tone === "primary"
      ? "text-primary"
      : tone === "on-dark"
        ? "text-secondary"
        : "text-[var(--text-secondary)]";

  return <p className={`technical-label uppercase ${toneClass} ${className}`}>{children}</p>;
}
