"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import {
  BlueprintPreview,
  ComparisonPreview,
  CostPreview,
  ExperimentPreview,
  FormulationPreview,
  IngredientPreview,
} from "@/components/shared/ProductPreviews";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { journeyStages, type PreviewKind } from "@/content/site";

const previewMap: Record<PreviewKind, (props: { className?: string }) => React.JSX.Element> = {
  blueprint: BlueprintPreview,
  formulation: FormulationPreview,
  ingredient: IngredientPreview,
  cost: CostPreview,
  experiment: ExperimentPreview,
  comparison: ComparisonPreview,
};

export function DevelopmentJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduced = useReducedMotion();
  const active = journeyStages[activeIndex];
  const Preview = previewMap[active.preview];

  return (
    <section className="border-b border-[var(--hairline)] py-20 lg:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="01 / PRODUCT INNOVATION"
            title="One connected development journey."
            description="Ideas, ingredients, formulations and experiments stay linked in a single development record."
          />
          <TechnicalLabel className="hidden lg:block">SELECT A STAGE TO INSPECT THE WORKSPACE</TechnicalLabel>
        </div>

        <div className="relative mt-12 grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-14">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute left-[15px] top-4 bottom-4 hidden w-px bg-[var(--hairline)] lg:block"
            />
            <div role="tablist" aria-label="Development stages" className="flex flex-col gap-2">
              {journeyStages.map((stage, index) => {
                const selected = index === activeIndex;
                return (
                  <button
                    key={stage.number}
                    type="button"
                    role="tab"
                    id={`journey-tab-${stage.number}`}
                    aria-selected={selected}
                    aria-controls="journey-preview"
                    onClick={() => setActiveIndex(index)}
                    className={`group relative flex w-full items-start gap-4 rounded-[var(--radius-sm)] px-4 py-4 text-left transition-colors duration-150 ${
                      selected
                        ? "bg-surface shadow-[var(--shadow-panel)]"
                        : "hover:bg-[var(--surface-secondary)]"
                    }`}
                    style={{ border: `1px solid ${selected ? "var(--hairline)" : "transparent"}` }}
                  >
                    <span
                      className={`relative z-10 mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[0.75rem] font-medium tabular transition-colors duration-150 ${
                        selected
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-hairline bg-background text-[var(--text-secondary)] group-hover:border-primary"
                      }`}
                    >
                      {stage.number}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                        <span className="text-[1.125rem] font-medium tracking-[-0.01em]">
                          {stage.title}
                        </span>
                        <span className="text-[0.8125rem] text-[var(--text-secondary)]">
                          {stage.description}
                        </span>
                      </span>
                      <span
                        className={`mt-2 block text-[0.875rem] leading-relaxed text-[var(--text-secondary)] ${
                          selected ? "opacity-100" : "hidden sm:block sm:opacity-0 sm:max-h-0 sm:overflow-hidden"
                        }`}
                      >
                        {stage.detail}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-6 pl-4 text-[0.8125rem] leading-relaxed text-[var(--text-secondary)]">
              Each stage writes into the same project history, so a formulation change can be traced back
              to its concept and forward into its experiments.
            </p>
          </div>

          <div id="journey-preview" role="tabpanel" aria-labelledby={`journey-tab-${active.number}`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.number}
                initial={{ opacity: 0, y: reduced ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduced ? 0 : -8 }}
                transition={{ duration: reduced ? 0.15 : 0.28, ease: [0.2, 0, 0, 1] }}
              >
                <Preview />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
