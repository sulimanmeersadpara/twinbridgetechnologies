export type Industry = {
  slug: string;
  title: string;
  description: string;
  art: string;
  artAlt: string;
};

export const industries: Industry[] = [
  {
    slug: "insurance-financial-services",
    title: "Insurance & Financial Services",
    description:
      "Lead generation, prospect engagement, and campaign support for insurance and financial service businesses, subject to applicable rules.",
    art: "/images/industries/insurance-financial.svg",
    artAlt:
      "Illustration of a shield and layered ledger cards representing insurance and financial services.",
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    description:
      "Appropriate outreach and customer engagement support, with due attention to privacy, consent, and applicable healthcare requirements.",
    art: "/images/industries/healthcare.svg",
    artAlt:
      "Illustration of a heartbeat line passing through a protected conversation card for healthcare outreach.",
  },
  {
    slug: "ecommerce-retail",
    title: "E-commerce & Retail",
    description:
      "Marketing support, customer acquisition, and customer communication for online and retail businesses.",
    art: "/images/industries/ecommerce-retail.svg",
    artAlt:
      "Illustration of a storefront window with a shopping bag and connected customer notifications.",
  },
  {
    slug: "transportation-logistics",
    title: "Transportation & Logistics",
    description:
      "Business development, prospect outreach, and selected outsourced support for transportation and logistics organizations.",
    art: "/images/industries/transportation-logistics.svg",
    artAlt:
      "Illustration of a routed map with a cargo truck moving between two connected landmarks.",
  },
  {
    slug: "professional-local-services",
    title: "Professional & Local Services",
    description:
      "Lead generation and marketing support for service providers seeking to reach relevant customers.",
    art: "/images/industries/professional-local-services.svg",
    artAlt:
      "Illustration of a local service storefront with a location pin and booking cards.",
  },
  {
    slug: "small-medium-businesses",
    title: "Small & Medium-Sized Businesses",
    description:
      "Flexible solutions for growing organisations that need additional support with marketing, customer acquisition, or selected business processes.",
    art: "/images/industries/small-medium-businesses.svg",
    artAlt:
      "Illustration of three growing pillars with a rising bridge cable and flexible support blocks.",
  },
];

export type ValueItem = { title: string; description: string };

export const coreValues: ValueItem[] = [
  {
    title: "Integrity",
    description:
      "We value honesty, transparency, and responsible business practices.",
  },
  {
    title: "Client Commitment",
    description:
      "We put client objectives and communication at the center of our work.",
  },
  {
    title: "Quality",
    description:
      "We focus on thoughtful planning, consistent processes, and continuous improvement.",
  },
  {
    title: "Innovation",
    description: "We stay open to better ideas, tools, and approaches.",
  },
  {
    title: "Accountability",
    description: "We take responsibility for our work and commitments.",
  },
  {
    title: "Partnership",
    description:
      "We aim to build long-term relationships based on mutual trust.",
  },
];

export type Differentiator = { title: string; description: string };

/** “Why Choose Us?” — long-form list from the brief. */
export const differentiators: Differentiator[] = [
  {
    title: "Customized Approach",
    description:
      "Solutions are shaped around your business, audience, and objectives.",
  },
  {
    title: "Focused Lead Generation",
    description:
      "Strategies designed to identify and engage relevant prospects.",
  },
  {
    title: "Marketing & Advertising Support",
    description:
      "Coordinated assistance to strengthen visibility and customer acquisition.",
  },
  {
    title: "Quality-Conscious Operations",
    description:
      "Structured workflows and regular review of campaign activity.",
  },
  {
    title: "Flexible Engagement",
    description: "Service scope can be tailored to project requirements.",
  },
  {
    title: "Transparent Communication",
    description: "Clear expectations, updates, and collaboration.",
  },
  {
    title: "Long-Term Partnership",
    description:
      "We aim to build relationships that grow with your business.",
  },
];

/** Short list from the homepage “Why choose” block. */
export const homeReasons: string[] = [
  "Client-focused strategies tailored to business objectives.",
  "Flexible solutions designed around campaign requirements.",
  "Quality-conscious processes and ongoing performance review.",
  "Clear communication and transparent collaboration.",
  "Scalable support as business needs evolve.",
  "A commitment to dependable, long-term partnerships.",
];

export type ProcessStep = { title: string; description: string };

/** Homepage working process (short form). */
export const workingProcess: ProcessStep[] = [
  {
    title: "Understand",
    description: "Understand your business, audience, and objectives.",
  },
  {
    title: "Strategy",
    description:
      "Develop a customized strategy and define campaign requirements.",
  },
  {
    title: "Launch",
    description:
      "Launch the agreed activities using structured workflows.",
  },
  {
    title: "Review",
    description:
      "Monitor performance, share feedback, and identify improvements.",
  },
];

/** Detailed “Our Process” from the brief. */
export const detailedProcess: ProcessStep[] = [
  {
    title: "Discovery",
    description:
      "We learn about your business, target audience, goals, and current challenges.",
  },
  {
    title: "Strategy",
    description:
      "We agree on the service scope, campaign approach, responsibilities, and success measures.",
  },
  {
    title: "Launch",
    description:
      "We prepare the required workflows, messaging, and operational setup.",
  },
  {
    title: "Review & Optimize",
    description:
      "We review progress with the client and identify opportunities to improve.",
  },
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "What services does Twin Bridge Technologies provide?",
    answer:
      "We provide lead generation, marketing and advertising support, sales and customer acquisition, insurance campaign support, customer engagement, and selected business process outsourcing services.",
  },
  {
    question: "Do you work with businesses in the United States?",
    answer:
      "Our primary target market is the United States. We welcome inquiries from US-based businesses, agencies, and organizations.",
  },
  {
    question: "Can services be customized for our business?",
    answer:
      "Yes. We discuss your objectives, target audience, scope, and requirements before proposing a suitable approach.",
  },
  {
    question: "What industries do you support?",
    answer:
      "Our areas of focus include insurance, healthcare-related outreach, e-commerce, transportation and logistics, professional services, and small and medium-sized businesses.",
  },
  {
    question: "How can we discuss a project?",
    answer:
      "Use the contact form on this website to share your details and project requirements. Our team can then follow up using the contact information you provide.",
  },
  {
    question: "Do you support long-term partnerships?",
    answer:
      "Yes. We welcome discussions about ongoing engagements and long-term business relationships.",
  },
];
