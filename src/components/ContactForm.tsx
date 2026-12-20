"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  RotateCcw,
} from "lucide-react";
import { company } from "@/data/company";
import { services } from "@/data/services";

type FormValues = {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  country: string;
  service: string;
  requirements: string;
  message: string;
  /** Honeypot — must stay empty. */
  website: string;
};

type FieldName = keyof FormValues;
type FormErrors = Partial<Record<FieldName, string>>;
type Status = "idle" | "submitting" | "success" | "fallback" | "error";

const EMPTY: FormValues = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  country: "",
  service: "",
  requirements: "",
  message: "",
  website: "",
};

const FIELD_ORDER: FieldName[] = [
  "fullName",
  "companyName",
  "email",
  "phone",
  "country",
  "service",
  "requirements",
  "message",
];

const CONFIRMATION =
  "Thank you for contacting Twin Bridge Technologies. Your inquiry has been received. Our team will review your message and get back to you.";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\-.\s\d]{7,22}$/;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }
  if (values.companyName.trim().length < 2) {
    errors.companyName = "Please enter your company name.";
  }
  if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = "Please enter a valid business email address.";
  }
  if (!PHONE_RE.test(values.phone.trim()) || values.phone.replace(/\D/g, "").length < 7) {
    errors.phone = "Please enter a valid phone number, including country code.";
  }
  if (values.country.trim().length < 2) {
    errors.country = "Please enter your country.";
  }
  if (!values.service) {
    errors.service = "Please choose the service you are interested in.";
  }
  if (values.message.trim().length < 20) {
    errors.message = "Please tell us a little more about your project (at least 20 characters).";
  }

  return errors;
}

