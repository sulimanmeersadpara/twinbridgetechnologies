import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  Handshake,
  Layers,
  Megaphone,
  MessageSquare,
  ShieldCheck,
  SlidersHorizontal,
  Target,
} from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Stamp } from "@/components/Stamp";
import { detailedProcess, differentiators } from "@/data/content";
import { breadcrumbLd, jsonLd, ogImages, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Why Choose Us",
  description:
    "Why choose Twin Bridge Technologies: customized approach, focused lead generation, marketing and advertising support, quality-conscious operations, flexible engagement, transparent communication, and long-term partnership.",
  path: "/why-us",
  image: ogImages.whyUs,
  keywords: [
    "Why Choose Twin Bridge Technologies",
    "Customized Lead Generation Partner",
    "Flexible Business Outsourcing",
    "Transparent Marketing Partner",
  ],
});

const icons = [
  SlidersHorizontal,
  Target,
  Megaphone,
  ShieldCheck,
  Layers,
  MessageSquare,
  Handshake,
];

export default function WhyUsPage() {
  return (
    <>
      <PageHero
        eyebrow="Why Choose Us?"
        title={
          <>
            A partner you can{" "}
            <span className="serif-italic text-ember-2">count on.</span>
          </>
        }
        description="Choosing the right business growth partner matters. Twin Bridge Technologies focuses on understanding client needs, developing practical solutions, and maintaining clear communication throughout each engagement."
        crumbs={[{ label: "Why Us" }]}
      >
        <div
          className="rise mt-10 flex flex-wrap gap-3"
          style={{ animationDelay: "340ms" }}
        >
          <Link href="/contact" className="btn btn-primary">
            Request a Consultation
            <ArrowUpRight className="btn-arrow h-4 w-4" strokeWidth={2.2} />
          </Link>
          <Link href="/services" className="btn btn-outline-dark">
            Explore Our Services
            <ArrowRight className="btn-arrow h-4 w-4" strokeWidth={2} />
          </Link>
        </div>
      </PageHero>

      {/* ------------------------------------------------------------------
          SEVEN REASONS
         ------------------------------------------------------------------ */}
      <section className="section-pad relative overflow-hidden" aria-labelledby="reasons-title">
        <div className="container-x">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal className="max-w-3xl">
              <p className="eyebrow text-ember-ink">The Twin Bridge difference</p>
              <h2 id="reasons-title" className="display-h2 mt-6 text-ink">
                Seven reasons to{" "}
                <span className="serif-italic text-ember-ink">work with us.</span>
              </h2>
            </Reveal>
            <Reveal delay={120} className="hidden shrink-0 lg:block">
              <Stamp
                id="why-stamp"
                text="CUSTOMIZED · TRANSPARENT · ACCOUNTABLE"
                className="h-28 w-28 text-ember-ink/80 xl:h-32 xl:w-32"
              />
            </Reveal>
          </div>

          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-5">
            {differentiators.map((item, index) => {
              const Icon = icons[index % icons.length];
              // First card spans wider; the rest settle into an even grid.
              const span =
                index === 0
                  ? "lg:col-span-7"
                  : index === 1
                    ? "lg:col-span-5"
                    : index === 6
                      ? "lg:col-span-12"
                      : "lg:col-span-4";
              return (
                <Reveal
                  key={item.title}
                  as="li"
                  delay={(index % 3) * 80}
                  className={`${span} h-full`}
                >
                  <div className="tb-card group relative flex h-full flex-col overflow-hidden p-7 sm:p-8">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-ember/[0.07] transition-transform duration-700 group-hover:scale-150"
                    />
                    <div className="relative flex items-center justify-between gap-4">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-ember-2 transition-colors duration-500 group-hover:bg-ember group-hover:text-ink">
                        <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                      </span>
                      <span className="card-index">0{index + 1}</span>
                    </div>
                    <h3 className="display-h3 relative mt-8 text-ink">
                      {item.title}
                    </h3>
                    <p className="relative mt-3 max-w-xl text-[0.98rem] leading-relaxed text-muted">
                      {item.description}
                    </p>
                    {index === 6 ? (
                      <div className="relative mt-7">
                        <Link href="/contact" className="link-arrow">
                          Start a long-term conversation
                          <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                        </Link>
                      </div>
                    ) : null}
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          HOW WE WORK (dark)
         ------------------------------------------------------------------ */}
      <section
        className="dark relative isolate overflow-hidden section-pad"
        aria-labelledby="why-process-title"
      >
        <div className="blueprint-grid" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-10 h-[28rem] w-[28rem] rounded-full bg-ember/10 blur-3xl"
        />
        <div className="container-x relative">
          <SectionHeading
            tone="dark"
            id="why-process-title"
            eyebrow="How we work"
            title={
              <>
                Clear expectations. Structured{" "}
                <span className="serif-italic text-ember-2">delivery.</span>
              </>
            }
            description="From the first conversation to the final review, you always know what stage we are in, who is responsible, and what happens next."
          />

          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5">
            {detailedProcess.map((step, index) => (
              <Reveal
                key={step.title}
                as="li"
                delay={index * 100}
                className="tb-card-dark relative flex h-full flex-col overflow-hidden p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.64rem] uppercase tracking-[0.22em] text-ember-2">
                    Step 0{index + 1}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-ember" aria-hidden="true" />
                </div>
                <h3 className="display-h3 mt-7 text-paper">{step.title}</h3>
                <p className="mt-3 text-[0.94rem] leading-relaxed text-paper/60">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={120} className="mt-12 flex flex-wrap items-center gap-5">
            <Link href="/contact" className="btn btn-primary">
              Let&apos;s Work Together
              <ArrowUpRight className="btn-arrow h-4 w-4" strokeWidth={2.2} />
            </Link>
            <Link href="/about#process" className="link-arrow link-arrow-dark">
              Learn more about our process
              <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          HONEST PARTNERSHIP NOTE
         ------------------------------------------------------------------ */}
      <section className="section-pad-sm relative overflow-hidden bg-paper-2" aria-labelledby="honest-title">
        <div className="container-x">
          <Reveal className="mx-auto max-w-4xl text-center">
            <p className="eyebrow eyebrow-no-rule justify-center text-ember-ink">
              Our commitment
            </p>
            <h2 id="honest-title" className="display-quote mt-5 text-ink">
              We would rather set realistic expectations than make promises we
              cannot{" "}
              <span className="serif-italic text-ember-ink">keep.</span>
            </h2>
            <p className="lede mx-auto mt-6 max-w-2xl text-pretty">
              We do not publish unverified statistics or guaranteed outcomes.
              Scope, responsibilities, timelines, and success measures are
              agreed with you before any campaign begins — and reviewed with
              you as it runs.
            </p>
            <div className="mt-8">
              <Link href="/contact" className="btn btn-ink">
                Become a Business Partner
                <ArrowUpRight className="btn-arrow h-4 w-4" strokeWidth={2.2} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        id="why-cta"
        eyebrow="Next step"
        heading={
          <>
            Ready to talk about your{" "}
            <span className="serif-italic text-ember-2">goals?</span>
          </>
        }
        description="Share a few details about your business and what you want to achieve. Our team will review your inquiry and follow up using the contact information you provide."
        primary={{ href: "/contact", label: "Discuss Your Project" }}
        secondary={{ href: "/services", label: "Explore Our Services" }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            breadcrumbLd([
              { name: "Home", path: "/" },
              { name: "Why Us", path: "/why-us" },
            ]),
          ]),
        }}
      />
    </>
  );
}
