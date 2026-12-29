import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { PageHeader } from "@/components/website/PageHeader";
import { contactConfig } from "@/config/brand";

export const metadata: Metadata = {
  title: "Contact the Team",
  description:
    "Email the Ingreients team directly about live platform access, product-development requirements or a question.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="CONTACT / ACCESS ENQUIRIES"
        title="Contact the Team."
        description="Tell us about the product you want to develop and what you need from a development environment. Write to us directly by email — we review every message before coordinating access."
        meta="CONTACT-LED LIVE ACCESS"
      />
      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
            <div className="rounded-[var(--radius-md)] border border-[var(--hairline)] bg-surface p-6 sm:p-8">
              <TechnicalLabel tone="primary">DIRECT EMAIL</TechnicalLabel>
              <h2 className="mt-3 text-[1.5rem] tracking-[-0.015em]">
                Write to {contactConfig.email}.
              </h2>
              <p className="mt-3 max-w-[52ch] text-[0.9375rem] leading-relaxed text-[var(--text-secondary)]">
                Share what you are building, whether you are an individual creator or an organisation,
                and which parts of Ingreients matter to you. Your message opens in your own email app
                and is only sent when you send it.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <ButtonLink href={contactConfig.mailto} size="lg">
                  <Mail aria-hidden="true" size={17} strokeWidth={1.8} />
                  Email {contactConfig.email}
                </ButtonLink>
              </div>
              <p className="mt-5 text-[0.8125rem] leading-relaxed text-[var(--text-secondary)]">
                Prefer to copy the address?{" "}
                <a
                  href={contactConfig.mailto}
                  className="font-medium text-primary underline decoration-[var(--hairline)] underline-offset-4 hover:decoration-primary"
                >
                  {contactConfig.email}
                </a>
              </p>
            </div>

            <aside className="flex flex-col gap-6">
              <div className="rounded-[var(--radius-md)] border border-[var(--hairline)] bg-[var(--surface-secondary)] p-6">
                <TechnicalLabel tone="primary">LIVE ACCESS</TechnicalLabel>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-[var(--text-secondary)]">
                  Live platform access is discussed directly by email. There is no public self-service
                  registration or automatic free trial, and contacting the team does not automatically
                  grant access.
                </p>
              </div>

              <div className="rounded-[var(--radius-md)] border border-[var(--hairline)] bg-surface p-6">
                <TechnicalLabel tone="primary">BEFORE YOU WRITE</TechnicalLabel>
                <ul className="mt-4 flex flex-col gap-3 text-[0.875rem] leading-relaxed text-[var(--text-secondary)]">
                  <li>
                    Want to see the product first? Explore the open public demo — no account needed.
                  </li>
                  <li>The demo contains illustrative sample data and local calculations only.</li>
                  <li>
                    Tell us whether you are an individual, entrepreneur or organisation so we can
                    respond appropriately.
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
