import type { ReactNode } from "react";

export function StatusIndicator({
  label,
  tone = "neutral",
}: {
  label: string;
  tone?: "neutral" | "success" | "warning";
}) {
  const dot =
    tone === "success"
      ? "bg-[var(--success)]"
      : tone === "warning"
        ? "bg-[var(--warning)]"
        : "bg-[var(--muted)]";

  return (
    <span className="inline-flex items-center gap-2 text-[0.8125rem] text-[var(--text-secondary)]">
      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  );
}

export function ProductSurface({
  label,
  meta,
  children,
  className = "",
  bodyClassName = "",
  status,
}: {
  label: string;
  meta?: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  status?: ReactNode;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[var(--radius-md)] border border-[var(--hairline)] bg-surface ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-[var(--hairline)] bg-[var(--surface-secondary)] px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden="true"
            className="grid h-4 w-4 shrink-0 grid-cols-2 gap-[2px] rounded-[2px] bg-primary p-[3px]"
          >
            <span className="rounded-[0.5px] bg-primary-foreground" />
            <span className="rounded-[0.5px] bg-primary-foreground/55" />
            <span className="rounded-[0.5px] bg-primary-foreground/55" />
            <span className="rounded-[0.5px] bg-primary-foreground" />
          </span>
          <span className="technical-label uppercase text-foreground">{label}</span>
        </div>
        <div className="flex items-center gap-3">
          {status}
          {meta && <span className="technical-label text-[var(--text-secondary)]">{meta}</span>}
        </div>
      </div>
      <div className={bodyClassName || "p-4 sm:p-6"}>{children}</div>
    </div>
  );
}
