import type { Metadata } from "next";
import { company } from "@/data/company";

export const siteUrl = company.url;

export const defaultOgImage = {
  url: "/images/og/og-default.png",
  width: 1200,
  height: 630,
  alt: `${company.name} — ${company.tagline}`,
};

/** Per-page social share cards (1200×630 PNGs rendered from the brand system). */
export const ogImages = {
  home: {
    url: "/images/og/og-home.png",
    alt: `${company.name} — Connecting Businesses. Delivering Results.`,
  },
  about: {
    url: "/images/og/og-about.png",
    alt: `About ${company.name} — Your business growth partner.`,
  },
  services: {
    url: "/images/og/og-services.png",
    alt: `${company.name} services — lead generation, marketing, advertising and business support.`,
  },
  contact: {
    url: "/images/og/og-contact.png",
    alt: `Contact ${company.name} — let's build something great together.`,
  },
  industries: {
    url: "/images/og/og-industries.png",
    alt: `Industries served by ${company.name}.`,
  },
  whyUs: {
    url: "/images/og/og-why-us.png",
    alt: `Why choose ${company.name} — a partner you can count on.`,
  },
} as const;

export const homeOg = {
  url: ogImages.home.url,
  alt: ogImages.home.alt,
};

type FaqLike = { question: string; answer: string };

export function faqLd(faqs: FaqLike[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

type PageMetaInput = {
  title: string;
  description: string;
  /** Route path starting with "/" */
  path: string;
  /** Skip the "%s | Twin Bridge Technologies" template (used on the homepage). */
  absoluteTitle?: boolean;
  image?: { url: string; alt: string };
  keywords?: string[];
  noIndex?: boolean;
};

/** Builds consistent per-page metadata: canonical, Open Graph, Twitter, robots. */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  image,
  keywords,
  noIndex = false,
}: PageMetaInput): Metadata {
  const og = image
    ? { url: image.url, width: 1200, height: 630, alt: image.alt }
    : defaultOgImage;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: path,
      siteName: company.name,
      title,
      description,
      images: [og],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: og.url, alt: og.alt }],
    },
    robots: noIndex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

/** Serialises JSON-LD safely for inline <script> tags. */
export function jsonLd(data: Record<string, unknown> | Record<string, unknown>[]) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: company.name,
    url: siteUrl,
    logo: `${siteUrl}/icon.svg`,
    image: `${siteUrl}/images/og/og-default.png`,
    description: company.description,
    slogan: company.tagline,
    email: company.email,
    areaServed: { "@type": "Country", name: company.serviceArea },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: company.email,
        areaServed: "US",
        availableLanguage: ["English"],
      },
    ],
    knowsAbout: [
      "Lead Generation",
      "Marketing Solutions",
      "Advertising Solutions",
      "Sales and Customer Acquisition",
      "Insurance Campaign Support",
      "Business Process Outsourcing",
      "Customer Engagement and Support",
    ],
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: company.name,
    description: company.description,
    publisher: { "@id": `${siteUrl}/#organization` },
    inLanguage: "en-US",
  };
}

export const coreKeywords = [
  "Lead Generation Services",
  "Marketing Solutions for Businesses",
  "Advertising Services",
  "Customer Acquisition Services",
  "Business Process Outsourcing",
  "Insurance Lead Generation",
  "Final Expense Lead Generation",
  "Medicare Lead Generation",
  "Sales and Marketing Support",
  "US Business Outsourcing",
  "Twin Bridge Technologies",
];
