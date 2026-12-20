import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

type Crumb = { label: string };

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  /** Trail after "Home" in the breadcrumb. The last item is the current page. */
  crumbs?: Crumb[];
  children?: ReactNode;
};

/** Shared dark opener for every inner page. */
export function PageHero({
  eyebrow,
  title,
  description,
  crumbs = [],
  children,
}: PageHeroProps) {
  return (
    <section className="dark-surface relative isolate overflow-hidden pb-16 pt-32 sm:pb-20 sm:pt-40 lg:pb-24 lg:pt-44">
      <div className="blueprint-grid" aria-hidden="true" />

      {/* warm glow + watermark arcs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 -top-20 h-[36rem] w-[36rem] rounded-full bg-ember/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-[-14rem] h-[30rem] w-[30rem] rounded-full bg-sky/10 blur-3xl"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 620 420"
        className="pointer-events-none absolute -right-16 bottom-0 hidden h-[92%] w-auto text-paper/[0.09] lg:block"
        fill="none"
      >
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d={`M20 ${380 - i * 16} C 180 ${60 + i * 26}, 440 ${60 + i * 26}, 600 ${380 - i * 16}`}
            stroke="currentColor"
            strokeWidth="1.2"
          />
        ))}
        <path d="M20 382h580" stroke="currentColor" strokeWidth="1.4" />
        <path d="M118 380V170M502 380V170" stroke="currentColor" strokeWidth="1.2" />
      </svg>

      <div className="container-x relative">
        <nav
          aria-label="Breadcrumb"
          className="rise font-mono text-[0.66rem] uppercase tracking-[0.2em] text-paper/50"
        >
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="transition-colors hover:text-ember-2">
                Home
              </Link>
            </li>
            {crumbs.map((crumb, index) => (
              <li key={crumb.label} className="flex items-center gap-2">
                <ChevronRight className="h-3 w-3 text-paper/30" aria-hidden="true" />
                <span
                  aria-current={index === crumbs.length - 1 ? "page" : undefined}
                  className={
                    index === crumbs.length - 1 ? "text-paper/85" : undefined
                  }
                >
                  {crumb.label}
                </span>
              </li>
            ))}
          </ol>
        </nav>

        <p
          className="eyebrow rise mt-9 text-ember-2"
          style={{ animationDelay: "80ms" }}
        >
          {eyebrow}
        </p>
        <h1
          className="display-hero rise mt-6 max-w-5xl text-paper [font-size:clamp(2.7rem,6.2vw,5.5rem)] [line-height:0.96]"
          style={{ animationDelay: "160ms" }}
        >
          {title}
        </h1>
        <div
          className="lede dark-lede rise mt-7 max-w-2xl text-pretty"
          style={{ animationDelay: "260ms" }}
        >
          {description}
        </div>

        {children}
      </div>
    </section>
  );
}
