import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { Stamp } from "./Stamp";

type CtaBandProps = {
  id: string;
  eyebrow?: string;
  heading: ReactNode;
  description: ReactNode;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
};

/**
 * Closing call-to-action band used at the bottom of every content page.
 * The right-hand arcs echo a suspension bridge seen from the side.
 */
export function CtaBand({
  id,
  eyebrow = "Next step",
  heading,
  description,
  primary,
  secondary,
}: CtaBandProps) {
  return (
    <section className="relative pb-20 sm:pb-28" aria-labelledby={`${id}-title`}>
      <div className="container-x">
        <Reveal variant="scale">
          <div className="cta-panel relative px-6 py-14 sm:px-12 sm:py-20 lg:px-16">
            <div className="blueprint-grid" aria-hidden="true" />

            {/* Bridge arcs */}
            <svg
              aria-hidden="true"
              viewBox="0 0 620 420"
              className="pointer-events-none absolute -right-24 bottom-0 hidden h-[105%] w-auto text-paper/15 md:block lg:-right-10"
              fill="none"
            >
              {[0, 1, 2, 3].map((i) => (
                <path
                  key={i}
                  d={`M20 ${380 - i * 16} C 180 ${60 + i * 26}, 440 ${60 + i * 26}, 600 ${380 - i * 16}`}
                  stroke="currentColor"
                  strokeWidth="1.2"
                  opacity={1 - i * 0.2}
                />
              ))}
              <path
                d="M20 382h580"
                stroke="var(--ember-2)"
                strokeWidth="1.6"
                opacity="0.8"
              />
              <path
                d="M118 380V170M502 380V170"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              {[176, 236, 300, 360, 420].map((x) => (
                <path
                  key={x}
                  d={`M${x} 382V${300 - Math.abs(310 - x) * 0.42}`}
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.55"
                />
              ))}
              <circle
                cx="118"
                cy="170"
                r="5"
                fill="var(--ember-2)"
                opacity="0.9"
              />
              <circle cx="502" cy="170" r="5" fill="var(--ember-2)" opacity="0.9" />
            </svg>

            <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p className="eyebrow text-ember-2">{eyebrow}</p>
                <h2
                  id={`${id}-title`}
                  className="display-h2 mt-6 max-w-3xl text-paper"
                >
                  {heading}
                </h2>
                <p className="dark-lede lede mt-6 max-w-xl">{description}</p>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <Link href={primary.href} className="btn btn-primary">
                    {primary.label}
                    <ArrowUpRight
                      className="btn-arrow h-4 w-4"
                      strokeWidth={2.2}
                    />
                  </Link>
                  {secondary ? (
                    <Link
                      href={secondary.href}
                      className="btn btn-outline-dark"
                    >
                      {secondary.label}
                      <ArrowRight className="btn-arrow h-4 w-4" strokeWidth={2} />
                    </Link>
                  ) : null}
                </div>
              </div>

              <div className="hidden justify-end lg:col-span-4 lg:flex">
                <Stamp
                  id={`${id}-stamp`}
                  text="TWIN BRIDGE TECHNOLOGIES"
                  className="h-40 w-40 text-paper/80 xl:h-44 xl:w-44"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
