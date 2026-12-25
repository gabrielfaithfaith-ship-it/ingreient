import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { DemoWorkspace } from "@/components/demo/DemoWorkspace";

export const metadata: Metadata = {
  title: "Interactive Demo",
  description:
    "Explore the Ingreients experience with an open sample project — no login, registration or payment required.",
};

export default function DemoPage() {
  return (
    <>
      <section className="border-b border-[var(--hairline)] bg-[var(--surface-secondary)]">
        <Container className="py-14 lg:py-20">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <TechnicalLabel tone="primary">PUBLIC DEMO / OPEN ACCESS</TechnicalLabel>
              <h1 className="text-section mt-5">Explore the Ingreients experience.</h1>
              <p className="text-lead mt-5 max-w-[56ch]">
                Follow a product from its initial concept through formulation, ingredient exploration
                and experimentation.
              </p>
              <p className="mt-4 max-w-[60ch] text-[0.9375rem] leading-relaxed text-[var(--text-secondary)]">
                Work with an illustrative project called{" "}
                <strong className="font-medium text-foreground">
                  Ginger &amp; Pineapple Refreshment
                </strong>
                . Edit characteristics and quantities, scale a batch, enter demonstration prices,
                review sample experiment records and generate a development report. No login,
                registration or payment is required.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink href="#workspace" size="lg">
                  Open Demo Workspace
                  <ArrowRight aria-hidden="true" size={17} strokeWidth={1.8} />
                </ButtonLink>
              </div>
            </div>
            <div className="max-w-sm rounded-[var(--radius-sm)] border border-[var(--hairline)] bg-surface p-5">
              <TechnicalLabel tone="primary">DEMO INTEGRITY</TechnicalLabel>
              <ul className="mt-3 flex flex-col gap-2.5 text-[0.8125rem] leading-relaxed text-[var(--text-secondary)]">
                <li>All project data is clearly labelled as illustrative sample content.</li>
                <li>Percentages, scaled quantities and costs are calculated locally in your browser.</li>
                <li>No simulated live AI generation or real physical validation is presented.</li>
                <li>Reset the demo at any time to restore the original sample state.</li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <DemoWorkspace />
    </>
  );
}
