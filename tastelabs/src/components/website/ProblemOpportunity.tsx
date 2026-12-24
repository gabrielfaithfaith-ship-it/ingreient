import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { siteImages } from "@/config/images";
import { problemPoints } from "@/content/site";

export function ProblemOpportunity() {
  return (
    <section className="border-b border-[var(--hairline)] bg-[var(--surface-secondary)] py-20 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
          <div className="relative">
            <div className="relative aspect-[4/4.6] overflow-hidden rounded-[var(--radius-md)] bg-[var(--background)]">
              <Image
                src={siteImages.preparation.src}
                alt={siteImages.preparation.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
            <div className="mt-3 flex items-center justify-between gap-4">
              <TechnicalLabel>FIELD NOTE / BEVERAGE SAMPLE</TechnicalLabel>
              <TechnicalLabel>REAL DEVELOPMENT WORK</TechnicalLabel>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <SectionHeading
              eyebrow="02 / THE OPPORTUNITY"
              title="Product development rarely lives in one place."
              description="A beverage idea quickly becomes a scatter of notes, spreadsheets, supplier messages and tasting records. Important decisions lose their context."
            />

            <div className="mt-9 border-t border-[var(--hairline)]">
              {problemPoints.map((point) => (
                <div
                  key={point}
                  className="flex items-baseline gap-4 border-b border-[var(--hairline)] py-3.5"
                >
                  <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <p className="text-[0.9375rem] leading-snug">{point}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-[var(--radius-sm)] border border-[var(--hairline)] bg-surface p-5">
              <p className="technical-label uppercase text-primary">The connected approach</p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-[var(--text-secondary)]">
                Ingreient keeps the Product Blueprint, formulation versions, ingredient context,
                calculations and physical experiment records attached to the same project — with clear
                boundaries between what is calculated, suggested and actually observed.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
