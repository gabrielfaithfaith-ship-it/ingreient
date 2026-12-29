"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { brand, contactConfig, ctaLabels } from "@/config/brand";
import { primaryNavigation, type NavItem } from "@/config/navigation";

function BrandMark({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className={`grid h-7 w-7 grid-cols-2 gap-[3px] rounded-[3px] p-[5px] ${
          onDark ? "bg-primary-foreground" : "bg-primary"
        }`}
      >
        <span className={`rounded-[1px] ${onDark ? "bg-primary" : "bg-primary-foreground"}`} />
        <span
          className={`rounded-[1px] opacity-55 ${onDark ? "bg-primary" : "bg-primary-foreground"}`}
        />
        <span
          className={`rounded-[1px] opacity-55 ${onDark ? "bg-primary" : "bg-primary-foreground"}`}
        />
        <span className={`rounded-[1px] ${onDark ? "bg-primary" : "bg-primary-foreground"}`} />
      </span>
      <span
        className={`text-[0.9375rem] font-semibold tracking-[0.045em] ${
          onDark ? "text-primary-foreground" : "text-foreground"
        }`}
      >
        {brand.wordmark}
      </span>
    </span>
  );
}

function isActive(href: string, pathname: string) {
  if (href === "/") return pathname === "/";
  const base = href.split("#")[0];
  return pathname === base || pathname.startsWith(`${base}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const dropdownButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const mobileFirstLinkRef = useRef<HTMLAnchorElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);

  const isDemoRoute = pathname.startsWith("/demo");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (openDropdown) {
          setOpenDropdown(null);
        }
        if (mobileOpen) {
          setMobileOpen(false);
          mobileToggleRef.current?.focus();
        }
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [mobileOpen, openDropdown]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    mobileFirstLinkRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  function onDropdownKeyDown(event: React.KeyboardEvent, item: NavItem) {
    if (!item.children) return;
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (openDropdown === item.label) {
        setOpenDropdown(null);
        return;
      }
      setOpenDropdown(item.label);
      requestAnimationFrame(() => {
        const first = document.querySelector<HTMLAnchorElement>(
          `[data-dropdown-panel="${CSS.escape(item.label)}"] a`,
        );
        first?.focus();
      });
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setOpenDropdown(null);
      dropdownButtonRefs.current[item.label]?.focus();
    }
  }

  return (
    <header
      ref={navRef}
      className={`no-print sticky top-0 z-50 border-b transition-colors duration-200 ${
        scrolled
          ? "border-[var(--hairline)] bg-[var(--background)]/95 shadow-[var(--shadow-nav)] backdrop-blur-md"
          : "border-transparent bg-[var(--background)]"
      }`}
    >
      <Container className="flex h-[68px] items-center justify-between gap-6">
        <Link href="/" aria-label={`${brand.name} home`} className="rounded-[var(--radius-xs)]">
          <BrandMark />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {primaryNavigation.map((item) => {
            const active = isActive(item.href, pathname);
            const hasChildren = Boolean(item.children?.length);
            const expanded = openDropdown === item.label;

            if (!hasChildren) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-[var(--radius-sm)] px-3.5 py-2 text-[0.9375rem] transition-colors duration-150 ${
                    active
                      ? "bg-secondary/70 font-medium text-primary"
                      : "text-[var(--text-secondary)] hover:bg-surface-secondary hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <div key={item.label} className="relative">
                <button
                  ref={(node) => {
                    dropdownButtonRefs.current[item.label] = node;
                  }}
                  type="button"
                  aria-expanded={expanded}
                  aria-haspopup="true"
                  aria-controls={`dropdown-${item.label.replace(/\s+/g, "-")}`}
                  onClick={() => setOpenDropdown(expanded ? null : item.label)}
                  onKeyDown={(event) => onDropdownKeyDown(event, item)}
                  className={`inline-flex items-center gap-1 rounded-[var(--radius-sm)] px-3.5 py-2 text-[0.9375rem] transition-colors duration-150 ${
                    active
                      ? "bg-secondary/70 font-medium text-primary"
                      : "text-[var(--text-secondary)] hover:bg-surface-secondary hover:text-foreground"
                  }`}
                >
                  {item.label}
                  <ChevronDown
                    aria-hidden="true"
                    size={14}
                    strokeWidth={1.8}
                    className={`transition-transform duration-150 ${expanded ? "rotate-180" : ""}`}
                  />
                </button>

                {expanded && item.children && (
                  <div
                    id={`dropdown-${item.label.replace(/\s+/g, "-")}`}
                    data-dropdown-panel={item.label}
                    className="panel-shadow absolute left-0 top-[calc(100%+10px)] w-[320px] rounded-[var(--radius-md)] border border-hairline bg-surface p-2"
                    onKeyDown={(event) => {
                      if (event.key === "Escape") {
                        setOpenDropdown(null);
                        dropdownButtonRefs.current[item.label]?.focus();
                      }
                    }}
                  >
                    {item.children.map((child) => {
                      const childContent = (
                        <>
                          <span className="block text-[0.9375rem] font-medium text-foreground">
                            {child.label}
                          </span>
                          {child.description && (
                            <span className="mt-0.5 block text-[0.8125rem] leading-snug text-[var(--text-secondary)]">
                              {child.description}
                            </span>
                          )}
                        </>
                      );
                      const childClassName =
                        "block rounded-[var(--radius-sm)] px-3 py-2.5 transition-colors duration-150 hover:bg-surface-secondary";

                      return child.href.startsWith("mailto:") ? (
                        <a
                          key={child.label}
                          href={child.href}
                          onClick={() => setOpenDropdown(null)}
                          className={childClassName}
                        >
                          {childContent}
                        </a>
                      ) : (
                        <Link
                          key={child.label}
                          href={child.href}
                          onClick={() => setOpenDropdown(null)}
                          className={childClassName}
                        >
                          {childContent}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={contactConfig.mailto} className={buttonClasses("primary", "sm")}>
            {ctaLabels.contactTeam}
          </a>
        </div>

        <button
          ref={mobileToggleRef}
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-hairline bg-surface text-foreground lg:hidden"
        >
          {mobileOpen ? <X size={20} strokeWidth={1.8} /> : <Menu size={20} strokeWidth={1.8} />}
        </button>
      </Container>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-x-0 top-[68px] bottom-0 z-40 overflow-y-auto overscroll-contain border-t border-hairline bg-[var(--background)] lg:hidden"
        >
          <Container className="flex flex-col gap-7 py-8">
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[var(--hairline)]">
              {primaryNavigation.map((item, index) => (
                <div key={item.label} className="py-4 first:pt-0">
                  {index === 0 && item.children ? (
                    <>
                      <Link
                        ref={mobileFirstLinkRef}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block text-[1.375rem] font-medium text-foreground"
                      >
                        {item.label}
                      </Link>
                      <div className="mt-3 flex flex-col gap-2 border-l border-[var(--hairline)] pl-4">
                        {item.children.slice(1).map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="py-1 text-[0.9375rem] text-[var(--text-secondary)]"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </>
                  ) : item.children ? (
                    <>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block text-[1.375rem] font-medium text-foreground"
                      >
                        {item.label}
                      </Link>
                      <div className="mt-3 flex flex-col gap-2 border-l border-[var(--hairline)] pl-4">
                        {item.children.map((child) =>
                          child.href.startsWith("mailto:") ? (
                            <a
                              key={child.label}
                              href={child.href}
                              onClick={() => setMobileOpen(false)}
                              className="py-1 text-[0.9375rem] text-[var(--text-secondary)]"
                            >
                              {child.label}
                            </a>
                          ) : (
                            <Link
                              key={child.label}
                              href={child.href}
                              onClick={() => setMobileOpen(false)}
                              className="py-1 text-[0.9375rem] text-[var(--text-secondary)]"
                            >
                              {child.label}
                            </Link>
                          ),
                        )}
                      </div>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href, pathname) ? "page" : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={`block text-[1.375rem] font-medium ${
                        isActive(item.href, pathname) ? "text-primary" : "text-foreground"
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            <div className="flex flex-col gap-3">
              <Link
                href="/demo"
                onClick={() => setMobileOpen(false)}
                className={buttonClasses("secondary", "lg")}
              >
                {ctaLabels.exploreDemo}
              </Link>
              <a
                href={contactConfig.mailto}
                onClick={() => setMobileOpen(false)}
                className={buttonClasses("primary", "lg")}
              >
                {ctaLabels.contactTeam}
              </a>
            </div>
            {isDemoRoute && (
              <p className="technical-label text-[var(--text-secondary)]">
                DEMO WORKSPACE — SAMPLE PROJECT
              </p>
            )}
          </Container>
        </div>
      )}
    </header>
  );
}
