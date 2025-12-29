export function IslamicPattern() {
  return (
    <svg
      className="fixed inset-0 w-full h-full opacity-5 pointer-events-none"
      style={{ zIndex: 1 }}
    >
      <defs>
        <pattern
          id="islamic-pattern"
          x="0"
          y="0"
          width="100"
          height="100"
          patternUnits="userSpaceOnUse"
        >
          {/* 8-pointed Islamic star */}
          <g transform="translate(50, 50)">
            <path
              d="M 0,-25 L -7,-7 L -25,0 L -7,7 L 0,25 L 7,7 L 25,0 L 7,-7 Z"
              fill="none"
              stroke="rgba(212, 175, 55, 0.4)"
              strokeWidth="1"
            />
            <circle
              cx="0"
              cy="0"
              r="15"
              fill="none"
              stroke="rgba(212, 175, 55, 0.3)"
              strokeWidth="0.5"
            />
          </g>
          
          {/* Smaller geometric elements */}
          <circle
            cx="0"
            cy="0"
            r="3"
            fill="rgba(16, 185, 129, 0.3)"
          />
          <circle
            cx="100"
            cy="0"
            r="3"
            fill="rgba(16, 185, 129, 0.3)"
          />
          <circle
            cx="0"
            cy="100"
            r="3"
            fill="rgba(16, 185, 129, 0.3)"
          />
          <circle
            cx="100"
            cy="100"
            r="3"
            fill="rgba(16, 185, 129, 0.3)"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#islamic-pattern)" />
    </svg>
  );
}
