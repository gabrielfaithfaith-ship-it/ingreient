import { AccessSection } from "@/components/website/AccessSection";
import { AudienceSection } from "@/components/website/AudienceSection";
import { CapabilitiesBento } from "@/components/website/CapabilitiesBento";
import { ClosingCTA } from "@/components/website/ClosingCTA";
import { DemoInvitation } from "@/components/website/DemoInvitation";
import { DevelopmentJourney } from "@/components/website/DevelopmentJourney";
import { Hero } from "@/components/website/Hero";
import { PlatformFeatureBlock } from "@/components/website/PlatformFeatureBlock";
import { ProblemOpportunity } from "@/components/website/ProblemOpportunity";
import { WorkflowStrip } from "@/components/website/WorkflowStrip";
import { siteImages } from "@/config/images";
import { capabilities } from "@/content/site";

export default function HomePage() {
  const [concept, formulation, , , experiment] = capabilities;

  return (
    <>
      <Hero />
      <DevelopmentJourney />
      <ProblemOpportunity />

      <div>
        <PlatformFeatureBlock
          {...concept}
          eyebrow="CONCEPT DEVELOPMENT"
          image={siteImages.icedTea}
        />
        <PlatformFeatureBlock
          {...formulation}
          eyebrow="FORMULATION SYSTEM"
          image={siteImages.ingredients}
          reverse
        />
        <PlatformFeatureBlock
          {...experiment}
          eyebrow="EXPERIMENT LAB"
          image={siteImages.samples}
        />
      </div>

      <CapabilitiesBento />
      <DemoInvitation />
      <AudienceSection />
      <WorkflowStrip />
      <AccessSection />
      <ClosingCTA />
    </>
  );
}
