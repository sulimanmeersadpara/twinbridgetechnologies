import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { industries } from "@/data/content";
import { breadcrumbLd, jsonLd, ogImages, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Industries We Serve",
  description:
    "Twin Bridge Technologies supports insurance and financial services, healthcare outreach, e-commerce and retail, transportation and logistics, professional and local services, and small and medium-sized businesses.",
  path: "/industries",
  image: ogImages.industries,
  keywords: [
    "Insurance Lead Generation",
    "Healthcare Outreach Support",
    "E-commerce Marketing Support",
    "Logistics Business Development",
    "Local Services Lead Generation",
    "Small Business Outsourcing",
  ],
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries We Serve"
        title={
          <>
            Focused support for the sectors we know{" "}
            <span className="serif-italic text-ember-2">best.</span>
          </>
        }
        description="Every industry has its own audience, language, and requirements. We shape our services around the realities of your sector — not a one-size-fits-all template."
        crumbs={[{ label: "Industries" }]}
      >
        <div
          className="rise mt-10 flex flex-wrap gap-3"
          style={{ animationDelay: "340ms" }}
        >
          <Link href="/contact" className="btn btn-primary">
            Discuss Your Project
            <ArrowUpRight className="btn-arrow h-4 w-4" strokeWidth={2.2} />
          </Link>
          <Link href="/services" className="btn btn-outline-dark">
            Explore Our Services
            <ArrowRight className="btn-arrow h-4 w-4" strokeWidth={2} />
          </Link>
        </div>
      </PageHero>

      {/* ------------------------------------------------------------------
          INDUSTRY CARDS
         ------------------------------------------------------------------ */}
      <section className="section-pad relative overflow-hidden" aria-labelledby="industries-title">
        <div className="container-x">
          <SectionHeading
            id="industries-title"
            eyebrow="Where we work"
            title={
              <>
                Six areas of focus, each with its own{" "}
                <span className="serif-italic text-ember-ink">approach.</span>
              </>
            }
            description="Our areas of focus include insurance, healthcare-related outreach, e-commerce, transportation and logistics, professional services, and small and medium-sized businesses."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:gap-6">
            {industries.map((industry, index) => (
              <Reveal
                key={industry.slug}
                delay={(index % 2) * 100}
                className="h-full"
              >
                <article
                  id={industry.slug}
                  className="tb-card industry-card group flex h-full flex-col overflow-hidden p-3 sm:p-4"
                >
                  <div className="relative overflow-hidden rounded-[1.15rem] bg-paper">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={industry.art}
                      alt={industry.artAlt}
                      width={800}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      className="service-art aspect-[4/3] h-auto w-full object-cover"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-ink px-2.5 py-1 font-mono text-[0.62rem] font-medium uppercase tracking-[0.18em] text-paper/90">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col px-3 pb-3 pt-6 sm:px-4 sm:pb-4">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="display-h3 text-balance text-ink sm:text-[1.9rem]">
                        {industry.title}
                      </h3>
                      <span className="card-arrow mt-1 h-10 w-10" aria-hidden="true">
                        <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                      </span>
                    </div>
                    <p className="mt-3 text-[0.96rem] leading-relaxed text-muted text-pretty">
                      {industry.description}
                    </p>
                    <div className="mt-auto pt-6">
                      <Link
                        href={`/contact?industry=${industry.slug}`}
                        className="link-arrow"
                      >
                        Talk to us about this sector
                        <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Responsible outreach note */}
          <Reveal delay={100} className="mt-12">
            <div className="flex flex-col gap-5 rounded-[1.6rem] border border-line bg-paper-2 p-6 sm:flex-row sm:items-center sm:gap-7 sm:p-8">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ink text-ember-2">
                <ShieldCheck className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[0.64rem] uppercase tracking-[0.22em] text-ember-ink">
                  A note on regulated industries
                </p>
                <p className="mt-2 max-w-4xl text-[0.95rem] leading-relaxed text-muted">
                  Insurance and healthcare-related work is carried out with due
                  attention to privacy, consent, and applicable federal, state,
                  carrier, and industry requirements. We do not represent
                  unlicensed personnel as licensed insurance professionals.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        id="industries-cta"
        eyebrow="Your sector, your goals"
        heading={
          <>
            Don&apos;t see your industry?{" "}
            <span className="serif-italic text-ember-2">Ask us.</span>
          </>
        }
        description="Our services can be tailored to your industry, audience, and campaign goals. Tell us about your business and we will tell you honestly whether we can help."
        primary={{ href: "/contact", label: "Let's Work Together" }}
        secondary={{ href: "/services", label: "Explore Our Services" }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            breadcrumbLd([
              { name: "Home", path: "/" },
              { name: "Industries", path: "/industries" },
            ]),
          ]),
        }}
      />
    </>
  );
}
