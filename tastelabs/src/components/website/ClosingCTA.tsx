import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { contactConfig, ctaLabels } from "@/config/brand";

export function ClosingCTA() {
  return (
    <section className="border-b border-[var(--hairline)] bg-accent py-20 lg:py-28">
      <Container className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <TechnicalLabel tone="primary">NEXT STEP</TechnicalLabel>
          <h2 className="text-section mt-5">Your next product starts with an idea.</h2>
          <p className="text-lead mt-5">
            Explore a more connected way to develop food and beverage products.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href="/demo" size="lg">
            {ctaLabels.exploreDemo}
            <ArrowRight aria-hidden="true" size={17} strokeWidth={1.8} />
          </ButtonLink>
          <ButtonLink href={contactConfig.mailto} variant="outline" size="lg">
            {ctaLabels.contactTeam}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