function buildMailto(values: FormValues) {
  const subject = `Project inquiry — ${values.companyName || values.fullName}`;
  const body = [
    `Full Name: ${values.fullName}`,
    `Company Name: ${values.companyName}`,
    `Business Email: ${values.email}`,
    `Phone Number: ${values.phone}`,
    `Country: ${values.country}`,
    `Service of Interest: ${values.service}`,
    `Estimated Project or Campaign Requirements: ${values.requirements || "—"}`,
    "",
    "Message:",
    values.message,
  ].join("\n");

  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const fieldClass = "field";

export function ContactForm() {
  const uid = useId();
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  const fid = (name: string) => `${uid}-${name}`;

  // Preselect the service when arriving from a service card (?service=slug).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("service");
    if (slug) {
      const match = services.find((service) => service.slug === slug);
      if (match) {
        setValues((prev) => ({ ...prev, service: match.label }));
      }
    }
  }, []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  function update(name: FieldName, value: string) {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    // Honeypot: silently accept bots without sending anything.
    if (values.website) {
      setStatus("success");
      return;
    }

    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstError = FIELD_ORDER.find((name) => nextErrors[name]);
    if (firstError) {
      const field = formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(fid(firstError))}`);
      field?.focus();
      return;
    }

    setStatus("submitting");
    setServerMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      let data: { ok?: boolean; error?: string; fallback?: string; message?: string } = {};
      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (response.ok && data.ok) {
        setStatus("success");
        setValues(EMPTY);
        return;
      }

      if (data.fallback === "mailto" || response.status === 503) {
        setServerMessage(
          data.message ||
            "Online submission is not available right now. You can send the same details directly by email."
        );
        setStatus("fallback");
        return;
      }

      setServerMessage(
        data.error ||
          "Something went wrong while sending your inquiry. Please try again, or email us directly."
      );
      setStatus("error");
    } catch {
      setServerMessage(
        "We could not reach the server. Please check your connection and try again, or email us directly."
      );
      setStatus("error");
    }
  }

  const describedBy = (name: FieldName, hint?: boolean) =>
    [errors[name] ? fid(`${name}-error`) : null, hint ? fid(`${name}-hint`) : null]
      .filter(Boolean)
      .join(" ") || undefined;

  /* ------------------------------------------------------------------ */
  /* Success state                                                       */
  /* ------------------------------------------------------------------ */
  if (status === "success") {
    return (
      <div
        className="tb-card relative overflow-hidden p-7 sm:p-10"
        role="status"
        aria-live="polite"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-ember/10 blur-2xl"
        />
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ember text-ink">
          <CheckCircle2 className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
        </span>
        <p className="eyebrow eyebrow-no-rule mt-7 text-ember-ink">Inquiry received</p>
        <h3
          ref={successRef}
          tabIndex={-1}
          className="display-h3 mt-4 text-ink outline-none"
        >
          Thank you for reaching out.
        </h3>
        <p className="mt-4 max-w-xl text-[1rem] leading-relaxed text-muted">
          {CONFIRMATION}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            className="btn btn-ink"
            onClick={() => {
              setStatus("idle");
              setErrors({});
              window.setTimeout(() => {
                formRef.current?.querySelector<HTMLElement>("input")?.focus();
              }, 60);
            }}
          >
            <RotateCcw className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            Send another inquiry
          </button>
          <Link href="/services" className="link-arrow">
            Explore our services
            <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  const mailtoHref = buildMailto(values);

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      className="tb-card relative overflow-hidden p-6 sm:p-8 lg:p-10"
      aria-label="Contact form"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow eyebrow-no-rule text-ember-ink">Send an inquiry</p>
          <h2 className="display-h3 mt-3 text-ink">Tell us about your project</h2>
        </div>
        <span className="hidden shrink-0 rounded-full border border-line px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted sm:inline-block">
          All fields required*
        </span>
      </div>

      {/* Server-side error / fallback banner */}
      {(status === "error" || status === "fallback") && (
        <div
          ref={errorSummaryRef}
          role="alert"
          className="mt-6 flex flex-col gap-4 rounded-[1.2rem] border border-ember/40 bg-ember/[0.08] p-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex gap-3.5">
            <AlertCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-ember-ink"
              strokeWidth={2}
              aria-hidden="true"
            />
            <div>
              <p className="text-[0.92rem] font-semibold text-ink">
                {status === "fallback"
                  ? "Send your inquiry by email instead"
                  : "Your inquiry was not sent"}
              </p>
              <p className="mt-1 text-[0.86rem] leading-relaxed text-muted">
                {serverMessage}
              </p>
            </div>
          </div>
          {status === "fallback" ? (
            <a href={mailtoHref} className="btn btn-primary shrink-0 !min-h-[2.8rem] !px-5 text-[0.84rem]">
              <Mail className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              Open email draft
            </a>
          ) : null}
        </div>
      )}

      <div className="mt-8 grid gap-x-5 gap-y-6 sm:grid-cols-2">
        {/* Full name */}
        <div>
          <label htmlFor={fid("fullName")} className="field-label">
            Full Name <span className="opt">Required</span>
          </label>
          <input
            id={fid("fullName")}
            name="fullName"
            type="text"
            autoComplete="name"
            className={fieldClass}
            placeholder="Jane Smith"
            value={values.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            aria-invalid={errors.fullName ? "true" : undefined}
            aria-describedby={describedBy("fullName")}
            required
          />
          {errors.fullName ? (
            <p id={fid("fullName-error")} className="field-error">
              {errors.fullName}
            </p>
          ) : null}
        </div>

        {/* Company */}
        <div>
          <label htmlFor={fid("companyName")} className="field-label">
            Company Name <span className="opt">Required</span>
          </label>
          <input
            id={fid("companyName")}
            name="companyName"
            type="text"
            autoComplete="organization"
            className={fieldClass}
            placeholder="Your company"
            value={values.companyName}
            onChange={(e) => update("companyName", e.target.value)}
            aria-invalid={errors.companyName ? "true" : undefined}
            aria-describedby={describedBy("companyName")}
            required
          />
          {errors.companyName ? (
            <p id={fid("companyName-error")} className="field-error">
              {errors.companyName}
            </p>
          ) : null}
        </div>

        {/* Email */}
        <div>
          <label htmlFor={fid("email")} className="field-label">
            Business Email <span className="opt">Required</span>
          </label>
          <input
            id={fid("email")}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            className={fieldClass}
            placeholder="you@company.com"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={errors.email ? "true" : undefined}
            aria-describedby={describedBy("email")}
            required
          />
          {errors.email ? (
            <p id={fid("email-error")} className="field-error">
              {errors.email}
            </p>
          ) : null}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor={fid("phone")} className="field-label">
            Phone Number <span className="opt">Required</span>
          </label>
          <input
            id={fid("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            className={fieldClass}
            placeholder="+1 555 000 0000"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={errors.phone ? "true" : undefined}
            aria-describedby={describedBy("phone")}
            required
          />
          {errors.phone ? (
            <p id={fid("phone-error")} className="field-error">
              {errors.phone}
            </p>
          ) : null}
        </div>

        {/* Country */}
        <div>
          <label htmlFor={fid("country")} className="field-label">
            Country <span className="opt">Required</span>
          </label>
          <input
            id={fid("country")}
            name="country"
            type="text"
            autoComplete="country-name"
            className={fieldClass}
            placeholder="United States"
            value={values.country}
            onChange={(e) => update("country", e.target.value)}
            aria-invalid={errors.country ? "true" : undefined}
            aria-describedby={describedBy("country")}
            required
          />
          {errors.country ? (
            <p id={fid("country-error")} className="field-error">
              {errors.country}
            </p>
          ) : null}
        </div>

        {/* Service */}
        <div>
          <label htmlFor={fid("service")} className="field-label">
            Service of Interest <span className="opt">Required</span>
          </label>
          <select
            id={fid("service")}
            name="service"
            className={`${fieldClass} ${values.service ? "" : "text-ink/50"}`}
            value={values.service}
            onChange={(e) => update("service", e.target.value)}
            aria-invalid={errors.service ? "true" : undefined}
            aria-describedby={describedBy("service")}
            required
          >
            <option value="" disabled>
              Select a service
            </option>
            {services.map((service) => (
              <option key={service.slug} value={service.label}>
                {service.label}
              </option>
            ))}
            <option value="Not sure yet — I'd like guidance">
              Not sure yet — I&apos;d like guidance
            </option>
          </select>
          {errors.service ? (
            <p id={fid("service-error")} className="field-error">
              {errors.service}
            </p>
          ) : null}
        </div>

        {/* Requirements */}
        <div className="sm:col-span-2">
          <label htmlFor={fid("requirements")} className="field-label">
            Estimated Project or Campaign Requirements{" "}
            <span className="opt">Optional</span>
          </label>
          <input
            id={fid("requirements")}
            name="requirements"
            type="text"
            className={fieldClass}
            placeholder="e.g. campaign duration, expected volume, target audience, budget range"
            value={values.requirements}
            onChange={(e) => update("requirements", e.target.value)}
            aria-describedby={describedBy("requirements", true)}
          />
          <p id={fid("requirements-hint")} className="mt-2 text-[0.8rem] text-muted">
            A rough estimate is enough — we will refine the details together.
          </p>
        </div>

        {/* Message */}
        <div className="sm:col-span-2">
          <label htmlFor={fid("message")} className="field-label">
            Message <span className="opt">Required</span>
          </label>
          <textarea
            id={fid("message")}
            name="message"
            rows={5}
            className={fieldClass}
            placeholder="Tell us about your business, your goals, and how we can help."
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            aria-invalid={errors.message ? "true" : undefined}
            aria-describedby={describedBy("message")}
            required
          />
          {errors.message ? (
            <p id={fid("message-error")} className="field-error">
              {errors.message}
            </p>
          ) : null}
        </div>

        {/* Honeypot */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor={fid("website")}>Leave this field empty</label>
          <input
            id={fid("website")}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => update("website", e.target.value)}
          />
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-5 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-[0.82rem] leading-relaxed text-muted">
          By submitting this form you agree to our{" "}
          <Link
            href="/privacy-policy"
            className="font-semibold text-ember-ink underline decoration-ember/50 underline-offset-4 hover:text-ink"
          >
            Privacy Policy
          </Link>
          . We use your details only to respond to your inquiry.
        </p>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Submit Your Inquiry
              <ArrowUpRight className="btn-arrow h-4 w-4" strokeWidth={2.2} />
            </>
          )}
        </button>
      </div>

      <p aria-live="polite" className="sr-only">
        {status === "submitting" ? "Sending your inquiry…" : ""}
      </p>
    </form>
  );
}
