import Link from "next/link";

type LogoProps = {
  /** `dark` = for dark backgrounds (light text), `light` = for paper backgrounds */
  tone?: "dark" | "light";
  className?: string;
  withLink?: boolean;
};

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 44"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <rect width="44" height="44" rx="13" fill="var(--ember)" />
      {/* Two towers and a suspension cable — the twin bridge */}
      <path
        d="M9 30c5.6-13 20.4-13 26 0"
        stroke="var(--ink)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M7 31.5h30"
        stroke="var(--ink)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M15 31V15M29 31V15"
        stroke="var(--ink)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M15 18.5h14"
        stroke="var(--ink)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.55"
      />
      <circle cx="22" cy="8.6" r="2.2" fill="var(--ink)" />
    </svg>
  );
}

export function Logo({ tone = "dark", className = "", withLink = true }: LogoProps) {
  const content = (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark className="h-10 w-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span
          className={`font-sans text-[0.82rem] font-extrabold uppercase tracking-[0.17em] ${
            tone === "dark" ? "text-paper" : "text-ink"
          }`}
        >
          Twin Bridge
        </span>
        <span
          className={`mt-1.5 font-mono text-[0.55rem] font-medium uppercase tracking-[0.42em] ${
            tone === "dark" ? "text-paper/55" : "text-muted"
          }`}
        >
          Technologies
        </span>
      </span>
    </span>
  );

  if (!withLink) return content;

  return (
    <Link
      href="/"
      aria-label="Twin Bridge Technologies — Home"
      className="shrink-0 rounded-full"
    >
      {content}
    </Link>
  );
}
