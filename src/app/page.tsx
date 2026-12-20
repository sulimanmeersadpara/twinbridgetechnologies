import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import { HeroVisual } from "@/components/HeroVisual";
import { CtaBand } from "@/components/CtaBand";
import { Marquee } from "@/components/Marquee";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { Stamp } from "@/components/Stamp";
import { company } from "@/data/company";
import { faqs, homeReasons, industries, workingProcess } from "@/data/content";
import { services } from "@/data/services";
import { coreKeywords, faqLd, homeOg, jsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title:
    "Twin Bridge Technologies | Lead Generation, Marketing & Advertising Solutions",
  description:
    "Twin Bridge Technologies provides lead generation, marketing, advertising, customer acquisition, insurance campaign support, and business outsourcing solutions.",
  path: "/",
  absoluteTitle: true,
  image: homeOg,
  keywords: coreKeywords,
});

const marqueeItems = [
  "Lead Generation",
  "Marketing Solutions",
  "Advertising Solutions",
  "Sales & Customer Acquisition",
  "Insurance Campaign Support",
  "Business Process Outsourcing",
  "Customer Engagement & Support",
];

const welcomePillars = [
  {
    title: "Reach",
    text: "Reach the right audience with research-led outreach.",
  },
  {
    title: "Generate",
    text: "Generate quality leads aligned with your sales process.",
  },
  {
    title: "Strengthen",
    text: "Strengthen your market presence across relevant channels.",
  },
  {
    title: "Connect",
    text: "Create meaningful customer connections that last.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ------------------------------------------------------------------
          HERO
         ------------------------------------------------------------------ */}
      <section
        className="dark-surface relative isolate overflow-hidden pb-14 pt-32 sm:pt-36 lg:pb-16 lg:pt-40"
        aria-labelledby="hero-title"
      >
        <div className="blueprint-grid" aria-hidden="true" />
        <div className="hero-aurora" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <div className="container-x relative">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-4">
            <div className="relative z-10 lg:col-span-6">
              <p className="pill rise">
                <span className="pill-dot" aria-hidden="true" />
                Business Growth Partner · Primary Market: United States
              </p>

              <h1
                id="hero-title"
                className="display-hero rise mt-7 text-white"
                style={{ animationDelay: "90ms" }}
              >
                Connecting Businesses.{" "}
                <span className="serif-italic text-gradient block">
                  Delivering Results.
                </span>
              </h1>

              <p
                className="lede dark-lede rise mt-7 max-w-xl text-pretty"
                style={{ animationDelay: "180ms" }}
              >
                Twin Bridge Technologies empowers businesses with reliable lead
                generation, strategic marketing, advertising, and business
                support solutions designed to strengthen customer acquisition
                and support sustainable growth.
              </p>

              <div
                className="rise mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
                style={{ animationDelay: "270ms" }}
              >
                <Link href="/contact" className="btn btn-primary">
                  Get Started
                  <ArrowUpRight className="btn-arrow h-4 w-4" strokeWidth={2.2} />
                </Link>
                <Link href="/services" className="btn btn-outline-dark">
                  Explore Our Services
                  <ArrowRight className="btn-arrow h-4 w-4" strokeWidth={2} />
                </Link>
              </div>

              <ul
                className="rise mt-9 flex flex-wrap gap-2.5 text-[0.82rem] font-semibold text-paper/85"
                style={{ animationDelay: "360ms" }}
              >
                {[
                  "Tailored strategies",
                  "Structured workflows",
                  "Clear communication",
                ].map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] py-2 pl-2 pr-4 backdrop-blur-sm"
                  >
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-sky/20 text-sky">
                      <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Self-rendered glass pipeline illustration */}
            <div
              className="relative lg:col-span-6"
              style={{ animationDelay: "220ms" }}
            >
              <HeroVisual />
            </div>
          </div>

          {/* Quick facts rail */}
          <dl className="hero-rail rise mt-14 lg:mt-16" style={{ animationDelay: "460ms" }}>
            {company.quickFacts.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse gap-1">
                <dt className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-paper/55">
                  {fact.label}
                </dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          MARQUEE
         ------------------------------------------------------------------ */}
      <Marquee items={marqueeItems} />

      {/* ------------------------------------------------------------------
          WELCOME
         ------------------------------------------------------------------ */}
      <section className="section-pad relative overflow-hidden" aria-labelledby="welcome-title">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow eyebrow-no-rule text-ember-ink">
                Welcome to Twin Bridge Technologies
              </p>
              <h2 id="welcome-title" className="display-h2 mt-6 text-ink">
                Your trusted partner in{" "}
                <span className="serif-italic text-ember-ink">
                  business growth.
                </span>
              </h2>
            </Reveal>

            <Reveal className="flex flex-col justify-end lg:col-span-5" delay={120}>
              <p className="lede text-pretty">
                At Twin Bridge Technologies, we help businesses reach the right
                audience, generate quality leads, strengthen their market
                presence, and create meaningful customer connections.
              </p>
              <p className="mt-5 text-[0.97rem] leading-relaxed text-muted text-pretty">
                We combine strategic thinking, structured processes, and a
                client-focused approach to deliver solutions aligned with each
                business&apos;s goals.
              </p>
              <div className="mt-7">
                <Link href="/about" className="link-arrow">
                  More about who we are
                  <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Four pillars drawn straight from the welcome copy */}
          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-5">
            {welcomePillars.map((pillar, index) => (
              <Reveal
                key={pillar.title}
                delay={index * 90}
                className="tb-card group relative flex flex-col overflow-hidden p-6 sm:p-7"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-ember/[0.07] transition-transform duration-700 group-hover:scale-150"
                />
                <span className="card-index">0{index + 1}</span>
                <h3 className="mt-10 font-serif text-[1.85rem] leading-none text-ink">
                  {pillar.title}
                  <span className="text-ember">.</span>
                </h3>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">
                  {pillar.text}
                </p>
                <span
                  aria-hidden="true"
                  className="mt-7 h-px w-full bg-gradient-to-r from-ember/70 to-transparent"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          CORE SERVICES (dark)
         ------------------------------------------------------------------ */}
      <section
        id="services"
        className="dark relative isolate overflow-hidden section-pad"
        aria-labelledby="home-services-title"
      >
        <div className="blueprint-grid" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-10rem] top-24 h-[30rem] w-[30rem] rounded-full bg-ember/10 blur-3xl"
        />

        <div className="container-x relative">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal className="max-w-3xl">
              <p className="eyebrow text-ember-2">Our Core Services</p>
              <h2 id="home-services-title" className="display-h2 mt-6 text-paper">
                Seven services. One{" "}
                <span className="serif-italic text-ember-2">connected</span>{" "}
                growth partner.
              </h2>
            </Reveal>
            <Reveal delay={140} className="flex shrink-0 items-center gap-6">
              <Link href="/services" className="btn btn-outline-dark">
                View All Services
                <ArrowRight className="btn-arrow h-4 w-4" strokeWidth={2} />
              </Link>
              <Stamp
                id="home-services-stamp"
                text="LEAD GENERATION · MARKETING · ADVERTISING"
                className="hidden h-24 w-24 shrink-0 text-paper/70 xl:block"
              />
            </Reveal>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-5">
            {services.map((service, index) => {
              // Editorial rhythm: 7 + 5, then 4 + 4 + 4, then 6 + 6 on desktop.
              const spans = [
                "lg:col-span-7",
                "lg:col-span-5",
                "lg:col-span-4",
                "lg:col-span-4",
                "lg:col-span-4",
                "lg:col-span-6",
                "lg:col-span-6",
              ];
              const featured = index < 2;
              return (
                <Reveal
                  key={service.slug}
                  delay={(index % 3) * 90}
                  className={spans[index]}
                >
                  <ServiceCard service={service} tone="dark" featured={featured} />
                </Reveal>
              );
            })}
          </div>

          <p className="mt-8 max-w-3xl text-[0.82rem] leading-relaxed text-paper/45">
            Insurance and Medicare-related campaign support is structured and
            reviewed in line with applicable federal, state, carrier, and
            industry requirements.{" "}
            <Link
              href="/services#insurance-campaign-support"
              className="text-paper/70 underline decoration-ember/60 underline-offset-4 transition-colors hover:text-ember-2"
            >
              Read the compliance note
            </Link>
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          WHY CHOOSE (paper)
         ------------------------------------------------------------------ */}
      <section
        id="why-us"
        className="relative overflow-hidden bg-paper-2 section-pad"
        aria-labelledby="home-why-title"
      >
        <div
          aria-hidden="true"
          className="paper-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_70%_60%_at_20%_30%,#000,transparent)]"
        />
        <div className="container-x relative">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="eyebrow text-ember-ink">
                  Why Choose Twin Bridge Technologies?
                </p>
                <h2 id="home-why-title" className="display-h2 mt-6 text-ink">
                  A partner you can{" "}
                  <span className="serif-italic text-ember-ink">count on.</span>
                </h2>
                <p className="lede mt-6 text-pretty">
                  Choosing the right business growth partner matters. Twin
                  Bridge Technologies focuses on understanding client needs,
                  developing practical solutions, and maintaining clear
                  communication throughout each engagement.
                </p>
              </Reveal>

              {/* Signature plate: the two bridges we connect */}
              <Reveal delay={160} className="mt-10">
                <div className="relative overflow-hidden rounded-[1.6rem] border border-line bg-ink p-6 text-paper sm:p-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-ember/20 blur-2xl"
                  />
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-paper/50">
                    What we connect
                  </p>
                  <div className="mt-6 flex items-center justify-between gap-4">
                    <div className="text-center">
                      <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-ember text-sm font-extrabold text-ink">
                        You
                      </span>
                      <p className="mt-3 text-[0.82rem] font-semibold text-paper">
                        Your business
                      </p>
                      <p className="text-[0.72rem] text-paper/50">
                        Goals &amp; offer
                      </p>
                    </div>

                    <svg
                      viewBox="0 0 220 90"
                      className="h-[74px] min-w-0 flex-1 text-paper/70"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M14 72H206"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                      <path
                        d="M14 72C50 6 170 6 206 72"
                        stroke="var(--ember-2)"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M62 72V26M158 72V26"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      {[80, 102, 118, 140].map((x, i) => (
                        <path
                          key={x}
                          d={`M${x} 72V${44 + Math.abs(i - 1.5) * 7}`}
                          stroke="currentColor"
                          strokeWidth="1"
                          opacity="0.5"
                        />
                      ))}
                      <circle cx="62" cy="26" r="3.4" fill="var(--ember-2)" />
                      <circle cx="158" cy="26" r="3.4" fill="var(--ember-2)" />
                    </svg>

                    <div className="text-center">
                      <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-paper text-sm font-extrabold text-ink">
                        <ArrowUpRight className="h-5 w-5" strokeWidth={2.2} />
                      </span>
                      <p className="mt-3 text-[0.82rem] font-semibold text-paper">
                        Right audience
                      </p>
                      <p className="text-[0.72rem] text-paper/50">
                        Qualified conversations
                      </p>
                    </div>
                  </div>
                  <p className="mt-6 border-t border-white/10 pt-5 text-[0.86rem] leading-relaxed text-paper/60">
                    Every engagement is a bridge between what your business
                    offers and the customers who need it.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <ol className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                {homeReasons.map((reason, index) => (
                  <Reveal
                    key={reason}
                    as="li"
                    delay={index * 70}
                    className="group relative flex h-full flex-col justify-between gap-8 rounded-[1.35rem] border border-line bg-paper p-6 transition-all duration-500 hover:-translate-y-1 hover:border-ember/45 hover:shadow-[var(--shadow-lift)] sm:p-7"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="card-index">R{String(index + 1).padStart(2, "0")}</span>
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ember/12 text-ember-ink transition-colors duration-500 group-hover:bg-ember group-hover:text-ink">
                        <Check className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
                      </span>
                    </div>
                    <p className="font-serif text-[1.38rem] leading-[1.18] text-ink text-balance">
                      {reason}
                    </p>
                  </Reveal>
                ))}
              </ol>

              <Reveal delay={120} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link href="/why-us" className="link-arrow">
                  See why businesses choose us
                  <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </Link>
                <Link href="/contact" className="link-arrow">
                  Request a consultation
                  <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          WORKING PROCESS (sand band)
         ------------------------------------------------------------------ */}
      <section
        id="process"
        className="relative overflow-hidden bg-paper-3 section-pad"
        aria-labelledby="home-process-title"
      >
        <div className="container-x relative">
          <SectionHeading
            id="home-process-title"
            eyebrow="Our Working Process"
            title={
              <>
                A clear path from first call to{" "}
                <span className="serif-italic text-ember-ink">review.</span>
              </>
            }
            description="Four focused stages keep every engagement structured, transparent, and aligned with your objectives."
          />

          <ol className="relative mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-0">
            {/* deck line behind the steps (desktop) */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 top-[3.05rem] hidden h-px bg-gradient-to-r from-ink/10 via-ember/60 to-ink/10 lg:block"
            />
            {workingProcess.map((step, index) => (
              <Reveal
                key={step.title}
                as="li"
                delay={index * 110}
                className="relative lg:px-7 lg:first:pl-0 lg:last:pr-0"
              >
                <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                  <span className="relative z-10 grid h-[6.1rem] w-[6.1rem] shrink-0 place-items-center rounded-full border border-ink/15 bg-paper-2 font-serif text-[2.4rem] leading-none text-ink shadow-[0_18px_40px_-24px_rgba(10,27,41,0.45)] transition-transform duration-500 hover:-translate-y-1.5 lg:mb-7">
                    <span className="text-ember-ink">0{index + 1}</span>
                  </span>
                  <div>
                    <h3 className="display-h3 text-ink">{step.title}</h3>
                    <p className="mt-3 max-w-xs text-[0.93rem] leading-relaxed text-muted">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={120} className="mt-12 flex flex-wrap items-center gap-4">
            <Link href="/about#process" className="btn btn-ink">
              See the detailed process
              <ArrowUpRight className="btn-arrow h-4 w-4" strokeWidth={2.2} />
            </Link>
            <span className="text-[0.86rem] text-muted">
              Discovery → Strategy → Launch → Review &amp; Optimize
            </span>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          INDUSTRIES (dark)
         ------------------------------------------------------------------ */}
      <section
        id="industries"
        className="dark relative isolate overflow-hidden section-pad"
        aria-labelledby="home-industries-title"
      >
        <div className="blueprint-grid" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-sky/10 blur-3xl"
        />
        <div className="container-x relative">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal className="max-w-3xl">
              <p className="eyebrow text-ember-2">Industries We Serve</p>
              <h2 id="home-industries-title" className="display-h2 mt-6 text-paper">
                Focused support for the sectors we know{" "}
                <span className="serif-italic text-ember-2">best.</span>
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <Link href="/industries" className="btn btn-outline-dark">
                Explore Industries
                <ArrowRight className="btn-arrow h-4 w-4" strokeWidth={2} />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-x-10 border-t border-white/10 lg:mt-16 lg:grid-cols-2">
            {industries.map((industry, index) => (
              <Reveal key={industry.slug} delay={(index % 2) * 90}>
                <Link
                  href={`/industries#${industry.slug}`}
                  className="group flex items-start gap-5 border-b border-white/10 py-7 transition-colors sm:gap-7 sm:py-8"
                >
                  <span className="mt-1 font-mono text-[0.68rem] tracking-[0.18em] text-ember-2/80">
                    0{index + 1}
                  </span>
                  <span className="flex-1">
                    <span className="block font-serif text-[1.6rem] leading-tight text-paper transition-colors duration-300 group-hover:text-ember-2 sm:text-[1.85rem]">
                      {industry.title}
                    </span>
                    <span className="mt-2 block max-w-md text-[0.9rem] leading-relaxed text-paper/55">
                      {industry.description}
                    </span>
                  </span>
                  <span
                    className="card-arrow mt-1 h-10 w-10"
                    aria-hidden="true"
                  >
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          FAQ (paper)
         ------------------------------------------------------------------ */}
      <section id="faq" className="relative section-pad" aria-labelledby="home-faq-title">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="eyebrow text-ember-ink">Frequently Asked Questions</p>
                <h2 id="home-faq-title" className="display-h2 mt-6 text-ink">
                  Answers before you{" "}
                  <span className="serif-italic text-ember-ink">ask.</span>
                </h2>
                <p className="lede mt-6 max-w-md text-pretty">
                  A few common questions about how we work. If yours is not
                  here, send us a message and we will get back to you.
                </p>
              </Reveal>

              <Reveal delay={140} className="mt-9">
                <div className="tb-card relative overflow-hidden p-6 sm:p-7">
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-muted">
                    Still have a question?
                  </p>
                  <p className="display-h3 mt-4 text-ink">
                    Tell us what you want to{" "}
                    <span className="serif-italic text-ember-ink">achieve.</span>
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <Link href="/contact" className="btn btn-primary !min-h-[2.9rem] !px-5 text-[0.86rem]">
                      Contact Our Team
                      <ArrowUpRight className="btn-arrow h-4 w-4" strokeWidth={2.2} />
                    </Link>
                    <a
                      href={`mailto:${company.email}`}
                      className="link-arrow break-all !font-semibold"
                    >
                      {company.email}
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={120} className="lg:col-span-7">
              <div className="border-t border-line">
                {faqs.map((faq, index) => (
                  <details
                    key={faq.question}
                    name="home-faq"
                    className="faq-item group"
                    open={index === 0}
                  >
                    <summary>
                      <span>{faq.question}</span>
                      <span className="faq-icon" aria-hidden="true" />
                    </summary>
                    <div className="faq-answer">
                      <div>
                        <p>{faq.answer}</p>
                      </div>
                    </div>
                  </details>
                ))}
              </div>
              <p className="mt-6 flex items-start gap-2.5 text-[0.82rem] leading-relaxed text-muted">
                <Plus
                  className="mt-0.5 h-4 w-4 shrink-0 rotate-45 text-ember-ink"
                  aria-hidden="true"
                />
                Use the contact form to share your requirements — we will respond
                using the details you provide.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          CLOSING CTA
         ------------------------------------------------------------------ */}
      <CtaBand
        id="home-cta"
        eyebrow="Let's Work Together"
        heading={
          <>
            Ready to grow your{" "}
            <span className="serif-italic text-ember-2">business?</span>
          </>
        }
        description="Tell us what you want to achieve, and let's explore how Twin Bridge Technologies can support your next stage of growth."
        primary={{ href: "/contact", label: "Discuss Your Project" }}
        secondary={{ href: "/services", label: "Explore Our Services" }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(faqLd(faqs)) }}
      />
    </>
  );
}
