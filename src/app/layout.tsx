import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/plus-jakarta-sans/wght-italic.css";
import "@fontsource-variable/manrope";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { company } from "@/data/company";
import {
  coreKeywords,
  defaultOgImage,
  jsonLd,
  organizationLd,
  siteUrl,
  websiteLd,
} from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Twin Bridge Technologies | Lead Generation, Marketing & Advertising Solutions",
    template: "%s | Twin Bridge Technologies",
  },
  description:
    "Twin Bridge Technologies provides lead generation, marketing, advertising, customer acquisition, insurance campaign support, and business outsourcing solutions.",
  keywords: coreKeywords,
  applicationName: company.name,
  authors: [{ name: company.name, url: siteUrl }],
  creator: company.name,
  publisher: company.name,
  category: "Business Services",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: company.name,
    title:
      "Twin Bridge Technologies | Lead Generation, Marketing & Advertising Solutions",
    description:
      "Lead generation, marketing, advertising, customer acquisition, insurance campaign support, and business outsourcing solutions for businesses in the United States and beyond.",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Twin Bridge Technologies | Lead Generation, Marketing & Advertising Solutions",
    description:
      "Connecting Businesses. Delivering Results. Lead generation, marketing, advertising, and business support solutions.",
    images: [{ url: defaultOgImage.url, alt: defaultOgImage.alt }],
  },
  robots: {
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
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a1b29",
  colorScheme: "light",
};

const bootScript = "document.documentElement.classList.add('js');";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-ember focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-ink"
        >
          Skip to main content
        </a>

        <span id="top" aria-hidden="true" className="absolute left-0 top-0" />

        <Header />

        <main id="main">{children}</main>

        <Footer />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd([organizationLd(), websiteLd()]),
          }}
        />
      </body>
    </html>
  );
}
