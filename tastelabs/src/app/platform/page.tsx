import type { Metadata } from "next";
import Link from "next/link";
import { ClosingCTA } from "@/components/website/ClosingCTA";
import { DemoInvitation } from "@/components/website/DemoInvitation";
import { PageHeader } from "@/components/website/PageHeader";
import { PlatformFeatureBlock } from "@/components/website/PlatformFeatureBlock";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { siteImages } from "@/config/images";
import { capabilities } from "@/content/site";

export const metadata: Metadata = {
  title: "Platform",
  description:
    "Explore the Ingreients development environment: Concept Studio, Formulation Studio, Ingredient Intelligence, Cost & Yield, Experiment Lab and Product Evaluation.",
};

const images = [
  siteImages.icedTea,
  siteImages.ingredients,
  siteImages.preparation,
  siteImages.pour,
  siteImages.samples,
  siteImages.texture,
];

export default function PlatformPage() {
  return (
    <>
      <PageHeader
        eyebrow="PLATFORM / OVERVIEW"
        title="A structured environment for product innovation."
        description="Every module contributes to the same project record, from the first written concept to a documented iteration."
        meta="SIX CONNECTED CAPABILITIES"
      >
        <nav aria-label="Platform capabilities" className="flex flex-wrap gap-x-6 gap-y-2 border-t border-[var(--hairline)] pt-5">
          {capabilities.map((capability) => (
            <Link
              key={capability.id}
              href={`#${capability.id}`}
              className="text-[0.875rem] text-[var(--text-secondary)] transition-colors duration-150 hover:text-primary"
            >
              {capability.title}
            </Link>
          ))}
        </nav>
      </PageHeader>

      <div>
        <h2 className="sr-only">Platform capabilities in detail</h2>
        {capabilities.map((capability, index) => (
          <PlatformFeatureBlock
            key={capability.id}
            {...capability}
            image={images[index]}
            reverse={index % 2 === 1}
          />
        ))}
      </div>

      <section className="border-b border-[var(--hairline)] py-16 lg:py-20">
        <div className="mx-auto max-w-[820px] px-5 sm:px-8">
          <TechnicalLabel tone="primary">CLARITY BY DESIGN</TechnicalLabel>
          <h2 className="text-subhead mt-4">
            Suggestions, calculations and physical results are never presented as the same thing.
          </h2>
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-[var(--text-secondary)]">
            Ingreients distinguishes AI-assisted concept structure, deterministic arithmetic based on
            your inputs and observations recorded from real physical experiments. Ingredient context
            carries data-confidence notes, and cost estimates show exactly which values were supplied.
          </p>
        </div>
      </section>

      <DemoInvitation />
      <ClosingCTA />
    </>
  );
}
