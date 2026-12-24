import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  BlueprintPreview,
  ComparisonPreview,
  CostPreview,
  ExperimentPreview,
  FormulationPreview,
  IngredientPreview,
} from "@/components/shared/ProductPreviews";
import { Container } from "@/components/ui/Container";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import type { PreviewKind } from "@/content/site";

const previewComponents: Record<PreviewKind, (props: { className?: string }) => React.JSX.Element> = {
  blueprint: BlueprintPreview,
  formulation: FormulationPreview,
  ingredient: IngredientPreview,
  cost: CostPreview,
  experiment: ExperimentPreview,
  comparison: ComparisonPreview,
};

type PlatformFeatureBlockProps = {
  id?: string;
  eyebrow: string;
  title: string;
  description: string;
  detail: string;
  visual: PreviewKind;
  image: { src: string; alt: string };
  reverse?: boolean;
  showDemoLink?: boolean;
};

export function PlatformFeatureBlock({
  id,
  eyebrow,
  title,
  description,
  detail,
  visual,
  image,
  reverse = false,
  showDemoLink = true,
}: PlatformFeatureBlockProps) {
  const Preview = previewComponents[visual];

  return (
    <section id={id} className="scroll-mt-24 border-b border-[var(--hairline)] py-16 lg:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className={reverse ? "lg:order-2" : ""}>
            <div className="relative aspect-[4/4.2] overflow-hidden rounded-[var(--radius-md)] bg-[var(--surface-secondary)]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className={reverse ? "lg:order-1" : ""}>
            <TechnicalLabel tone="primary">{eyebrow}</TechnicalLabel>
            <h3 className="mt-4 text-[clamp(1.75rem,2.6vw,2.5rem)] leading-[1.18] tracking-[-0.02em]">
              {title}
            </h3>
            <p className="mt-4 text-[1.0625rem] leading-[1.55] measure">{description}</p>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-[var(--text-secondary)] measure">
              {detail}
            </p>
            {showDemoLink && (
              <Link
                href="/demo#workspace"
                className="mt-6 inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-primary underline decoration-[var(--hairline)] underline-offset-4 hover:decoration-primary"
              >
                Try this in the demo
                <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.8} />
              </Link>
            )}
            <div className="mt-8">
              <Preview />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
