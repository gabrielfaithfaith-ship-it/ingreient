import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "on-dark";
export type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-primary-foreground border border-primary hover:bg-primary-hover hover:border-primary-hover",
  secondary:
    "bg-secondary text-foreground border border-secondary hover:bg-accent hover:border-accent",
  outline:
    "bg-transparent text-foreground border border-hairline hover:border-primary hover:bg-surface",
  ghost: "bg-transparent text-foreground border border-transparent hover:bg-surface-secondary",
  "on-dark":
    "bg-primary-foreground text-primary border border-primary-foreground hover:bg-secondary hover:border-secondary",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-9 px-3.5 py-2 text-[0.875rem] gap-1.5",
  md: "min-h-11 px-5 py-2.5 text-[0.9375rem] gap-2",
  lg: "min-h-12 px-6 py-3 text-[1rem] gap-2.5",
};

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md") {
  return `button-press inline-flex items-center justify-center rounded-[var(--radius-sm)] font-medium whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:transform-none ${variantClasses[variant]} ${sizeClasses[size]}`;
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={`${buttonClasses(variant, size)} ${className}`} {...props}>
      {children}
    </button>
  );
}

type ButtonLinkProps = {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  "aria-label"?: string;
  "aria-controls"?: string;
  "aria-expanded"?: boolean;
  prefetch?: boolean;
};

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonLinkProps) {
  if (href.startsWith("mailto:")) {
    const { prefetch: _prefetch, ...anchorProps } = props;
    void _prefetch;
    return (
      <a href={href} className={`${buttonClasses(variant, size)} ${className}`} {...anchorProps}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={`${buttonClasses(variant, size)} ${className}`} {...props}>
      {children}
    </Link>
  );
}
