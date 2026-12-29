import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { contactConfig, ctaLabels } from "@/config/brand";

export function AccessSection() {
  return (
    <section className="border-b border-[var(--hairline)] py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-end lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="07 / PLANS AND SUBSCRIPTION"
            title="A development environment built around your ambitions."
            description="Whether you're exploring your first product concept or managing product innovation across a business, speak with our team about accessing the Ingreients platform."
          />
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href={contactConfig.mailto} size="lg">
              {ctaLabels.contactTeam}
              <ArrowRight aria-hidden="true" size={17} strokeWidth={1.8} />
            </ButtonLink>
            <ButtonLink href="/plans" variant="outline" size="lg">
              About access
            </ButtonLink>
          </div>
        </div>

        <div className="rounded-[var(--radius-md)] border border-[var(--hairline)] bg-surface p-6 sm:p-8">
          <TechnicalLabel tone="primary">CONTACT-LED ACCESS</TechnicalLabel>
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-[var(--text-secondary)]">
            Access arrangements depend on customer needs and intended use. There is no public
            freemium tier or self-service registration for the live platform.
          </p>
          <ol className="mt-6 divide-y divide-[var(--hairline)] border-t border-[var(--hairline)]">
            {[
              ["01", "Explore the open public demo"],
              ["02", "Tell us what you want to develop"],
              ["03", "Discuss suitable access with the team"],
            ].map(([number, text]) => (
              <li key={number} className="flex items-baseline gap-4 py-3.5">
                <span className="technical-label text-primary">{number}</span>
                <span className="text-[0.9375rem]">{text}</span>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
