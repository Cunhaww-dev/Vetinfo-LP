import type { ComponentPropsWithoutRef } from "react";

interface InputProps extends ComponentPropsWithoutRef<"input"> {
  invalid?: boolean;
}

const base =
  "h-11 w-full rounded-md border bg-surface px-3.5 text-sm text-text-primary placeholder:text-text-disabled transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500/15";

export const Input = ({ invalid = false, className = "", ...props }: InputProps) => (
  <input
    aria-invalid={invalid}
    className={`${base} ${
      invalid
        ? "border-error focus:border-error"
        : "border-border-medium focus:border-primary-500"
    } ${className}`}
    {...props}
  />
);
