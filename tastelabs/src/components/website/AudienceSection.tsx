import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { siteImages } from "@/config/images";
import { audiences } from "@/content/site";

export function AudienceSection() {

  return (
    <section className="border-b border-[var(--hairline)] py-20 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="05 / SOLUTIONS"
              title="Built for people who develop products."
              description="From a first concept to structured innovation work, Ingreients supports different stages of product development."
            />
            <div className="relative mt-8 hidden aspect-[4/3.4] overflow-hidden rounded-[var(--radius-md)] bg-[var(--surface-secondary)] lg:block">
              <Image
                src={siteImages.samples.src}
                alt={siteImages.samples.alt}
                fill
                sizes="35vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="border-t border-[var(--hairline)]">
            {audiences.map((audience) => (
              <article
                key={audience.id}
                id={audience.id}
                className="scroll-mt-24 grid gap-4 border-b border-[var(--hairline)] py-7 sm:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] sm:gap-8"
              >
                <div>
                  <TechnicalLabel tone="primary">{audience.eyebrow}</TechnicalLabel>
                  <h3 className="mt-2.5 text-[1.375rem] leading-snug tracking-[-0.015em]">
                    {audience.title}
                  </h3>
                </div>
                <div>
                  <p className="text-[1rem] leading-relaxed">{audience.description}</p>
                  <p className="mt-2.5 text-[0.875rem] leading-relaxed text-[var(--text-secondary)]">
                    {audience.detail}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
                    {audience.relevantModules.map((module) => (
                      <span
                        key={module}
                        className="technical-label uppercase text-[var(--text-secondary)]"
                      >
                        {module}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
            <div className="pt-6">
              <Link
                href="/solutions"
                className="inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-primary underline decoration-[var(--hairline)] underline-offset-4 hover:decoration-primary"
              >
                Explore solutions in detail
                <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.8} />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
