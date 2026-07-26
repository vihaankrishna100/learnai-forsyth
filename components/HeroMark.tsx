/**
 * Oversized hero artwork derived from the LearnAI mark: a rounded triangle,
 * an orbiting dot on an arc, and the sparkle. Structural, not a pasted logo —
 * it bleeds off the viewport edge and sits behind the headline.
 *
 * Geometry is a true equilateral triangle (circumradius 70, corner radius 24)
 * so the corners stay optically even at large sizes.
 */
export function HeroMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="heroMarkStroke" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#3B9EFF" />
          <stop offset="50%" stopColor="#7C5CFF" />
          <stop offset="100%" stopColor="#C24DFF" />
        </linearGradient>
        <linearGradient id="heroMarkArc" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#3B9EFF" stopOpacity="0" />
          <stop offset="60%" stopColor="#7C5CFF" />
          <stop offset="100%" stopColor="#C24DFF" />
        </linearGradient>
      </defs>

      {/* Rounded triangle */}
      <path
        d="M 79.2 66.0 Q 100.0 30.0 120.8 66.0 L 139.8 99.0 Q 160.6 135.0 119.1 135.0 L 80.9 135.0 Q 39.4 135.0 60.2 99.0 Z"
        stroke="url(#heroMarkStroke)"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Orbit: arc + dot, rotating together about the mark's centre */}
      <g className="hero-mark-orbit" style={{ transformOrigin: "100px 100px" }}>
        <path
          d="M 44 74 A 64 64 0 0 1 156 74"
          stroke="url(#heroMarkArc)"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.85"
        />
        <circle cx="44" cy="74" r="7" fill="#A855F7" />
      </g>

      {/* Sparkle */}
      <path
        className="hero-mark-sparkle"
        d="M 100 88 C 101.6 97.2 104.8 100.4 114 102 C 104.8 103.6 101.6 106.8 100 116 C 98.4 106.8 95.2 103.6 86 102 C 95.2 100.4 98.4 97.2 100 88 Z"
        fill="#7DB8FF"
        style={{ transformOrigin: "100px 102px" }}
      />
    </svg>
  );
}
