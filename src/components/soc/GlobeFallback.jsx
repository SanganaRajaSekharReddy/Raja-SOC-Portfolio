export default function GlobeFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center p-4">
      <svg
        viewBox="0 0 360 220"
        className="w-full max-w-sm"
        fill="none"
        aria-label="2D Simulated Threat Map Fallback"
      >
        <circle
          cx="180"
          cy="110"
          r="88"
          stroke="#8B5CF6"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          fill="#0D0B16"
        />
        <ellipse
          cx="180"
          cy="110"
          rx="88"
          ry="34"
          stroke="#8B5CF6"
          strokeOpacity="0.25"
          strokeDasharray="4 4"
        />
        <ellipse
          cx="180"
          cy="110"
          rx="38"
          ry="88"
          stroke="#8B5CF6"
          strokeOpacity="0.25"
          strokeDasharray="4 4"
        />
        <path d="M115 95 Q180 42 238 108" stroke="#A855F7" strokeWidth="1.8" />
        <path d="M132 142 Q180 78 242 96" stroke="#22D3EE" strokeWidth="1.5" />
        <circle cx="115" cy="95" r="4" fill="#22D3EE" />
        <circle cx="238" cy="108" r="4.5" fill="#22C55E" />
        <circle cx="132" cy="142" r="4" fill="#EF4444" />
        <circle cx="242" cy="96" r="4" fill="#C4B5FD" />
      </svg>
    </div>
  );
}
