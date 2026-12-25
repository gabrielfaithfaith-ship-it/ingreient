import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/website/ContactForm";
import { PageHeader } from "@/components/website/PageHeader";

export const metadata: Metadata = {
  title: "Contact the Team",
  description:
    "Enquire about accessing the Ingreients live platform, discuss product-development requirements or ask the team a question.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="CONTACT / ACCESS ENQUIRIES"
        title="Contact the Team."
        description="Tell us about the product you want to develop and what you need from a development environment. We review every enquiry before coordinating access."
        meta="CONTACT-LED LIVE ACCESS"
      />
      <section className="py-16 lg:py-24">
        <Container>
          <ContactForm />
        </Container>
      </section>
    </>
  );
}
