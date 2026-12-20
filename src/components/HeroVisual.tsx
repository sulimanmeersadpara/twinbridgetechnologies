import { CalendarCheck, Check, Headphones } from "lucide-react";

/**
 * Hero artwork: a self-rendered glass "pipeline" illustration
 * (art-src/hero.mjs → public/images/hero-pipeline.webp) with three live
 * glass chips floating over it.
 */
export function HeroVisual() {
  return (
    <div className="hv-stage">
      <span className="hv-orbit" aria-hidden="true" />

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/hero-pipeline.webp"
        alt="Illustration of a Twin Bridge lead pipeline dashboard with qualified leads, appointments set and follow-ups queued"
        width={1120}
        height={1040}
        fetchPriority="high"
        decoding="async"
        className="hv-img"
      />

      <span className="hv-chip hv-chip-1 hv-chip-float">
        <i aria-hidden="true">
          <Check className="h-3 w-3" strokeWidth={3} />
        </i>
        Lead generation <em>· active</em>
      </span>

      <span className="hv-chip hv-chip-2 hv-chip-float">
        <i aria-hidden="true">
          <CalendarCheck className="h-3 w-3" strokeWidth={2.6} />
        </i>
        Appointment setting
      </span>

      <span className="hv-chip hv-chip-3 hv-chip-float">
        <i aria-hidden="true">
          <Headphones className="h-3 w-3" strokeWidth={2.6} />
        </i>
        Customer support &amp; BPO
      </span>
    </div>
  );
}
