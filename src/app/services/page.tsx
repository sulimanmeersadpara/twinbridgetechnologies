import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Check, ShieldAlert } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { services } from "@/data/services";
import {
  breadcrumbLd,
  jsonLd,
  ogImages,
  organizationLd,
  pageMetadata,
  siteUrl,
} from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Lead Generation, Marketing & Advertising Services",
  description:
    "Explore Twin Bridge Technologies services: lead generation, marketing, advertising, sales and customer acquisition, insurance campaign support, business process outsourcing, and customer engagement.",
  path: "/services",
  image: ogImages.services,
  keywords: [
    "Lead Generation Services",
    "Marketing Solutions for Businesses",
    "Advertising Services",
    "Customer Acquisition Services",
    "Business Process Outsourcing",
    "Insurance Lead Generation",
    "Final Expense Lead Generation",
    "Medicare Lead Generation",
    "Sales and Marketing Support",
  ],
});

export default function ServicesPage() {
  const servicesLd = services.map((service) => ({
    "@type": "Service",
    "@id": `${siteUrl}/services#${service.slug}`,
    name: service.title,
    serviceType: service.label,
    description: service.description,
    url: `${siteUrl}/services#${service.slug}`,
    provider: { "@id": `${siteUrl}/#organization` },
    areaServed: { "@type": "Country", name: "United States" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.label} scope`,
      itemListElement: service.scope.map((item) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: item },
      })),
    },
  }));

  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title={
          <>
            Practical solutions that move your business{" "}
            <span className="serif-italic text-ember-2">forward.</span>
          </>
        }
        description="Seven specialised services — from lead generation and advertising to customer engagement and outsourcing — each shaped around your objectives, audience, and requirements."
        crumbs={[{ label: "Services" }]}
      >
        <div
          className="rise mt-10 flex flex-wrap gap-3"
          style={{ animationDelay: "340ms" }}
        >
          <Link href="/contact" className="btn btn-primary">
            Request a Quote
            <ArrowUpRight className="btn-arrow h-4 w-4" strokeWidth={2.2} />
          </Link>
          <a href="#service-index" className="btn btn-outline-dark">
            Browse All Services
            <ArrowRight className="btn-arrow h-4 w-4 rotate-90" strokeWidth={2} />
          </a>
        </div>
      </PageHero>

      {/* ------------------------------------------------------------------
          SERVICE INDEX
         ------------------------------------------------------------------ */}
      <section
        id="service-index"
        className="relative border-b border-line bg-paper-2"
        aria-label="Services index"
      >
        <div className="container-x py-6 sm:py-7">
          <ol className="flex flex-wrap gap-2.5">
            {services.map((service) => (
              <li key={service.slug}>
                <a
                  href={`#${service.slug}`}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-paper px-4 py-2.5 text-[0.82rem] font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ember hover:bg-ember/10"
                >
                  <span className="font-mono text-[0.62rem] tracking-[0.14em] text-ember-ink">
                    {service.number}
                  </span>
                  {service.label}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          SERVICES (alternating rows)
         ------------------------------------------------------------------ */}
      {services.map((service, index) => {
        const flip = index % 2 === 1;
        return (
          <article
            key={service.slug}
            id={service.slug}
            className={`relative overflow-hidden ${
              flip ? "bg-paper-2" : "bg-paper"
            }`}
            aria-labelledby={`${service.slug}-title`}
          >
            {flip ? (
              <div
                aria-hidden="true"
                className="paper-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_60%_70%_at_80%_50%,#000,transparent)]"
              />
            ) : null}

            <div className="container-x relative py-16 sm:py-20 lg:py-24">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
                {/* Artwork plate */}
                <Reveal
                  variant={flip ? "right" : "left"}
                  className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}
                >
                  <div className="tb-card relative overflow-hidden p-3 sm:p-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={service.art}
                      alt={service.artAlt}
                      width={800}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      className="service-art aspect-[4/3] h-auto w-full rounded-[1.15rem] object-cover"
                    />
                    <div className="flex items-center justify-between gap-4 px-2 pb-1 pt-4 sm:px-3">
                      <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted">
                        Service {service.number} / 07
                      </span>
                      <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-ember-ink">
                        {service.label}
                      </span>
                    </div>
                  </div>
                </Reveal>

                {/* Copy */}
                <Reveal
                  delay={110}
                  className={`lg:col-span-6 ${flip ? "lg:order-1" : ""}`}
                >
                  <div className="flex items-center gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink font-mono text-[0.8rem] font-medium text-ember-2">
                      {service.number}
                    </span>
                    <span className="h-px flex-1 bg-ink/10" />
                    <span className="font-mono text-[0.64rem] uppercase tracking-[0.22em] text-muted">
                      Service
                    </span>
                  </div>

                  <h2
                    id={`${service.slug}-title`}
                    className="display-h2 mt-7 text-ink [font-size:clamp(2.1rem,3.8vw,3.5rem)]"
                  >
                    {service.title}
                  </h2>

                  <p className="mt-6 text-[1.02rem] leading-[1.75] text-muted text-pretty">
                    {service.description}
                  </p>

                  <div className="mt-8">
                    <p className="font-mono text-[0.64rem] uppercase tracking-[0.22em] text-muted">
                      What this can include
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2.5">
                      {service.scope.map((item) => (
                        <li
                          key={item}
                          className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-2 text-[0.82rem] font-semibold text-ink"
                        >
                          <Check
                            className="h-3.5 w-3.5 text-ember-ink"
                            strokeWidth={2.6}
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {service.compliance ? (
                    <div
                      role="note"
                      aria-label="Compliance note"
                      className="mt-8 flex gap-4 rounded-[1.3rem] border border-ember/35 bg-ember/[0.07] p-5 sm:p-6"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ember text-ink">
                        <ShieldAlert className="h-[1.15rem] w-[1.15rem]" strokeWidth={2} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-mono text-[0.64rem] font-medium uppercase tracking-[0.2em] text-ember-ink">
                          Compliance note
                        </p>
                        <p className="mt-2 text-[0.9rem] leading-relaxed text-ink/80">
                          {service.compliance}
                        </p>
                      </div>
                    </div>
                  ) : null}

                  <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                    <Link
                      href={`/contact?service=${service.slug}`}
                      className="btn btn-ink"
                    >
                      Discuss Your Project
                      <ArrowUpRight className="btn-arrow h-4 w-4" strokeWidth={2.2} />
                    </Link>
                    <Link href="/contact" className="link-arrow">
                      Contact Our Team
                      <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>
              </div>
            </div>
          </article>
        );
      })}

      {/* ------------------------------------------------------------------
          COMPLIANCE SUMMARY
         ------------------------------------------------------------------ */}
      <section className="dark relative isolate overflow-hidden section-pad-sm" aria-labelledby="services-compliance-title">
        <div className="blueprint-grid" aria-hidden="true" />
        <div className="container-x relative">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow text-ember-2">Responsible marketing</p>
              <h2
                id="services-compliance-title"
                className="display-h2 mt-5 text-paper [font-size:clamp(2rem,3.6vw,3.25rem)]"
              >
                Insurance &amp; Medicare campaigns, handled{" "}
                <span className="serif-italic text-ember-2">responsibly.</span>
              </h2>
            </Reveal>
            <Reveal delay={120} className="lg:col-span-5">
              <p className="text-[0.95rem] leading-relaxed text-paper/65">
                Any Medicare or insurance marketing activity must be structured
                and reviewed in accordance with applicable federal, state,
                carrier, and industry requirements. We do not represent
                unlicensed personnel as licensed insurance professionals.
                Specific platforms, budgets, creative production, and campaign
                responsibilities are agreed with each client before launch.
              </p>
              <Link href="/contact" className="btn btn-primary mt-7">
                Request a Consultation
                <ArrowUpRight className="btn-arrow h-4 w-4" strokeWidth={2.2} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="pt-16 sm:pt-20 lg:pt-24">
        <CtaBand
          id="services-cta"
          eyebrow="Next step"
          heading={
            <>
              Not sure which service fits?{" "}
              <span className="serif-italic text-ember-2">Let&apos;s talk.</span>
            </>
          }
          description="Tell us what you want to achieve. We will review your requirements and suggest a practical starting point."
          primary={{ href: "/contact", label: "Discuss Your Project" }}
          secondary={{ href: "/industries", label: "Explore Industries" }}
        />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            organizationLd(),
            breadcrumbLd([
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
            ]),
            ...servicesLd,
          ]),
        }}
      />
    </>
  );
}
