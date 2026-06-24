import type { ComponentPropsWithoutRef } from "react";

interface TextareaProps extends ComponentPropsWithoutRef<"textarea"> {
  invalid?: boolean;
}

const base =
  "min-h-24 w-full resize-y rounded-md border bg-surface px-3.5 py-3 text-sm text-text-primary placeholder:text-text-disabled transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500/15";

export const Textarea = ({
  invalid = false,
  className = "",
  ...props
}: TextareaProps) => (
  <textarea
    aria-invalid={invalid}
    className={`${base} ${
      invalid
        ? "border-error focus:border-error"
        : "border-border-medium focus:border-primary-500"
    } ${className}`}
    {...props}
  />
);
