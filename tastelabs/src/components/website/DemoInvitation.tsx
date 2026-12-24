import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { ctaLabels } from "@/config/brand";
import { siteImages } from "@/config/images";

export function DemoInvitation() {
  return (
    <section className="on-dark relative overflow-hidden bg-primary py-20 text-primary-foreground lg:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
        <div>
          <TechnicalLabel tone="on-dark">05 / INTERACTIVE PUBLIC DEMO</TechnicalLabel>
          <h2 className="text-section mt-5 text-primary-foreground">
            Explore the Ingreient experience.
          </h2>
          <p className="text-lead mt-5 max-w-[50ch] text-[var(--secondary)]/85">
            Follow a product from its initial concept through formulation, ingredient exploration and
            experimentation.
          </p>
          <p className="mt-4 max-w-[52ch] text-[0.9375rem] leading-relaxed text-[var(--secondary)]/75">
            Edit a sample Product Blueprint, change quantities and batch size, enter illustrative
            prices and watch every calculation update locally. No account is required.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="/demo#workspace" variant="on-dark" size="lg">
              {ctaLabels.openWorkspace}
              <ArrowRight aria-hidden="true" size={17} strokeWidth={1.8} />
            </ButtonLink>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-5">
            <span className="technical-label text-[var(--secondary)]/80">DEMO WORKSPACE — SAMPLE PROJECT</span>
            <span className="technical-label text-[var(--secondary)]/80">NO REGISTRATION</span>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/3.4] overflow-hidden rounded-[var(--radius-md)]">
            <Image
              src={siteImages.pour.src}
              alt={siteImages.pour.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
          <div className="mt-3 flex items-center justify-between gap-4">
            <TechnicalLabel tone="on-dark">GINGER &amp; PINEAPPLE REFRESHMENT</TechnicalLabel>
            <TechnicalLabel tone="on-dark">ILLUSTRATIVE SAMPLE</TechnicalLabel>
          </div>
        </div>
      </Container>
    </section>
  );
}
