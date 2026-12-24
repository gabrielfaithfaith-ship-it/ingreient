import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

type FieldRenderProps = {
  id: string;
  "aria-describedby"?: string;
  "aria-required"?: boolean;
};

type FieldProps = {
  id: string;
  label: ReactNode;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode | ((props: FieldRenderProps) => ReactNode);
  className?: string;
};

export function Field({ id, label, hint, error, required, children, className = "" }: FieldProps) {
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null]
    .filter(Boolean)
    .join(" ");

  const controlProps: FieldRenderProps = {
    id,
    ...(describedBy ? { "aria-describedby": describedBy } : {}),
    ...(required ? { "aria-required": true } : {}),
  };

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="text-[0.875rem] font-medium text-foreground">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-[var(--warning-text)]">
            *
          </span>
        )}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-[0.8125rem] text-[var(--text-secondary)]">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-[0.8125rem] font-medium text-[#9A442C]">
          {error}
        </p>
      )}
      {typeof children === "function" ? children(controlProps) : children}
    </div>
  );
}

const inputBase =
  "w-full rounded-[var(--radius-sm)] border border-hairline bg-surface px-3.5 py-2.5 text-base sm:text-[0.9375rem] leading-6 text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--focus-ring)] disabled:cursor-not-allowed disabled:bg-surface-secondary disabled:opacity-60";

type TextInputProps = InputHTMLAttributes<HTMLInputElement> & {
  hasError?: boolean;
};

export function TextInput({ className = "", hasError, ...props }: TextInputProps) {
  return (
    <input
      className={`${inputBase} ${hasError ? "border-[#9A442C]" : ""} ${className}`}
      aria-invalid={hasError || undefined}
      {...props}
    />
  );
}

type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  hasError?: boolean;
};

export function TextArea({ className = "", hasError, ...props }: TextAreaProps) {
  return (
    <textarea
      className={`${inputBase} min-h-32 resize-y ${hasError ? "border-[#9A442C]" : ""} ${className}`}
      aria-invalid={hasError || undefined}
      {...props}
    />
  );
}

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  hasError?: boolean;
};

export function Select({ className = "", hasError, ...props }: SelectProps) {
  return (
    <select
      className={`${inputBase} appearance-none bg-no-repeat pr-10 ${hasError ? "border-[#9A442C]" : ""} ${className}`}
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23565E57' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
        backgroundPosition: "right 0.875rem center",
        backgroundSize: "16px",
      }}
      aria-invalid={hasError || undefined}
      {...props}
    />
  );
}
