import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { company, footerLegal, primaryNav } from "@/data/company";
import { services } from "@/data/services";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="dark relative overflow-hidden">
      {/* thin ember top accent */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-ember via-ember-2 to-transparent"
      />

      <div className="container-x relative pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Logo tone="dark" />
            <p className="display-h3 mt-7 max-w-sm text-paper">
              Connecting Businesses.{" "}
              <span className="serif-italic text-ember-2">Delivering Results.</span>
            </p>
            <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-paper/60">
              Your business growth partner for lead generation, marketing,
              advertising, customer acquisition, and professional business
              solutions.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${company.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-[0.84rem] font-semibold text-paper transition-colors hover:border-ember-2 hover:text-ember-2"
              >
                {company.email}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Quick links" className="lg:col-span-2">
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.22em] text-paper/45">
              Quick Links
            </p>
            <ul className="mt-5 space-y-3">
              {primaryNav.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[0.9rem] text-paper/75 transition-colors hover:text-ember-2"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Services" className="lg:col-span-3">
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.22em] text-paper/45">
              Services
            </p>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-[0.9rem] text-paper/75 transition-colors hover:text-ember-2"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal + market */}
          <div className="lg:col-span-2">
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.22em] text-paper/45">
              Legal
            </p>
            <ul className="mt-5 space-y-3">
              {footerLegal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[0.9rem] text-paper/75 transition-colors hover:text-ember-2"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-8 font-mono text-[0.64rem] uppercase tracking-[0.22em] text-paper/45">
              Primary Market
            </p>
            <p className="mt-3 text-[0.9rem] text-paper/75">
              {company.primaryMarket}
            </p>
          </div>
        </div>

        <div className="rule-dark mt-14" />

        <div className="flex flex-col gap-4 py-7 text-[0.78rem] text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {company.name}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="font-mono text-[0.64rem] uppercase tracking-[0.18em]">
              Connecting Businesses · Delivering Results
            </span>
            <a
              href="#top"
              className="inline-flex items-center gap-2 text-paper/70 transition-colors hover:text-ember-2"
              aria-label="Back to top"
            >
              <span className="font-mono text-[0.64rem] uppercase tracking-[0.18em]">
                Top
              </span>
              <span className="grid h-8 w-8 place-items-center rounded-full border border-white/15">
                <ArrowUp className="h-3.5 w-3.5" />
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden"
      >
        <p className="whitespace-nowrap text-center font-serif text-[clamp(2.4rem,15vw,15.5rem)] leading-[0.78] tracking-[-0.03em] text-paper/[0.055] -mb-[0.12em]">
          TWIN BRIDGE
        </p>
      </div>
    </footer>
  );
}
