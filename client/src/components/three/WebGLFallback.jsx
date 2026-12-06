export function WebGLFallback() {
  return (
    <div
      className="relative flex h-full min-h-[320px] w-full items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      {/* Ambient radial glow */}
      <div className="absolute h-64 w-64 rounded-full bg-[#8B5CF6]/20 blur-3xl animate-pulse-slow" />
      <div className="absolute h-48 w-48 translate-x-10 -translate-y-8 rounded-full bg-[#38BDF8]/20 blur-3xl animate-pulse-slow" />

      {/* Geometric SVG orbital fallback */}
      <div className="relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72 animate-float">
        <svg viewBox="0 0 260 260" className="h-full w-full" fill="none">
          <defs>
            <linearGradient id="orbGrad" x1="0" y1="0" x2="260" y2="260" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <circle
            cx="130"
            cy="130"
            r="108"
            stroke="url(#orbGrad)"
            strokeOpacity="0.32"
            strokeWidth="1.2"
            strokeDasharray="6 6"
          />
          <ellipse
            cx="130"
            cy="130"
            rx="116"
            ry="48"
            transform="rotate(-24 130 130)"
            stroke="#38BDF8"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <ellipse
            cx="130"
            cy="130"
            rx="116"
            ry="48"
            transform="rotate(32 130 130)"
            stroke="#8B5CF6"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <polygon
            points="130,52 198,91 198,169 130,208 62,169 62,91"
            stroke="url(#orbGrad)"
            strokeWidth="1.6"
            fill="rgba(139, 92, 246, 0.08)"
          />
          <polygon
            points="130,78 175,104 175,156 130,182 85,156 85,104"
            stroke="#38BDF8"
            strokeOpacity="0.6"
            strokeWidth="1.2"
            fill="rgba(56, 189, 248, 0.08)"
          />
          <circle cx="130" cy="130" r="18" fill="url(#orbGrad)" fillOpacity="0.85" />
          <circle cx="198" cy="91" r="4.5" fill="#38BDF8" />
          <circle cx="62" cy="169" r="4.5" fill="#8B5CF6" />
          <circle cx="130" cy="22" r="4" fill="#A78BFA" />
        </svg>
      </div>
    </div>
  );
}
