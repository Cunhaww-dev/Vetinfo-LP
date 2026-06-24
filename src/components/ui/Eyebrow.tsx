import type { ReactNode } from 'react';

interface EyebrowProps {
  children: ReactNode;
  centered?: boolean;
}

export const Eyebrow = ({ children, centered = false }: EyebrowProps) => (
  <p
    className={`flex items-center gap-2.5 text-sm font-bold uppercase tracking-wider text-accent-600 ${
      centered ? 'justify-center' : ''
    }`}
  >
    <span
      aria-hidden="true"
      className="h-2 w-2 rounded-full bg-accent-500 ring-4 ring-accent-100"
    />
    {children}
  </p>
);
