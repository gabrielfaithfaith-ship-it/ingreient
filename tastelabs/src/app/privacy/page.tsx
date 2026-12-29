import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { PageHeader } from "@/components/website/PageHeader";
import { contactConfig } from "@/config/brand";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How the Ingreients public website and demo handle information.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="LEGAL / PRIVACY"
        title="Privacy Policy"
        description="A plain explanation of how the public website and demo handle information."
      />
      <section className="py-16 lg:py-20">
        <Container className="max-w-[820px]">
          <div className="space-y-8 text-[0.9375rem] leading-relaxed text-[var(--text-secondary)]">
            <div>
              <TechnicalLabel tone="primary">LOCAL DEMO STATE</TechnicalLabel>
              <p className="mt-2">
                This public website and interactive demo run in your browser. Demo edits, ingredient
                prices and calculated values remain in local browser state while the demo page is
                open and are not transmitted to an Ingreients server. Resetting the demo clears those
                changes.
              </p>
            </div>
            <div>
              <TechnicalLabel tone="primary">CONTACT ENQUIRIES</TechnicalLabel>
              <p className="mt-2">
                Contact links on this website open your own email app addressed to{" "}
                {contactConfig.email}. There is no website contact form and nothing is submitted to or
                stored by this website; a message is sent only if you choose to send it from your email
                app. Once delivered, the message is handled in Ingreients&apos; email inbox and used to
                respond to your request and discuss platform access.
              </p>
            </div>
            <div>
              <TechnicalLabel tone="primary">EXTERNAL RESOURCES</TechnicalLabel>
              <p className="mt-2">
                Typography stylesheets are loaded from Fontshare and Google Fonts. No analytics,
                advertising or third-party tracking scripts are included on this website.
              </p>
            </div>
            <div>
              <TechnicalLabel tone="primary">QUESTIONS</TechnicalLabel>
              <p className="mt-2">
                For questions about privacy or data handling, contact{" "}
                <a
                  href={`mailto:${contactConfig.email}`}
                  className="font-medium text-primary underline decoration-[var(--hairline)] underline-offset-4"
                >
                  {contactConfig.email}
                </a>
                .
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
