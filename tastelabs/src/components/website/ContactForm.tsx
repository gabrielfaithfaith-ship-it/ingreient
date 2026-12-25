"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Field, Select, TextArea, TextInput } from "@/components/ui/Input";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { contactConfig } from "@/config/brand";

type FormValues = {
  fullName: string;
  email: string;
  organisation: string;
  customerType: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const interestOptions = [
  "Concept development",
  "Formulation",
  "Ingredient intelligence",
  "Cost and yield",
  "Experimentation",
  "Sensory evaluation",
  "Version comparison",
  "Development reports",
];

const customerTypes = [
  "Independent creator",
  "Food and beverage entrepreneur",
  "Product developer / food scientist",
  "Established business",
  "Other",
];

const emptyValues: FormValues = {
  fullName: "",
  email: "",
  organisation: "",
  customerType: "",
  message: "",
};

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.fullName.trim()) errors.fullName = "Enter your full name.";
  if (!values.email.trim()) {
    errors.email = "Enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address, for example name@company.com.";
  }
  if (!values.customerType) errors.customerType = "Select the option that best describes you.";
  if (!values.message.trim()) {
    errors.message = "Tell us a little about what you want to develop.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Add a little more detail (at least 10 characters).";
  }
  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [interests, setInterests] = useState<string[]>([]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [prepared, setPrepared] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((previous) => ({ ...previous, [key]: value }));
    if (errors[key]) setErrors((previous) => ({ ...previous, [key]: undefined }));
  }

  function toggleInterest(interest: string) {
    setInterests((previous) =>
      previous.includes(interest)
        ? previous.filter((item) => item !== interest)
        : [...previous, interest],
    );
  }

  function buildEnquiry() {
    return [
      `Full name: ${values.fullName.trim()}`,
      `Email: ${values.email.trim()}`,
      `Organisation: ${values.organisation.trim() || "Not provided"}`,
      `Customer type: ${values.customerType}`,
      `Product-development interests: ${interests.length ? interests.join(", ") : "Not specified"}`,
      "",
      "Message:",
      values.message.trim(),
    ].join("\n");
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setPrepared(null);
    setCopied(false);
    setCopyFailed(false);

    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      const element = formRef.current?.querySelector<HTMLElement>(`[name="${firstError}"]`);
      element?.focus();
      return;
    }

    // Mailto-only delivery: compose the enquiry in the visitor's email app.
    // Never report "sent" — delivery happens only when the visitor sends the email.
    setPrepared(buildEnquiry());
  }

  const mailtoHref = prepared
    ? `mailto:${contactConfig.email}?subject=${encodeURIComponent(
        `Ingreients platform enquiry — ${values.fullName.trim()}`,
      )}&body=${encodeURIComponent(prepared)}`
    : "#";

  async function copyEnquiry() {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared);
      setCopied(true);
      setCopyFailed(false);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
      <form
        ref={formRef}
        noValidate
        onSubmit={onSubmit}
        className="rounded-[var(--radius-md)] border border-[var(--hairline)] bg-surface p-6 sm:p-8"
      >
        <TechnicalLabel tone="primary">ENQUIRY FORM</TechnicalLabel>
        <h2 className="mt-3 text-[1.5rem] tracking-[-0.015em]">Tell us what you are developing.</h2>
        <p className="mt-2 text-[0.875rem] leading-relaxed text-[var(--text-secondary)]">
          Fields marked * are required. Your enquiry is reviewed by the Ingreients team; submitting an
          enquiry does not automatically grant platform access.
        </p>

        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          <Field id="fullName" label="Full name" required error={errors.fullName}>
            {(props) => (
              <TextInput
                {...props}
                name="fullName"
                autoComplete="name"
                value={values.fullName}
                onChange={(event) => update("fullName", event.target.value)}
                placeholder="Your name"
                hasError={Boolean(errors.fullName)}
              />
            )}
          </Field>

          <Field id="email" label="Email address" required error={errors.email}>
            {(props) => (
              <TextInput
                {...props}
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(event) => update("email", event.target.value)}
                placeholder="name@company.com"
                hasError={Boolean(errors.email)}
              />
            )}
          </Field>

          <Field id="organisation" label="Organisation" hint="Optional">
            {(props) => (
              <TextInput
                {...props}
                name="organisation"
                autoComplete="organization"
                value={values.organisation}
                onChange={(event) => update("organisation", event.target.value)}
                placeholder="Company, brand or project"
              />
            )}
          </Field>

          <Field id="customerType" label="Customer type" required error={errors.customerType}>
            {(props) => (
              <Select
                {...props}
                name="customerType"
                value={values.customerType}
                onChange={(event) => update("customerType", event.target.value)}
                hasError={Boolean(errors.customerType)}
              >
                <option value="">Select an option</option>
                {customerTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </Select>
            )}
          </Field>
        </div>

        <fieldset className="mt-6">
          <legend className="text-[0.875rem] font-medium">Product-development interests</legend>
          <p className="mt-1 text-[0.8125rem] text-[var(--text-secondary)]">
            Select any areas relevant to your enquiry.
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {interestOptions.map((interest) => (
              <label
                key={interest}
                className="flex cursor-pointer items-center gap-2.5 rounded-[var(--radius-sm)] border border-[var(--hairline)] px-3 py-2 text-[0.875rem] transition-colors duration-150 hover:bg-[var(--surface-secondary)]"
              >
                <input
                  type="checkbox"
                  checked={interests.includes(interest)}
                  onChange={() => toggleInterest(interest)}
                  className="h-4 w-4 accent-[var(--primary)]"
                />
                {interest}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-6">
          <Field id="message" label="Message" required error={errors.message}>
            {(props) => (
              <TextArea
                {...props}
                name="message"
                value={values.message}
                onChange={(event) => update("message", event.target.value)}
                placeholder="Describe the product you want to develop and what you hope to achieve with Ingreients."
                hasError={Boolean(errors.message)}
              />
            )}
          </Field>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <Button type="submit" size="lg">
            Prepare enquiry
          </Button>
          <p className="max-w-[34ch] text-[0.8125rem] leading-snug text-[var(--text-secondary)]">
            This prepares an email in your own email app. Nothing is sent until you send it.
          </p>
        </div>

        {prepared && (
          <div
            role="status"
            className="mt-7 rounded-[var(--radius-sm)] border border-[var(--hairline)] bg-[var(--surface-secondary)] p-5"
          >
            <TechnicalLabel tone="primary">ENQUIRY PREPARED — NOT SENT</TechnicalLabel>
            <p className="mt-2 text-[0.875rem] leading-relaxed text-[var(--text-secondary)]">
              Check the details below, then open your email app or copy the text to send your enquiry
              to <span className="font-medium text-foreground">{contactConfig.email}</span>.
            </p>
            <pre className="mt-4 max-h-56 overflow-auto overscroll-contain whitespace-pre-wrap rounded-[var(--radius-xs)] border border-[var(--hairline)] bg-surface p-3 font-sans text-[0.8125rem] leading-relaxed">
              {prepared}
            </pre>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={mailtoHref} className="inline-flex min-h-9 items-center gap-2 rounded-[var(--radius-sm)] border border-primary bg-primary px-3.5 py-2 text-[0.875rem] font-medium text-primary-foreground transition-colors duration-150 hover:bg-[var(--primary-hover)]">
                <Mail aria-hidden="true" size={15} strokeWidth={1.8} />
                Open in email app
              </a>
              <Button variant="outline" size="sm" onClick={copyEnquiry}>
                {copied ? (
                  <>
                    <Check aria-hidden="true" size={15} strokeWidth={1.8} />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy aria-hidden="true" size={15} strokeWidth={1.8} />
                    Copy enquiry text
                  </>
                )}
              </Button>
            </div>
            {copyFailed && (
              <p role="alert" className="mt-3 text-[0.8125rem] text-[var(--warning-text)]">
                Clipboard access was unavailable. Select the text above to copy it manually, or use
                the email app link.
              </p>
            )}
          </div>
        )}
      </form>

      <aside className="flex flex-col gap-6">
        <div className="rounded-[var(--radius-md)] border border-[var(--hairline)] bg-[var(--surface-secondary)] p-6">
          <TechnicalLabel tone="primary">DIRECT CONTACT</TechnicalLabel>
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-[var(--text-secondary)]">
            Prefer to write directly? Address your enquiry to:
          </p>
          <a
            href={`mailto:${contactConfig.email}`}
            className="mt-3 inline-block text-[1.0625rem] font-medium text-primary underline decoration-[var(--hairline)] underline-offset-4 hover:decoration-primary"
          >
            {contactConfig.email}
          </a>
          <p className="mt-4 text-[0.8125rem] leading-relaxed text-[var(--text-secondary)]">
            Live platform access is discussed by email. There is no public self-service registration
            or automatic free trial.
          </p>
        </div>

        <div className="rounded-[var(--radius-md)] border border-[var(--hairline)] bg-surface p-6">
          <TechnicalLabel tone="primary">BEFORE YOU WRITE</TechnicalLabel>
          <ul className="mt-4 flex flex-col gap-3 text-[0.875rem] leading-relaxed text-[var(--text-secondary)]">
            <li>Want to see the product first? Explore the open public demo — no account needed.</li>
            <li>The demo contains illustrative sample data and local calculations only.</li>
            <li>Tell us whether you are an individual, entrepreneur or organisation so we can respond appropriately.</li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
