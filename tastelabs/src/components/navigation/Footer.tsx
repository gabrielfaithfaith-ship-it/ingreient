import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { brand, contactConfig } from "@/config/brand";
import { footerColumns } from "@/config/navigation";

export function Footer() {
  return (
    <footer className="no-print border-t border-[var(--hairline)] bg-[var(--surface-secondary)]">
      <Container className="py-14 lg:py-20">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-3 lg:grid-cols-6">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="grid h-7 w-7 grid-cols-2 gap-[3px] rounded-[3px] bg-primary p-[5px]"
              >
                <span className="rounded-[1px] bg-primary-foreground" />
                <span className="rounded-[1px] bg-primary-foreground/55" />
                <span className="rounded-[1px] bg-primary-foreground/55" />
                <span className="rounded-[1px] bg-primary-foreground" />
              </span>
              <span className="text-[0.9375rem] font-semibold tracking-[0.045em]">
                {brand.wordmark}
              </span>
            </Link>
            <p className="mt-5 max-w-[26ch] text-[0.875rem] leading-relaxed text-[var(--text-secondary)]">
              {brand.tagline}
            </p>
            <TechnicalLabel className="mt-6">{brand.category}</TechnicalLabel>
          </div>

          {footerColumns.map((column) => (
            <div key={column.heading}>
              <TechnicalLabel className="mb-4 text-foreground/70">{column.heading}</TechnicalLabel>
              <ul className="flex flex-col gap-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("mailto:") ? (
                      <a
                        href={link.href}
                        className="text-[0.875rem] text-[var(--text-secondary)] transition-colors duration-150 hover:text-primary"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-[0.875rem] text-[var(--text-secondary)] transition-colors duration-150 hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[var(--hairline)] pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.8125rem] text-[var(--text-secondary)]">
            © {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>
          <div className="flex flex-col gap-1 sm:items-end">
            <a
              href={`mailto:${contactConfig.email}`}
              className="text-[0.875rem] font-medium text-primary underline decoration-[var(--hairline)] underline-offset-4 hover:decoration-primary"
            >
              {contactConfig.email}
            </a>
            <p className="text-[0.75rem] text-[var(--text-secondary)]">
              Public demo uses illustrative sample data. Live access is arranged with the team.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
