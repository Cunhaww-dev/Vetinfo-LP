interface PawPatternProps {
  className?: string;
  id?: string;
}

// Textura decorativa de patinhas. Cor via `currentColor` (text-*), opacidade
// e tamanho via className. `id` único evita colisão quando usada mais de uma vez.
export const PawPattern = ({ className = "", id = "paw-pattern" }: PawPatternProps) => (
  <svg aria-hidden="true" className={className}>
    <defs>
      <pattern
        id={id}
        width="86"
        height="86"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(16)"
      >
        <g fill="currentColor">
          <ellipse cx="43" cy="54" rx="12" ry="9.5" />
          <ellipse cx="23" cy="36" rx="4.8" ry="6.4" />
          <ellipse cx="35" cy="27" rx="4.8" ry="6.4" />
          <ellipse cx="51" cy="27" rx="4.8" ry="6.4" />
          <ellipse cx="63" cy="36" rx="4.8" ry="6.4" />
        </g>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill={`url(#${id})`} />
  </svg>
);
