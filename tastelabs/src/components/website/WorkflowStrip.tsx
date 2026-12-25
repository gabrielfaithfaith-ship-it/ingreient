import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { workflowSteps } from "@/content/site";

export function WorkflowStrip() {
  return (
    <section className="border-b border-[var(--hairline)] bg-[var(--surface-secondary)] py-20 lg:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="06 / DEVELOPMENT WORKFLOW"
            title="From an idea to a documented iteration."
            description="Ingreients distinguishes AI-assisted structure, deterministic calculations and actual physical results throughout the workflow."
          />
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-primary underline decoration-[var(--hairline)] underline-offset-4 hover:decoration-primary"
          >
            See how it works
            <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.8} />
          </Link>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-md)] border border-[var(--hairline)] bg-[var(--hairline)] sm:grid-cols-2 lg:grid-cols-4">
          {workflowSteps.map((step) => (
            <li key={step.number} className="flex flex-col bg-surface p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="technical-label text-primary">{step.number}</span>
                <span className="technical-label text-[var(--text-secondary)]">{step.kind}</span>
              </div>
              <h3 className="mt-4 text-[1.0625rem] font-medium leading-snug">{step.title}</h3>
              <p className="mt-2 text-[0.875rem] leading-relaxed text-[var(--text-secondary)]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
