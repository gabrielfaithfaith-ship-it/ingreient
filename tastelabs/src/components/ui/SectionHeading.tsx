import type { ReactNode } from "react";
import { TechnicalLabel } from "./TechnicalLabel";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "start" | "center";
  onDark?: boolean;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "start",
  onDark = false,
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}
    >
      {eyebrow && (
        <TechnicalLabel tone={onDark ? "on-dark" : "primary"} className="mb-4">
          {eyebrow}
        </TechnicalLabel>
      )}
      <h2 className={`text-section ${onDark ? "text-primary-foreground" : "text-foreground"}`}>
        {title}
      </h2>
      {description && (
        <p
          className={`text-lead mt-5 measure ${
            onDark ? "text-[var(--secondary)]/85" : "text-[var(--text-secondary)]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
