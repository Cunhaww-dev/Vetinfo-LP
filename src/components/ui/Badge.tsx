import type { ReactNode } from "react";

type BadgeTone = "primary" | "info" | "warning" | "purple" | "neutral";

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const tones: Record<BadgeTone, string> = {
  primary: "bg-primary-100 text-primary-600",
  info: "bg-info-light text-info",
  warning: "bg-warning-light text-warning",
  purple: "bg-purple-light text-purple",
  neutral: "bg-grey-200 text-text-secondary",
};

export const Badge = ({
  children,
  tone = "primary",
  className = "",
}: BadgeProps) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tracking-wide ${tones[tone]} ${className}`}
  >
    {children}
  </span>
);
