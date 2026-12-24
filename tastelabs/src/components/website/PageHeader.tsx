import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";

export function PageHeader({
  eyebrow,
  title,
  description,
  meta,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  meta?: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-[var(--hairline)] bg-[var(--surface-secondary)]">
      <Container className="py-14 lg:py-20">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <TechnicalLabel tone="primary">{eyebrow}</TechnicalLabel>
            <h1 className="text-section mt-5 max-w-[22ch]">{title}</h1>
            {description && (
              <p className="text-lead mt-5 max-w-[60ch]">{description}</p>
            )}
          </div>
          {meta && (
            <TechnicalLabel className="shrink-0 lg:pb-2">{meta}</TechnicalLabel>
          )}
        </div>
        {children && <div className="mt-10">{children}</div>}
      </Container>
    </section>
  );
}
