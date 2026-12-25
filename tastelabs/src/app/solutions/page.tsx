import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { ClosingCTA } from "@/components/website/ClosingCTA";
import { DemoInvitation } from "@/components/website/DemoInvitation";
import { PageHeader } from "@/components/website/PageHeader";
import { siteImages } from "@/config/images";
import { audiences } from "@/content/site";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "How Ingreients supports independent creators, food and beverage entrepreneurs, product developers and established businesses.",
};

const audienceImages = [
  siteImages.pour,
  siteImages.icedTea,
  siteImages.ingredients,
  siteImages.texture,
];

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="SOLUTIONS / WHO IT SERVES"
        title="For people taking food ideas seriously."
        description="Different teams enter the development process at different points. Ingreients gives each of them a structured place to work and a clear record of what has been done."
        meta="FOUR AUDIENCES"
      />

      <div>
        {audiences.map((audience, index) => (
          <section
            key={audience.id}
            id={audience.id}
            className="scroll-mt-24 border-b border-[var(--hairline)] py-16 lg:py-24"
          >
            <Container>
              <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="relative aspect-[4/3.3] overflow-hidden rounded-[var(--radius-md)] bg-[var(--surface-secondary)]">
                    <Image
                      src={audienceImages[index].src}
                      alt={audienceImages[index].alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <TechnicalLabel tone="primary">{audience.eyebrow}</TechnicalLabel>
                  <h2 className="mt-4 text-[clamp(1.75rem,2.6vw,2.5rem)] leading-[1.18] tracking-[-0.02em]">
                    {audience.title}
                  </h2>
                  <p className="mt-4 text-[1.0625rem] leading-relaxed measure">{audience.description}</p>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-[var(--text-secondary)] measure">
                    {audience.detail}
                  </p>
                  <div className="mt-7 border-t border-[var(--hairline)] pt-4">
                    <TechnicalLabel>RELEVANT CAPABILITIES</TechnicalLabel>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {audience.relevantModules.map((module) => (
                        <span
                          key={module}
                          className="rounded-[var(--radius-xs)] border border-hairline bg-surface px-2.5 py-1 text-[0.8125rem] text-[var(--text-secondary)]"
                        >
                          {module}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Container>
          </section>
        ))}
      </div>

      <DemoInvitation />
      <ClosingCTA />
    </>
  );
}
