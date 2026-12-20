import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { primaryNav } from "@/data/company";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="dark-surface relative isolate flex min-h-[100svh] items-center overflow-hidden pb-20 pt-36">
      <div className="blueprint-grid" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-24 h-[34rem] w-[34rem] rounded-full bg-ember/10 blur-3xl"
      />

      {/* broken-span illustration */}
      <svg
        aria-hidden="true"
        viewBox="0 0 900 320"
        className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto hidden h-auto w-full max-w-6xl text-paper/20 md:block"
        fill="none"
      >
        <path d="M0 300H320M580 300H900" stroke="currentColor" strokeWidth="1.6" />
        <path d="M60 300C130 150 260 150 320 250" stroke="var(--ember-2)" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        <path d="M840 300C770 150 640 150 580 250" stroke="var(--ember-2)" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        <path d="M130 300V170M770 300V170" stroke="currentColor" strokeWidth="1.6" />
        {[80, 140, 200, 260].map((x) => (
          <path key={x} d={`M${x} 300V${268 - Math.sin((x / 320) * Math.PI) * 70}`} stroke="currentColor" strokeWidth="1" opacity="0.6" />
        ))}
        {[640, 700, 760, 820].map((x) => (
          <path key={x} d={`M${x} 300V${268 - Math.sin(((x - 580) / 260) * Math.PI) * 50}`} stroke="currentColor" strokeWidth="1" opacity="0.6" />
        ))}
        <circle cx="130" cy="170" r="4" fill="var(--ember-2)" />
        <circle cx="770" cy="170" r="4" fill="var(--ember-2)" />
      </svg>

      <div className="container-x relative">
        <p className="pill rise">
          <span className="pill-dot" aria-hidden="true" />
          Error 404 · Span not found
        </p>
        <p
          className="rise mt-8 font-serif text-[clamp(6.5rem,20vw,15rem)] leading-[0.8] tracking-[-0.04em] text-paper"
          style={{ animationDelay: "80ms" }}
        >
          4<span className="serif-italic text-ember-2">0</span>4
        </p>
        <h1
          className="display-h2 rise mt-8 max-w-2xl text-paper [font-size:clamp(2.1rem,4.4vw,3.8rem)]"
          style={{ animationDelay: "160ms" }}
        >
          This bridge doesn&apos;t lead{" "}
          <span className="serif-italic text-ember-2">anywhere yet.</span>
        </h1>
        <p
          className="lede dark-lede rise mt-5 max-w-xl text-pretty"
          style={{ animationDelay: "240ms" }}
        >
          The page you were looking for may have moved or never existed. Let&apos;s
          get you back to solid ground.
        </p>

        <div
          className="rise mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
          style={{ animationDelay: "320ms" }}
        >
          <Link href="/" className="btn btn-primary">
            Back to Home
            <ArrowUpRight className="btn-arrow h-4 w-4" strokeWidth={2.2} />
          </Link>
          <Link href="/services" className="btn btn-outline-dark">
            Explore Our Services
            <ArrowRight className="btn-arrow h-4 w-4" strokeWidth={2} />
          </Link>
        </div>

        <nav aria-label="Helpful links" className="relative mt-12">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-paper/40">
            Or jump to
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {primaryNav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[0.9rem] text-paper/70 underline decoration-white/20 underline-offset-4 transition-colors hover:text-ember-2"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
