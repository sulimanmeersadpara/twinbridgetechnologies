/**
 * Company-wide facts and contact configuration.
 * Everything that may change at launch lives here — pages read from this file.
 */
export const company = {
  name: "Twin Bridge Technologies",
  shortName: "Twin Bridge",
  monogram: "TB",
  tagline: "Connecting Businesses. Delivering Results.",
  description:
    "Twin Bridge Technologies is an international business solutions company focused on lead generation, marketing, advertising, customer acquisition, and outsourced business support.",
  url: "https://www.twinbridgetechnologies.com",
  /**
   * PLACEHOLDER — confirm the official inbox before launch and replace this
   * address. It is the only public contact detail published on the site.
   */
  email: "info@twinbridgetechnologies.com",
  primaryMarket: "United States",
  serviceArea: "United States",
  /** Used for “at a glance” facts; all values come from the company brief. */
  quickFacts: [
    { label: "Primary market", value: "United States" },
    { label: "Core services", value: "07 specialised offerings" },
    { label: "Engagement", value: "Flexible & scalable" },
    { label: "Focus", value: "Measurable objectives" },
  ],
} as const;

export type NavLink = { href: string; label: string };

export const primaryNav: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/why-us", label: "Why Us" },
  { href: "/contact", label: "Contact" },
];

export const footerLegal: NavLink[] = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
];
