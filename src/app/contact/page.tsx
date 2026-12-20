import type { Metadata } from "next";
import { ArrowUpRight, Clock, Globe2, Mail, MessageSquareText } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { company } from "@/data/company";
import {
  breadcrumbLd,
  jsonLd,
  ogImages,
  pageMetadata,
  siteUrl,
} from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Twin Bridge Technologies | Business Inquiries",
  description:
    "Have a project in mind? Contact Twin Bridge Technologies to discuss lead generation, marketing, advertising, customer acquisition, and business support requirements.",
  path: "/contact",
  image: ogImages.contact,
  keywords: [
    "Contact Twin Bridge Technologies",
    "Business Inquiries",
    "Request a Quote",
    "Lead Generation Company Contact",
  ],
});

const nextSteps = [
  {
    title: "You share your requirements",
    text: "Tell us about your business, your goals, and the service you are interested in.",
  },
  {
    title: "We review your inquiry",
    text: "Our team reads your message and checks how we can best support your objectives.",
  },
  {
    title: "We follow up with you",
    text: "We get back to you using the contact details you provide to discuss next steps.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title={
          <>
            Let&apos;s build something{" "}
            <span className="serif-italic text-ember-2">great</span> together.
          </>
        }
        description="Whether you need lead generation, marketing and advertising support, customer acquisition, or tailored business solutions, Twin Bridge Technologies is ready to learn about your goals."
        crumbs={[{ label: "Contact" }]}
      >
        <p
          className="rise mt-4 text-[0.98rem] font-semibold text-paper/85"
          style={{ animationDelay: "340ms" }}
        >
          Have a project in mind? Send us a message and tell us how we can help.
        </p>
      </PageHero>

      {/* ------------------------------------------------------------------
          FORM + INFO
         ------------------------------------------------------------------ */}
      <section className="section-pad relative overflow-hidden" aria-label="Contact options">
        <div
          aria-hidden="true"
          className="paper-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_60%_50%_at_20%_20%,#000,transparent)]"
        />
        <div className="container-x relative">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left: details */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              <Reveal variant="left">
                <div className="dark-surface noise-soft relative overflow-hidden rounded-[2rem] p-7 sm:p-9">
                  <div className="blueprint-grid" aria-hidden="true" />
                  <div className="relative">
                    <p className="eyebrow eyebrow-no-rule text-ember-2">
                      Direct line
                    </p>
                    <h2 className="display-h3 mt-4 text-paper">
                      Prefer to write to us{" "}
                      <span className="serif-italic text-ember-2">directly?</span>
                    </h2>

                    <a
                      href={`mailto:${company.email}`}
                      className="group mt-7 flex items-center justify-between gap-4 rounded-[1.3rem] border border-white/12 bg-white/[0.05] p-5 transition-colors hover:border-ember/60 hover:bg-white/[0.08]"
                    >
                      <span className="flex min-w-0 items-center gap-4">
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ember text-ink">
                          <Mail className="h-[1.15rem] w-[1.15rem]" strokeWidth={2} aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-mono text-[0.6rem] uppercase tracking-[0.2em] text-paper/45">
                            Email
                          </span>
                          <span className="mt-1 block break-all text-[0.95rem] font-semibold text-paper">
                            {company.email}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-paper/60 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ember-2"
                        aria-hidden="true"
                      />
                    </a>

                    <dl className="mt-7 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl border border-white/10 p-5">
                        <dt className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-paper/45">
                          <Globe2 className="h-3.5 w-3.5 text-ember-2" aria-hidden="true" />
                          Primary market
                        </dt>
                        <dd className="mt-2 font-serif text-[1.5rem] leading-tight text-paper">
                          {company.primaryMarket}
                        </dd>
                      </div>
                      <div className="rounded-2xl border border-white/10 p-5">
                        <dt className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-paper/45">
                          <Clock className="h-3.5 w-3.5 text-ember-2" aria-hidden="true" />
                          Response
                        </dt>
                        <dd className="mt-2 text-[0.9rem] leading-relaxed text-paper/80">
                          We review every inquiry and reply using the details you
                          provide.
                        </dd>
                      </div>
                    </dl>

                    <p className="mt-6 text-[0.84rem] leading-relaxed text-paper/50">
                      We also welcome inquiries from businesses, agencies, and
                      organizations outside the United States.
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal variant="left" delay={120}>
                <div className="tb-card p-7 sm:p-8">
                  <p className="eyebrow eyebrow-no-rule text-ember-ink">
                    What happens next
                  </p>
                  <ol className="mt-5 space-y-5">
                    {nextSteps.map((step, index) => (
                      <li key={step.title} className="flex gap-4">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/15 bg-paper font-mono text-[0.66rem] font-medium text-ember-ink">
                          0{index + 1}
                        </span>
                        <div>
                          <p className="font-serif text-[1.28rem] leading-tight text-ink">
                            {step.title}
                          </p>
                          <p className="mt-1 text-[0.9rem] leading-relaxed text-muted">
                            {step.text}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-6 flex items-start gap-3 rounded-2xl bg-ember/[0.07] p-4">
                    <MessageSquareText
                      className="mt-0.5 h-4 w-4 shrink-0 text-ember-ink"
                      aria-hidden="true"
                    />
                    <p className="text-[0.84rem] leading-relaxed text-ink/75">
                      The more context you share in the form — audience, goals,
                      timeline, or campaign requirements — the more useful our
                      first reply will be.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right: form */}
            <Reveal variant="right" delay={80} className="lg:col-span-7">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            {
              "@context": "https://schema.org",
              "@type": "ContactPage",
              name: `Contact ${company.name}`,
              url: `${siteUrl}/contact`,
              description:
                "Contact Twin Bridge Technologies to discuss lead generation, marketing, advertising, customer acquisition, and business support requirements.",
              isPartOf: { "@id": `${siteUrl}/#website` },
              about: { "@id": `${siteUrl}/#organization` },
            },
            breadcrumbLd([
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ]),
          ]),
        }}
      />
    </>
  );
}
