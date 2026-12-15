interface PawPatternProps {
  className?: string
  id: string
}

// Textura de patinhas. A cor vem de `currentColor` (text-*). O `id` precisa
// ser único na página, porque o padrão é referenciado por ele.
export const PawPattern = ({ className = '', id }: PawPatternProps) => (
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
)
