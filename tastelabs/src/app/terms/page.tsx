import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { PageHeader } from "@/components/website/PageHeader";
import { contactConfig } from "@/config/brand";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms covering use of the Ingreients public website and interactive demo.",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="LEGAL / TERMS"
        title="Terms of Service"
        description="The terms that apply to the public website and the open demonstration workspace."
      />
      <section className="py-16 lg:py-20">
        <Container className="max-w-[820px]">
          <div className="space-y-8 text-[0.9375rem] leading-relaxed text-[var(--text-secondary)]">
            <div>
              <TechnicalLabel tone="primary">PUBLIC DEMO</TechnicalLabel>
              <p className="mt-2">
                The interactive demo is open to visitors without registration or payment. All
                projects, formulations, ingredient profiles, prices and sensory observations shown in
                the demo are illustrative sample data. Calculations are deterministic and run locally
                in your browser. Sample content must not be treated as scientifically validated,
                physically tested, safe, shelf-stable or commercially approved.
              </p>
            </div>
            <div>
              <TechnicalLabel tone="primary">LIVE PLATFORM ACCESS</TechnicalLabel>
              <p className="mt-2">
                Live Ingreients access is arranged through direct discussion with the team. Submitting
                an enquiry does not create an account or grant access, and no public freemium or
                self-service trial is offered.
              </p>
            </div>
            <div>
              <TechnicalLabel tone="primary">PROFESSIONAL RESPONSIBILITY</TechnicalLabel>
              <p className="mt-2">
                Ingreients does not replace food scientists, physical testing, food-safety procedures
                or regulatory review. Any real-world product development requires appropriate
                verification by qualified specialists.
              </p>
            </div>
            <div>
              <TechnicalLabel tone="primary">CONTACT</TechnicalLabel>
              <p className="mt-2">
                Questions about these terms can be sent to{" "}
                <a
                  href={`mailto:${contactConfig.email}`}
                  className="font-medium text-primary underline decoration-[var(--hairline)] underline-offset-4"
                >
                  {contactConfig.email}
                </a>
                . Final terms will be published alongside the live access and subscription workflow
                before launch.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
