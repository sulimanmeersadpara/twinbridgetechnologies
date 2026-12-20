import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { company } from "@/data/company";
import { breadcrumbLd, jsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms & Conditions",
  description:
    "The terms and conditions that govern your use of the Twin Bridge Technologies website and the information published on it.",
  path: "/terms-and-conditions",
});

const LAST_UPDATED = "20 December 2026";

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={
          <>
            Terms &amp;{" "}
            <span className="serif-italic text-ember-2">Conditions.</span>
          </>
        }
        description="These terms govern your use of this website. Service engagements are always governed by a separate written agreement agreed with you."
        crumbs={[{ label: "Terms & Conditions" }]}
      />

      <section className="section-pad relative overflow-hidden">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <aside className="lg:col-span-3">
              <div className="tb-card p-6 lg:sticky lg:top-32">
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted">
                  Last updated
                </p>
                <p className="mt-1.5 font-serif text-[1.4rem] text-ink">
                  {LAST_UPDATED}
                </p>
                <div className="rule my-5" />
                <p className="text-[0.86rem] leading-relaxed text-muted">
                  Questions about these terms? Write to us and we will be glad
                  to clarify.
                </p>
                <a
                  href={`mailto:${company.email}`}
                  className="link-arrow mt-4 break-all !text-[0.82rem]"
                >
                  {company.email}
                </a>
                <div className="rule my-5" />
                <Link href="/privacy-policy" className="link-arrow !text-[0.82rem]">
                  Read our Privacy Policy
                </Link>
              </div>
            </aside>

            <article className="legal-prose lg:col-span-9">
              <h2>1. Acceptance of these Terms</h2>
              <p>
                These Terms &amp; Conditions (&ldquo;Terms&rdquo;) govern your
                access to and use of this website operated by {company.name}{" "}
                (&ldquo;Twin Bridge Technologies&rdquo;, &ldquo;we&rdquo;,
                &ldquo;us&rdquo;, or &ldquo;our&rdquo;). By accessing or using
                this website, you agree to be bound by these Terms. If you do
                not agree, please do not use the website.
              </p>

              <h2>2. About this website and our services</h2>
              <p>
                This website provides general information about {company.name}{" "}
                and the services we offer, which may include lead generation,
                marketing solutions, advertising solutions, sales and customer
                acquisition support, insurance campaign support, business
                process outsourcing, and customer engagement and support.
              </p>
              <p>
                Content on this website is provided for general informational
                purposes only. It is not a binding offer, a guarantee of
                availability, or professional advice of any kind.
              </p>

              <h2>3. Inquiries and no guarantee of results</h2>
              <p>
                Submitting the contact form or emailing us does not create a
                contract between you and {company.name}. Any engagement begins
                only when both parties sign or otherwise agree in writing to a
                scope of work, fees, and terms.
              </p>
              <p>
                We do not guarantee specific results, lead volumes, conversion
                rates, sales, revenue, or any other business outcome. Marketing
                and outreach results depend on many factors outside our
                control, including market conditions, your offer, pricing, and
                how leads are handled by your team.
              </p>

              <h2>4. Engagement agreements</h2>
              <p>
                The specific services, deliverables, timelines, fees, payment
                terms, reporting, responsibilities, service levels, and
                termination rights for any project or campaign will be set out
                in a separate written agreement. If there is a conflict between
                these Terms and a signed engagement agreement, the engagement
                agreement will govern for that engagement.
              </p>

              <h2>5. Client responsibilities</h2>
              <p>Where you engage us, you agree to:</p>
              <ul>
                <li>Provide accurate and complete information about your business and objectives;</li>
                <li>
                  Ensure that any products, services, offers, scripts,
                  creative materials, and data you provide are lawful and do
                  not infringe the rights of others;
                </li>
                <li>
                  Provide timely feedback, approvals, and access to systems or
                  accounts that we need to perform the services; and
                </li>
                <li>
                  Comply with the laws, regulations, and platform policies that
                  apply to your business and industry.
                </li>
              </ul>

              <h2>6. Compliance with laws; insurance and Medicare campaigns</h2>
              <p>
                You are responsible for ensuring that your business, products,
                and marketing practices comply with all applicable laws and
                regulations. Any Medicare or insurance marketing activity must
                be structured and reviewed in accordance with applicable
                federal, state, carrier, and industry requirements, including
                any licensing, consent, and marketing rules.
              </p>
              <p>
                {company.name} does not represent unlicensed personnel as
                licensed insurance professionals, and we do not provide legal,
                tax, or compliance advice. You are responsible for obtaining
                your own professional advice where needed.
              </p>

              <h2>7. Acceptable use of this website</h2>
              <p>You agree not to:</p>
              <ul>
                <li>Use the website in any way that is unlawful, fraudulent, or harmful;</li>
                <li>
                  Attempt to gain unauthorized access to the website, its
                  servers, or any connected systems;
                </li>
                <li>
                  Submit false, misleading, or spam inquiries through the
                  contact form, or use automated means to do so;
                </li>
                <li>
                  Introduce viruses, malware, or any other harmful code; or
                </li>
                <li>
                  Copy, scrape, republish, or exploit any part of the website
                  without our prior written permission.
                </li>
              </ul>

              <h2>8. Intellectual property</h2>
              <p>
                All content on this website — including text, graphics,
                illustrations, logos, icons, layouts, and code — is owned by or
                licensed to {company.name} and is protected by applicable
                intellectual property laws. You may view and print pages for
                your own non-commercial reference, but you may not reproduce,
                modify, distribute, or create derivative works from our content
                without prior written permission.
              </p>

              <h2>9. Third-party platforms and links</h2>
              <p>
                Our services may involve third-party platforms, advertising
                networks, or tools, and this website may link to third-party
                websites. We do not control those third parties and are not
                responsible for their content, availability, or policies.
                Specific platforms, budgets, creative production, and campaign
                responsibilities are agreed with each client before launch.
              </p>

              <h2>10. Confidentiality</h2>
              <p>
                We treat non-public business information you share with us as
                confidential and use it only for the purposes of evaluating and
                delivering our services, unless disclosure is required by law
                or you authorize it. Specific confidentiality obligations may
                be set out in a separate written agreement.
              </p>

              <h2>11. Disclaimers</h2>
              <p>
                This website is provided on an &ldquo;as is&rdquo; and
                &ldquo;as available&rdquo; basis. To the fullest extent
                permitted by law, we disclaim all warranties, express or
                implied, including implied warranties of merchantability,
                fitness for a particular purpose, and non-infringement. We do
                not warrant that the website will be uninterrupted, error-free,
                or free of harmful components, or that the information on it is
                complete or current.
              </p>

              <h2>12. Limitation of liability</h2>
              <p>
                To the fullest extent permitted by law, {company.name} and its
                team will not be liable for any indirect, incidental, special,
                consequential, or punitive damages, or for any loss of profits,
                revenue, data, or business opportunities, arising out of or in
                connection with your use of this website. Nothing in these
                Terms limits liability that cannot be limited under applicable
                law.
              </p>

              <h2>13. Indemnification</h2>
              <p>
                You agree to indemnify and hold harmless {company.name} and its
                team from any claims, liabilities, damages, losses, and
                expenses, including reasonable legal fees, arising out of your
                breach of these Terms or your misuse of the website.
              </p>

              <h2>14. Termination</h2>
              <p>
                We may suspend or restrict access to this website, in whole or
                in part, at any time and without notice, including for
                maintenance, security, or breach of these Terms. Sections that
                by their nature should survive termination — including
                intellectual property, disclaimers, limitation of liability,
                and indemnification — will continue to apply.
              </p>

              <h2>15. Governing law</h2>
              <p>
                These Terms are governed by the laws applicable to the
                jurisdiction in which {company.name} is established, without
                regard to conflict of law principles. Any dispute relating to
                these Terms or your use of the website will be subject to the
                exclusive jurisdiction of the courts of that jurisdiction,
                unless a separate written engagement agreement provides
                otherwise.
              </p>

              <h2>16. Changes to these Terms</h2>
              <p>
                We may update these Terms from time to time. The revised Terms
                will be posted on this page with an updated &ldquo;Last
                updated&rdquo; date. Your continued use of the website after
                changes are posted constitutes acceptance of the revised Terms.
              </p>

              <h2>17. Contact us</h2>
              <p>
                If you have questions about these Terms, please contact{" "}
                {company.name} at{" "}
                <a href={`mailto:${company.email}`}>{company.email}</a>. You can
                also use our{" "}
                <Link href="/contact">contact form</Link>.
              </p>
            </article>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            breadcrumbLd([
              { name: "Home", path: "/" },
              { name: "Terms & Conditions", path: "/terms-and-conditions" },
            ]),
          ]),
        }}
      />
    </>
  );
}
