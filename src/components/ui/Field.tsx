import type { ReactNode } from "react";

interface FieldProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
}

export const Field = ({
  label,
  htmlFor,
  required = false,
  error,
  hint,
  children,
}: FieldProps) => (
  <div className="flex flex-col gap-1.5">
    <label htmlFor={htmlFor} className="text-sm font-semibold text-text-primary">
      {label}
      {required && (
        <span className="text-error" aria-hidden="true">
          {" "}
          *
        </span>
      )}
    </label>
    {children}
    {error ? (
      <span id={`${htmlFor}-error`} role="alert" className="text-xs text-error">
        {error}
      </span>
    ) : (
      hint && <span className="text-xs text-text-secondary">{hint}</span>
    )}
  </div>
);
