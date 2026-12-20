import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Compass,
  Eye,
  Gem,
  Handshake,
  HeartHandshake,
  Layers,
  Lightbulb,
  Megaphone,
  MessageSquare,
  ShieldCheck,
  SlidersHorizontal,
  Target,
  Users,
} from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Stamp } from "@/components/Stamp";
import { company } from "@/data/company";
import { coreValues, detailedProcess, differentiators } from "@/data/content";
import { breadcrumbLd, jsonLd, ogImages, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Twin Bridge Technologies | Business Growth Partner",
  description:
    "Learn about Twin Bridge Technologies — an international business solutions company focused on lead generation, marketing, advertising, customer acquisition, and outsourced business support.",
  path: "/about",
  image: ogImages.about,
  keywords: [
    "About Twin Bridge Technologies",
    "Business Growth Partner",
    "International Business Solutions Company",
    "US Business Outsourcing",
  ],
});

const valueIcons = [ShieldCheck, HeartHandshake, Gem, Lightbulb, BadgeCheck, Users];

const differentiatorIcons = [
  SlidersHorizontal,
  Target,
  Megaphone,
  ShieldCheck,
  Layers,
  MessageSquare,
  Handshake,
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={
          <>
            Your business growth{" "}
            <span className="serif-italic text-ember-2">partner.</span>
          </>
        }
        description="Twin Bridge Technologies is an international business solutions company focused on lead generation, marketing, advertising, customer acquisition, and outsourced business support."
        crumbs={[{ label: "About Us" }]}
      />

      {/* ------------------------------------------------------------------
          WHO WE ARE
         ------------------------------------------------------------------ */}
      <section className="section-pad relative overflow-hidden" aria-labelledby="who-title">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="eyebrow text-ember-ink">Who We Are</p>
                <h2 id="who-title" className="display-h2 mt-6 text-ink">
                  Bridges between your business and the customers who{" "}
                  <span className="serif-italic text-ember-ink">need it.</span>
                </h2>
                <p className="lede mt-7 text-pretty">
                  Twin Bridge Technologies is an international business
                  solutions company focused on lead generation, marketing,
                  advertising, customer acquisition, and outsourced business
                  support. We work with businesses, agencies, and organizations
                  seeking practical ways to reach potential customers, improve
                  their market presence, and support growth.
                </p>
                <p className="mt-5 max-w-2xl text-[0.97rem] leading-relaxed text-muted text-pretty">
                  With a primary focus on the United States market, we aim to
                  build strong business relationships through professionalism,
                  clear communication, and solutions shaped around each
                  client&apos;s requirements. We believe every business has
                  different goals, audiences, and challenges. Our approach is to
                  understand those needs and develop services that align with
                  measurable business objectives.
                </p>
              </Reveal>

              <Reveal delay={140} className="mt-10 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "Who we work with",
                    value: "Businesses, agencies & organizations",
                  },
                  {
                    label: "Primary market",
                    value: company.primaryMarket,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[1.3rem] border border-line bg-paper-2 p-5"
                  >
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted">
                      {item.label}
                    </p>
                    <p className="mt-2 font-serif text-[1.4rem] leading-tight text-ink">
                      {item.value}
                    </p>
                  </div>
                ))}
              </Reveal>
            </div>

            {/* At-a-glance plate */}
            <Reveal variant="right" delay={120} className="lg:col-span-5">
              <div className="dark-surface noise-soft relative overflow-hidden rounded-[2rem] p-7 sm:p-9">
                <div className="blueprint-grid" aria-hidden="true" />
                <div className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <p className="eyebrow eyebrow-no-rule text-ember-2">
                      At a glance
                    </p>
                    <Stamp
                      id="about-glance-stamp"
                      text="TWIN BRIDGE TECHNOLOGIES"
                      className="h-20 w-20 text-paper/70"
                    />
                  </div>

                  <dl className="mt-6 divide-y divide-white/10">
                    {company.quickFacts.map((fact) => (
                      <div
                        key={fact.label}
                        className="flex items-baseline justify-between gap-6 py-4"
                      >
                        <dt className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-paper/45">
                          {fact.label}
                        </dt>
                        <dd className="text-right font-serif text-[1.35rem] leading-tight text-paper">
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-ember-2">
                      Our promise
                    </p>
                    <p className="mt-2.5 font-serif text-[1.45rem] leading-[1.15] text-paper">
                      {company.tagline}
                    </p>
                  </div>

                  <Link
                    href="/contact"
                    className="btn btn-primary mt-7 w-full sm:w-auto"
                  >
                    Let&apos;s Work Together
                    <ArrowUpRight className="btn-arrow h-4 w-4" strokeWidth={2.2} />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          MISSION & VISION (dark)
         ------------------------------------------------------------------ */}
      <section
        className="dark relative isolate overflow-hidden section-pad"
        aria-labelledby="mission-title"
      >
        <div className="blueprint-grid" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-10 h-[30rem] w-[30rem] rounded-full bg-ember/10 blur-3xl"
        />
        <div className="container-x relative">
          <Reveal className="max-w-3xl">
            <p className="eyebrow text-ember-2">Mission &amp; Vision</p>
            <h2 id="mission-title" className="display-h2 mt-6 text-paper">
              Why we exist, and where we are{" "}
              <span className="serif-italic text-ember-2">headed.</span>
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-2 lg:gap-5">
            <Reveal className="tb-card-dark relative overflow-hidden p-7 sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-ember/15 blur-2xl"
              />
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ember text-ink">
                  <Compass className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </span>
                <span className="card-index">01 / Mission</span>
              </div>
              <h3 className="sr-only">Our Mission</h3>
              <p className="display-quote mt-9 text-paper">
                To help businesses grow through reliable lead generation,
                effective marketing and advertising support, and professional
                business solutions.
              </p>
              <p className="mt-7 font-mono text-[0.64rem] uppercase tracking-[0.22em] text-paper/45">
                Our Mission
              </p>
            </Reveal>

            <Reveal delay={130} className="tb-card-dark relative overflow-hidden p-7 sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-sky/15 blur-2xl"
              />
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sky text-ink">
                  <Eye className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </span>
                <span className="card-index">02 / Vision</span>
              </div>
              <h3 className="sr-only">Our Vision</h3>
              <p className="display-quote mt-9 text-paper">
                To become a trusted international business growth partner
                recognized for integrity, innovation, quality, and lasting
                client relationships.
              </p>
              <p className="mt-7 font-mono text-[0.64rem] uppercase tracking-[0.22em] text-paper/45">
                Our Vision
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          CORE VALUES
         ------------------------------------------------------------------ */}
      <section
        id="values"
        className="relative overflow-hidden bg-paper-2 section-pad"
        aria-labelledby="values-title"
      >
        <div
          aria-hidden="true"
          className="paper-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_60%_at_80%_20%,#000,transparent)]"
        />
        <div className="container-x relative">
          <SectionHeading
            id="values-title"
            eyebrow="Our Core Values"
            title={
              <>
                The principles behind every{" "}
                <span className="serif-italic text-ember-ink">engagement.</span>
              </>
            }
            description="Six values shape how we think, communicate, and deliver work for every client."
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-5">
            {coreValues.map((value, index) => {
              const Icon = valueIcons[index % valueIcons.length];
              return (
                <Reveal
                  key={value.title}
                  delay={(index % 3) * 90}
                  className="tb-card group relative flex h-full flex-col overflow-hidden p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-ember-2 transition-colors duration-500 group-hover:bg-ember group-hover:text-ink">
                      <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <span className="card-index">0{index + 1}</span>
                  </div>
                  <h3 className="display-h3 mt-9 text-ink">{value.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
                    {value.description}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          WHY CHOOSE US (7 differentiators)
         ------------------------------------------------------------------ */}
      <section className="section-pad relative overflow-hidden" aria-labelledby="about-why-title">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <Reveal className="lg:sticky lg:top-32">
                <p className="eyebrow text-ember-ink">Why Choose Us?</p>
                <h2 id="about-why-title" className="display-h2 mt-6 text-ink">
                  A partner you can{" "}
                  <span className="serif-italic text-ember-ink">count on.</span>
                </h2>
                <p className="lede mt-6 text-pretty">
                  Choosing the right business growth partner matters. We focus
                  on understanding client needs, developing practical solutions,
                  and maintaining clear communication throughout each
                  engagement.
                </p>
                <Link href="/why-us" className="btn btn-ink mt-8">
                  Why Choose Us
                  <ArrowUpRight className="btn-arrow h-4 w-4" strokeWidth={2.2} />
                </Link>
              </Reveal>
            </div>

            <div className="lg:col-span-8">
              <ul className="grid gap-x-8 sm:grid-cols-2">
                {differentiators.map((item, index) => {
                  const Icon = differentiatorIcons[index % differentiatorIcons.length];
                  return (
                    <Reveal
                      key={item.title}
                      as="li"
                      delay={(index % 2) * 80}
                      className={`group flex gap-5 border-b border-line py-6 ${
                        index === differentiators.length - 1
                          ? "sm:col-span-2"
                          : ""
                      }`}
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-paper-2 text-ember-ink transition-colors duration-500 group-hover:border-ember group-hover:bg-ember group-hover:text-ink">
                        <Icon className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.9} aria-hidden="true" />
                      </span>
                      <div>
                        <div className="flex items-baseline gap-3">
                          <span className="font-mono text-[0.62rem] tracking-[0.18em] text-muted">
                            0{index + 1}
                          </span>
                          <h3 className="font-serif text-[1.45rem] leading-tight text-ink">
                            {item.title}
                          </h3>
                        </div>
                        <p className="mt-1.5 text-[0.93rem] leading-relaxed text-muted">
                          {item.description}
                        </p>
                      </div>
                    </Reveal>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          DETAILED PROCESS (sand band)
         ------------------------------------------------------------------ */}
      <section
        id="process"
        className="relative overflow-hidden bg-paper-3 section-pad"
        aria-labelledby="about-process-title"
      >
        <div className="container-x relative">
          <SectionHeading
            id="about-process-title"
            eyebrow="Our Process"
            title={
              <>
                Structured from day one to{" "}
                <span className="serif-italic text-ember-ink">review.</span>
              </>
            }
            description="Four clear stages define how we prepare, launch, and improve every engagement."
          />

          <ol className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-4 lg:gap-5">
            {detailedProcess.map((step, index) => (
              <Reveal
                key={step.title}
                as="li"
                delay={index * 100}
                className="tb-card group relative flex h-full flex-col overflow-hidden p-7"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-3 -top-7 font-serif text-[7.5rem] leading-none text-ink/[0.055] transition-colors duration-500 group-hover:text-ember/15"
                >
                  0{index + 1}
                </span>
                <span className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-ember-ink">
                  Step 0{index + 1}
                </span>
                <h3 className="display-h3 relative mt-6 text-ink">{step.title}</h3>
                <p className="relative mt-3 text-[0.95rem] leading-relaxed text-muted">
                  {step.description}
                </p>
                <span
                  aria-hidden="true"
                  className="mt-auto block pt-7"
                >
                  <span className="flex items-center gap-1.5">
                    {[0, 1, 2, 3].map((dot) => (
                      <span
                        key={dot}
                        className={`h-1.5 rounded-full transition-all duration-500 ${
                          dot <= index
                            ? "w-7 bg-ember"
                            : "w-3.5 bg-ink/15"
                        }`}
                      />
                    ))}
                  </span>
                </span>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={100} className="mt-10">
            <Link href="/services" className="link-arrow">
              Explore the services this process supports
              <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand
        id="about-cta"
        eyebrow="Become a Business Partner"
        heading={
          <>
            Let&apos;s build something{" "}
            <span className="serif-italic text-ember-2">great</span> together.
          </>
        }
        description="Share your goals and current challenges. We will review them and follow up using the contact details you provide."
        primary={{ href: "/contact", label: "Request a Consultation" }}
        secondary={{ href: "/services", label: "Explore Our Services" }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            breadcrumbLd([
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about" },
            ]),
          ]),
        }}
      />
    </>
  );
}
