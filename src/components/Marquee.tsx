import type { CSSProperties } from "react";

type MarqueeProps = {
  items: string[];
  durationSeconds?: number;
};

function BridgeGlyph({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 18"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    >
      <path d="M2 15h24M6 15V5M22 15V5M2 15c4.5-9 19.5-9 24 0" />
      <path d="M6 8.5h16" opacity="0.5" />
    </svg>
  );
}

/** Ember ticker strip placed between the hero and the welcome section. */
export function Marquee({ items, durationSeconds = 42 }: MarqueeProps) {
  const sequence = [...items, ...items];

  return (
    <div
      className="marquee relative overflow-hidden border-y border-ink/15 bg-ember text-ink"
      style={
        { "--marquee-duration": `${durationSeconds}s` } as CSSProperties
      }
      aria-label="Our core services"
    >
      <div className="marquee-track py-4 sm:py-[1.15rem]">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className="flex shrink-0 items-center"
            aria-hidden={copy === 1 ? "true" : undefined}
          >
            {sequence.map((item, index) => (
              <li
                key={`${copy}-${item}`}
                className="flex shrink-0 items-center gap-6 pr-6 sm:gap-9 sm:pr-9"
              >
                <span className="serif-italic whitespace-nowrap text-[1.12rem] leading-none sm:text-[1.32rem]">
                  {item}
                </span>
                <BridgeGlyph
                  className={`h-[15px] w-[24px] shrink-0 ${
                    index % 2 === 0 ? "opacity-90" : "opacity-45"
                  }`}
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
