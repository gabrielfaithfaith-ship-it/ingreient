import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { ClosingCTA } from "@/components/website/ClosingCTA";
import { PageHeader } from "@/components/website/PageHeader";
import { contactConfig } from "@/config/brand";
import { siteImages } from "@/config/images";

export const metadata: Metadata = {
  title: "Plans and Subscription",
  description:
    "Ingreients uses a contact-led access model. Speak with our team about a development environment shaped around your needs.",
};

export default function PlansPage() {
  return (
    <>
      <PageHeader
        eyebrow="ACCESS / PLANS AND SUBSCRIPTION"
        title="A development environment built around your ambitions."
        description="Whether you're exploring your first product concept or managing product innovation across a business, speak with our team about accessing the Ingreients platform."
        meta="CONTACT-LED ACCESS"
      />

      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
            <div>
              <h2 className="text-subhead">Access shaped around your work, not a fixed tier.</h2>
              <p className="mt-5 text-[1.0625rem] leading-relaxed text-[var(--text-secondary)] measure">
                Access arrangements depend on customer needs and intended use. Instead of publishing
                standard tiers or invented prices, we discuss your product-development requirements
                directly and agree on suitable access with you.
              </p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-[var(--text-secondary)] measure">
                Contacting the team does not automatically grant access. We review emails and
                coordinate appropriate onboarding.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <ButtonLink href={contactConfig.mailto} size="lg">
                  Contact the Team
                  <ArrowRight aria-hidden="true" size={17} strokeWidth={1.8} />
                </ButtonLink>
                <ButtonLink href="/demo" variant="outline" size="lg">
                  Explore the Demo
                </ButtonLink>
              </div>

              <div className="mt-12 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
                {[
                  [
                    "Open public demo",
                    "Available to everyone without registration, payment or email submission. Uses clearly labelled sample data and local calculations.",
                  ],
                  [
                    "Live platform access",
                    "Arranged by email with the Ingreients team following a discussion of your needs and intended use.",
                  ],
                  [
                    "Business and enterprise requirements",
                    "Can be discussed directly with the team. Tailored capabilities are only described when they actually exist.",
                  ],
                ].map(([title, text]) => (
                  <div key={title} className="py-5">
                    <h3 className="text-[1rem] font-medium">{title}</h3>
                    <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-[var(--text-secondary)]">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="relative aspect-[4/4.5] overflow-hidden rounded-[var(--radius-md)] bg-[var(--surface-secondary)]">
                <Image
                  src={siteImages.hero.src}
                  alt={siteImages.hero.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 rounded-[var(--radius-sm)] border border-[var(--hairline)] bg-surface p-5">
                <TechnicalLabel tone="primary">WHAT TO INCLUDE IN YOUR EMAIL</TechnicalLabel>
                <ul className="mt-3 flex flex-col gap-2 text-[0.875rem] text-[var(--text-secondary)]">
                  <li>Whether you are an individual, entrepreneur or organisation</li>
                  <li>The kind of food or beverage product you want to develop</li>
                  <li>Which workflows and capabilities matter most to you</li>
                  <li>Any timeline or collaboration context worth knowing</li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <ClosingCTA />
    </>
  );
}
