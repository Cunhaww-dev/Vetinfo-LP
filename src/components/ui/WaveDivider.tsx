interface WaveDividerProps {
  className?: string;
  flip?: boolean;
}

// Onda decorativa para transição suave entre seções. A cor vem de `currentColor`
// (defina via text-*); normalmente igual ao fundo da seção seguinte.
export const WaveDivider = ({ className = "", flip = false }: WaveDividerProps) => (
  <svg
    viewBox="0 0 1440 120"
    preserveAspectRatio="none"
    aria-hidden="true"
    className={`block h-[56px] w-full sm:h-[90px] ${flip ? "rotate-180" : ""} ${className}`}
  >
    <path
      fill="currentColor"
      d="M0,64 C240,120 480,16 720,44 C960,72 1200,120 1440,68 L1440,120 L0,120 Z"
    />
  </svg>
);
