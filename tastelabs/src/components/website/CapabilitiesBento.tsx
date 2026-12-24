import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  ComparisonPreview,
  CostPreview,
  IngredientPreview,
} from "@/components/shared/ProductPreviews";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { siteImages } from "@/config/images";

export function CapabilitiesBento() {
  return (
    <section className="border-b border-[var(--hairline)] py-20 lg:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="04 / CORE CAPABILITIES"
            title="Tools that inform the next decision."
            description="Each capability answers a concrete development question, using visible inputs and clearly stated limitations."
          />
          <Link
            href="/platform"
            className="inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-primary underline decoration-[var(--hairline)] underline-offset-4 hover:decoration-primary"
          >
            Full platform overview
            <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.8} />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          <article className="flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--hairline)] bg-surface p-6 lg:col-span-7">
            <div>
              <TechnicalLabel tone="primary">04 / COST &amp; YIELD INTELLIGENCE</TechnicalLabel>
              <h3 className="mt-3 text-[1.5rem] tracking-[-0.015em]">
                Cost calculations built from your inputs.
              </h3>
              <p className="mt-2 max-w-[54ch] text-[0.9375rem] leading-relaxed text-[var(--text-secondary)]">
                Enter ingredient, packaging and production values to estimate batch and unit costs.
                Missing inputs stay visible rather than being replaced with invented prices.
              </p>
            </div>
            <div className="mt-6">
              <CostPreview />
            </div>
          </article>

          <article className="flex flex-col justify-between overflow-hidden rounded-[var(--radius-md)] border border-[var(--hairline)] bg-surface lg:col-span-5">
            <div className="p-6">
              <TechnicalLabel tone="primary">03 / INGREDIENT INTELLIGENCE</TechnicalLabel>
              <h3 className="mt-3 text-[1.5rem] tracking-[-0.015em]">
                Know what each ingredient is doing.
              </h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-[var(--text-secondary)]">
                Review functional roles and formulation considerations, with data confidence shown
                alongside the information.
              </p>
            </div>
            <div className="relative h-40 w-full overflow-hidden bg-[var(--surface-secondary)]">
              <Image
                src={siteImages.ingredients.src}
                alt={siteImages.ingredients.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="p-6 pt-5">
              <IngredientPreview />
            </div>
          </article>

          <article className="rounded-[var(--radius-md)] border border-[var(--hairline)] bg-[var(--surface-secondary)] p-6 lg:col-span-5">
            <TechnicalLabel tone="primary">05 / EXPERIMENT LAB</TechnicalLabel>
            <h3 className="mt-3 text-[1.5rem] tracking-[-0.015em]">
              Physical testing, documented properly.
            </h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-[var(--text-secondary)]">
              Tie real bench batches, observations and sensory ratings to a formulation version so
              results remain traceable to what was actually made.
            </p>
            <div className="mt-6">
              <Link
                href="/how-it-works#physical-validation"
                className="inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-primary underline decoration-[var(--hairline)] underline-offset-4 hover:decoration-primary"
              >
                How physical validation fits in
                <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.8} />
              </Link>
            </div>
          </article>

          <article className="flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--hairline)] bg-surface p-6 lg:col-span-7">
            <div>
              <TechnicalLabel tone="primary">06 / PRODUCT EVALUATION</TechnicalLabel>
              <h3 className="mt-3 text-[1.5rem] tracking-[-0.015em]">
                Compare iterations without losing the story.
              </h3>
              <p className="mt-2 max-w-[54ch] text-[0.9375rem] leading-relaxed text-[var(--text-secondary)]">
                See calculated ingredient and percentage changes next to recorded notes, then bring
                everything into a development report with outstanding validation requirements.
              </p>
            </div>
            <div className="mt-6">
              <ComparisonPreview />
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
