"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { FormulationPreview } from "@/components/shared/ProductPreviews";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { brand, ctaLabels } from "@/config/brand";
import { siteImages } from "@/config/images";

export function Hero() {
  const reduced = useReducedMotion();

  const item = {
    hidden: { opacity: 0, y: reduced ? 0 : 12 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: reduced ? 0.2 : 0.6, delay: custom * 0.1, ease: [0.2, 0, 0, 1] as const },
    }),
  };

  return (
    <section className="relative overflow-hidden border-b border-[var(--hairline)]">
      <Container className="grid items-center gap-12 pb-16 pt-14 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-10 lg:pb-24 lg:pt-20 xl:gap-16">
        <motion.div
          initial="hidden"
          animate="visible"
          className="relative z-10 flex flex-col items-start"
        >
          <motion.div variants={item} custom={0} className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-primary" />
            <TechnicalLabel tone="primary">{brand.category}</TechnicalLabel>
          </motion.div>

          <motion.h1 variants={item} custom={1} className="text-hero mt-6 max-w-[14ch]">
            Where food ideas become products.
          </motion.h1>

          <motion.p variants={item} custom={2} className="text-lead mt-6 max-w-[48ch]">
            {brand.description}
          </motion.p>

          <motion.div
            variants={item}
            custom={3}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <ButtonLink href="/demo" size="lg">
              {ctaLabels.exploreDemo}
              <ArrowRight aria-hidden="true" size={17} strokeWidth={1.8} />
            </ButtonLink>
            <ButtonLink href="/platform" variant="outline" size="lg">
              {ctaLabels.discoverPlatform}
            </ButtonLink>
          </motion.div>

          <motion.div
            variants={item}
            custom={4}
            className="mt-12 grid w-full max-w-[520px] grid-cols-2 gap-4 border-t border-[var(--hairline)] pt-5"
          >
            <div>
              <p className="text-[0.8125rem] font-medium">Open public demo</p>
              <p className="mt-1 text-[0.75rem] leading-snug text-[var(--text-secondary)]">
                Explore a sample project without registering.
              </p>
            </div>
            <div className="border-l border-[var(--hairline)] pl-4">
              <p className="text-[0.8125rem] font-medium">Live platform access</p>
              <p className="mt-1 text-[0.75rem] leading-snug text-[var(--text-secondary)]">
                Arranged directly with the Ingreient team.
              </p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduced ? 0.2 : 0.75,
            delay: reduced ? 0 : 0.35,
            ease: [0.2, 0, 0, 1],
          }}
          className="relative lg:pl-8"
        >
          <div className="relative ml-auto w-full max-w-[600px]">
            <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-[var(--radius-md)] bg-[var(--surface-secondary)] sm:aspect-[4/3.7]">
              <Image
                src={siteImages.hero.src}
                alt={siteImages.hero.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
              <div className="absolute left-4 top-4 rounded-[var(--radius-xs)] border border-white/25 bg-[var(--primary)]/90 px-2.5 py-1.5 backdrop-blur-sm">
                <span className="technical-label uppercase text-primary-foreground">
                  SPECIMEN 001 · SAMPLE PROJECT
                </span>
              </div>
              <div className="absolute bottom-4 right-4 max-w-[220px] rounded-[var(--radius-sm)] bg-[var(--background)]/95 px-3 py-2 backdrop-blur-sm">
                <p className="technical-label uppercase text-primary">Ginger &amp; Pineapple</p>
                <p className="mt-0.5 text-[0.75rem] leading-snug text-[var(--text-secondary)]">
                  Sample project used throughout the public demo
                </p>
              </div>
            </div>

            <div className="relative z-10 -mt-10 w-[calc(100%-1.5rem)] sm:-mt-14 sm:ml-0 sm:w-[88%] lg:-ml-10 lg:w-[92%]">
              <FormulationPreview />
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
