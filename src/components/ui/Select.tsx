import type { ComponentPropsWithoutRef } from "react";

interface SelectProps extends ComponentPropsWithoutRef<"select"> {
  invalid?: boolean;
}

const base =
  "h-11 w-full cursor-pointer appearance-none rounded-md border bg-surface bg-[length:12px] bg-[right_0.875rem_center] bg-no-repeat px-3.5 pr-9 text-sm text-text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500/15";

// Chevron embutido (token grey-500), evita ícone extra e CSS custom.
const chevron =
  "bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23919EAB%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22><polyline points=%226 9 12 15 18 9%22/></svg>')]";

export const Select = ({
  invalid = false,
  className = "",
  children,
  ...props
}: SelectProps) => (
  <select
    aria-invalid={invalid}
    className={`${base} ${chevron} ${
      invalid
        ? "border-error focus:border-error"
        : "border-border-medium focus:border-primary-500"
    } ${className}`}
    {...props}
  >
    {children}
  </select>
);
