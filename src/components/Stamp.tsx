type StampProps = {
  /** Unique id for the circular text path (must be unique per page). */
  id: string;
  /** Uppercase phrase repeated around the ring. Keep it short. */
  text: string;
  className?: string;
};

/**
 * Slowly rotating circular seal, a recurring editorial device on the site.
 * Static when the visitor prefers reduced motion (see globals.css).
 */
export function Stamp({ id, text, className = "" }: StampProps) {
  const ring = `${text} • ${text} • `;

  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      className={`overflow-visible ${className}`}
      fill="none"
    >
      <defs>
        <path
          id={id}
          d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0"
        />
      </defs>
      <circle cx="100" cy="100" r="98" stroke="currentColor" strokeOpacity="0.28" />
      <circle
        cx="100"
        cy="100"
        r="62"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeDasharray="1.5 7"
        strokeLinecap="round"
      />
      <g
        className="spin-slow"
        style={{ transformOrigin: "100px 100px", transformBox: "view-box" }}
      >
        <text
          fill="currentColor"
          fontFamily="'JetBrains Mono Variable', ui-monospace, monospace"
          fontSize="10.2"
          fontWeight="500"
          letterSpacing="2.55"
        >
          <textPath href={`#${id}`}>{ring}</textPath>
        </text>
      </g>
      {/* Bridge mark in the centre */}
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M74 110c8-20 44-20 52 0" />
        <path d="M70 114h60" />
        <path d="M86 114V88M114 114V88" />
        <path d="M86 94h28" strokeOpacity="0.5" strokeWidth="1.5" />
      </g>
    </svg>
  );
}
