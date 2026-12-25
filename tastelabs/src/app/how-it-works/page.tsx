import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { ClosingCTA } from "@/components/website/ClosingCTA";
import { DemoInvitation } from "@/components/website/DemoInvitation";
import { PageHeader } from "@/components/website/PageHeader";
import { siteImages } from "@/config/images";
import { integrityNotes, workflowSteps } from "@/content/site";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "Follow the Ingreients workflow from an initial idea through concept, ingredients, formulation, physical experiments, evaluation and refinement.",
};

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader
        eyebrow="PROCESS / DEVELOPMENT WORKFLOW"
        title="From an idea to a documented iteration."
        description="Ingreients connects the activities that usually sit in separate documents, while keeping clear boundaries between assistance, arithmetic and physical evidence."
        meta="EIGHT CONNECTED STEPS"
      />

      <section className="py-16 lg:py-24">
        <Container>
          <ol className="border-t border-[var(--hairline)]">
            {workflowSteps.map((step) => (
              <li
                key={step.number}
                className="grid gap-4 border-b border-[var(--hairline)] py-7 md:grid-cols-[80px_minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-start md:gap-8"
              >
                <span className="technical-label pt-1 text-primary">{step.number}</span>
                <div>
                  <h2 className="text-[1.375rem] leading-snug tracking-[-0.015em]">{step.title}</h2>
                  <TechnicalLabel className="mt-2">{step.kind}</TechnicalLabel>
                </div>
                <p className="text-[0.9375rem] leading-relaxed text-[var(--text-secondary)]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section
        id="physical-validation"
        className="scroll-mt-24 border-y border-[var(--hairline)] bg-[var(--surface-secondary)] py-20 lg:py-28"
      >
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3.6] overflow-hidden rounded-[var(--radius-md)] bg-[var(--background)]">
            <Image
              src={siteImages.samples.src}
              alt={siteImages.samples.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="EVIDENCE / PHYSICAL VALIDATION"
              title="AI assistance does not replace physical testing."
              description="A formulation draft is a starting point for real work, not a finished product."
            />
            <ul className="mt-8 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
              {integrityNotes.map((note) => (
                <li key={note} className="flex items-start gap-3 py-3.5">
                  <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <p className="text-[0.9375rem] leading-snug">{note}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/demo#workspace">
                See an example project
                <ArrowRight aria-hidden="true" size={16} strokeWidth={1.8} />
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <DemoInvitation />
      <ClosingCTA />
    </>
  );
}
