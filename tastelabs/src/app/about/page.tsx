import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { ClosingCTA } from "@/components/website/ClosingCTA";
import { PageHeader } from "@/components/website/PageHeader";
import { brand } from "@/config/brand";
import { siteImages } from "@/config/images";
import { integrityNotes } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Ingreients' purpose and approach to connecting product ideas, formulations, ingredient knowledge and real experimentation.",
};

const principles = [
  {
    number: "01",
    title: "Product development before generic AI interaction",
    text: "The interface is organised around the work of developing a product, not around an open chat box.",
  },
  {
    number: "02",
    title: "Real functionality over decorative complexity",
    text: "Calculations, version comparisons and records are concrete, testable and deterministic.",
  },
  {
    number: "03",
    title: "Evidence and traceability over unsupported claims",
    text: "Calculated values, suggestions, supplied inputs and physical observations remain clearly distinguished.",
  },
  {
    number: "04",
    title: "Approachable to beginners, useful to professionals",
    text: "Structured enough for a development team, clear enough for someone making their first beverage concept.",
  },
  {
    number: "05",
    title: "A coherent history for every project",
    text: "Concepts, formulations, experiments and reports stay connected in one development record.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="COMPANY / ABOUT"
        title="Making structured product development more accessible."
        description="Ingreients is an AI-assisted food and beverage product innovation environment built to reduce the complexity and fragmentation of developing new products."
        meta={brand.category}
      />

      <section className="border-b border-[var(--hairline)] py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="relative aspect-[4/4.2] overflow-hidden rounded-[var(--radius-md)] bg-[var(--surface-secondary)]">
            <Image
              src={siteImages.preparation.src}
              alt={siteImages.preparation.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <TechnicalLabel tone="primary">PURPOSE</TechnicalLabel>
            <h2 className="text-subhead mt-4">{brand.tagline}</h2>
            <p className="mt-5 text-[1.0625rem] leading-relaxed text-[var(--text-secondary)] measure">
              {brand.statement}
            </p>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-[var(--text-secondary)] measure">
              Developing a food or beverage product involves concept work, ingredient research,
              formulation arithmetic, physical experiments and careful documentation. These activities
              are often spread across disconnected files. Ingreients brings them into a single
              structured environment while making clear where human judgement and physical validation
              are still required.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-b border-[var(--hairline)] py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="PRODUCT PRINCIPLES"
            title="How we think about the platform."
            description="These principles guide what Ingreients includes, what it labels and what it refuses to claim."
          />
          <div className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-[var(--hairline)] bg-[var(--hairline)] md:grid-cols-2 lg:grid-cols-3">
            {principles.map((principle) => (
              <article key={principle.number} className="flex flex-col bg-surface p-6">
                <TechnicalLabel tone="primary">{principle.number}</TechnicalLabel>
                <h3 className="mt-4 text-[1.0625rem] leading-snug font-medium">{principle.title}</h3>
                <p className="mt-2.5 text-[0.875rem] leading-relaxed text-[var(--text-secondary)]">
                  {principle.text}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <TechnicalLabel tone="primary">TRANSPARENCY</TechnicalLabel>
            <h2 className="text-section mt-4">What Ingreients does not claim.</h2>
          </div>
          <ul className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
            {integrityNotes.map((note) => (
              <li key={note} className="py-4 text-[1rem] leading-relaxed">
                {note}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ClosingCTA />
    </>
  );
}
