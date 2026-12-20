import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { company } from "@/data/company";
import { breadcrumbLd, jsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Twin Bridge Technologies collects, uses, and protects personal information submitted through this website.",
  path: "/privacy-policy",
});

const LAST_UPDATED = "20 December 2026";

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={
          <>
            Privacy <span className="serif-italic text-ember-2">Policy.</span>
          </>
        }
        description="This policy explains what information we collect through this website, how we use it, and the choices you have. We keep it practical and readable."
        crumbs={[{ label: "Privacy Policy" }]}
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
                  Questions about your data? Write to us and we will help.
                </p>
                <a
                  href={`mailto:${company.email}`}
                  className="link-arrow mt-4 break-all !text-[0.82rem]"
                >
                  {company.email}
                </a>
                <div className="rule my-5" />
                <Link href="/terms-and-conditions" className="link-arrow !text-[0.82rem]">
                  Read our Terms &amp; Conditions
                </Link>
              </div>
            </aside>

            <article className="legal-prose lg:col-span-9">
              <h2>1. Overview</h2>
              <p>
                This Privacy Policy describes how {company.name} (&ldquo;Twin
                Bridge Technologies&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;,
                or &ldquo;our&rdquo;) handles personal information collected
                through this website, including when you submit our contact
                form or email us. It applies to this website only and not to
                any third-party website you may reach through a link.
              </p>
              <p>
                By using this website you acknowledge the practices described
                in this policy. If you do not agree, please do not use the
                website or submit the contact form.
              </p>

              <h2>2. Information you provide to us</h2>
              <p>
                When you submit the contact form, we ask for the following
                information:
              </p>
              <ul>
                <li>Full name and company name;</li>
                <li>Business email address and phone number;</li>
                <li>Country;</li>
                <li>Service of interest;</li>
                <li>Estimated project or campaign requirements; and</li>
                <li>The contents of your message.</li>
              </ul>
              <p>
                If you email us directly, we receive whatever information you
                choose to include in that email, such as your name, contact
                details, and the content of your request.
              </p>

              <h2>3. Information collected automatically</h2>
              <p>
                Like most websites, our hosting infrastructure may record
                standard technical information when you visit, such as your IP
                address, browser type, device type, referring page, pages
                viewed, and the date and time of your visit. We use this
                information to keep the website secure, reliable, and
                functional, and to understand overall usage in aggregate.
              </p>
              <p>
                This website is built as a static, server-rendered website and
                does not intentionally set advertising cookies or use
                cross-site tracking pixels. If we add analytics or similar
                tools in the future, we will update this policy accordingly.
              </p>

              <h2>4. How we use your information</h2>
              <ul>
                <li>To receive, review, and respond to your inquiry;</li>
                <li>To understand your requirements and prepare relevant follow-up;</li>
                <li>To communicate with you about a potential or existing engagement;</li>
                <li>To protect the website against spam, abuse, and security threats;</li>
                <li>To comply with applicable legal and regulatory obligations; and</li>
                <li>To maintain the website and improve its content and usability.</li>
              </ul>
              <p>
                We do not use the information you submit through the contact
                form to send unrelated marketing messages, and we do not sell
                your personal information.
              </p>

              <h2>5. Sharing of information</h2>
              <p>
                We share personal information only as needed to operate our
                business and respond to you:
              </p>
              <ul>
                <li>
                  <strong>Service providers.</strong> Trusted vendors that help
                  us run the website and our communications — for example,
                  website hosting and email delivery providers — may process
                  information on our behalf under appropriate confidentiality
                  obligations.
                </li>
                <li>
                  <strong>Professional advisers.</strong> Legal, accounting, or
                  compliance advisers where necessary.
                </li>
                <li>
                  <strong>Legal requirements.</strong> Where required by law,
                  regulation, court order, or a lawful request from a
                  public authority, or to protect our rights, property, or
                  safety.
                </li>
                <li>
                  <strong>Business changes.</strong> In connection with a
                  merger, acquisition, or reorganization, subject to appropriate
                  safeguards.
                </li>
              </ul>

              <h2>6. Data retention</h2>
              <p>
                We keep inquiry information for as long as needed to respond to
                your request, to maintain records of our communications, and to
                meet legal or regulatory requirements. When information is no
                longer needed for these purposes, we take reasonable steps to
                delete or anonymize it.
              </p>

              <h2>7. Security</h2>
              <p>
                We use reasonable technical and organizational measures designed
                to protect personal information against unauthorized access,
                loss, or misuse. These include encrypted transmission (HTTPS),
                restricted access to inquiry inboxes, and reputable hosting
                infrastructure. No method of transmission or storage over the
                internet is completely secure, so we cannot guarantee absolute
                security.
              </p>

              <h2>8. Your choices and rights</h2>
              <p>
                Depending on where you live, you may have the right to request
                access to, correction of, or deletion of the personal
                information you have provided to us, and to object to or
                restrict certain processing. To make a request, email us at{" "}
                <a href={`mailto:${company.email}`}>{company.email}</a>. We will
                respond within a reasonable timeframe and may need to verify
                your identity before acting on the request.
              </p>
              <p>
                We do not sell personal information and we do not knowingly
                share it for cross-context behavioral advertising.
              </p>

              <h2>9. International transfers</h2>
              <p>
                We serve clients primarily in the United States and may work
                with service providers located in other countries. As a result,
                your information may be processed in a country different from
                the one in which you live. Where required, we take steps
                designed to ensure appropriate safeguards for such transfers.
              </p>

              <h2>10. Children&apos;s privacy</h2>
              <p>
                This website is intended for businesses and is not directed to
                children under 16. We do not knowingly collect personal
                information from children. If you believe a child has provided
                information to us, please contact us and we will take
                appropriate steps to remove it.
              </p>

              <h2>11. Third-party links</h2>
              <p>
                This website may link to third-party platforms or resources.
                We are not responsible for the privacy practices or content of
                those third parties, and we encourage you to review their
                policies before sharing information with them.
              </p>

              <h2>12. Changes to this policy</h2>
              <p>
                We may update this policy from time to time to reflect changes
                in our practices or legal requirements. The revised policy will
                be posted on this page with an updated &ldquo;Last updated&rdquo;
                date. We encourage you to review it periodically.
              </p>

              <h2>13. Contact us</h2>
              <p>
                If you have questions about this policy or how we handle your
                information, please contact {company.name} at{" "}
                <a href={`mailto:${company.email}`}>{company.email}</a>.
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
              { name: "Privacy Policy", path: "/privacy-policy" },
            ]),
          ]),
        }}
      />
    </>
  );
}
