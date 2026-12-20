import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "split";
  id?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
  align = "split",
  id,
  className = "",
}: SectionHeadingProps) {
  const isDark = tone === "dark";

  return (
    <div className={className}>
      <p
        className={`eyebrow ${isDark ? "text-ember-2" : "text-ember-ink"}`}
      >
        {eyebrow}
      </p>

      <div
        className={
          align === "split"
            ? "mt-6 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10"
            : "mt-6"
        }
      >
        <h2
          id={id}
          className={`display-h2 ${isDark ? "text-paper" : "text-ink"} ${
            align === "split" ? "lg:col-span-7" : ""
          }`}
        >
          {title}
        </h2>
        {description ? (
          <div
            className={`lede text-pretty ${isDark ? "dark-lede" : ""} ${
              align === "split" ? "lg:col-span-5 lg:pb-1.5" : "mt-5 max-w-2xl"
            }`}
          >
            {description}
          </div>
        ) : null}
      </div>
    </div>
  );
}
