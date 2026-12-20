export type Service = {
  slug: string;
  number: string;
  title: string;
  /** Short label for tags, selects and footer lists */
  label: string;
  summary: string;
  description: string;
  scope: string[];
  /** Optional compliance note rendered as a callout (insurance & Medicare). */
  compliance?: string;
  art: string;
  artAlt: string;
};

export const services: Service[] = [
  {
    slug: "lead-generation",
    number: "01",
    title: "Lead Generation",
    label: "Lead Generation",
    summary:
      "We help businesses identify and connect with potential customers through targeted outreach strategies, audience research, prospect qualification, and lead acquisition programs.",
    description:
      "Finding and engaging potential customers is essential to business growth. Our lead generation solutions are designed to help businesses identify relevant prospects, reach target audiences, qualify interest, and create opportunities for their sales teams.",
    scope: [
      "Audience research",
      "Prospect outreach",
      "Lead qualification",
      "Appointment setting",
      "Campaign support",
    ],
    art: "/images/services/lead-generation.svg",
    artAlt:
      "Illustration of a lead funnel collecting prospect cards and routing qualified leads to a sales team.",
  },
  {
    slug: "marketing-solutions",
    number: "02",
    title: "Marketing Solutions",
    label: "Marketing Solutions",
    summary:
      "We support businesses in planning and executing marketing initiatives that build awareness, communicate value, and attract potential customers across relevant channels.",
    description:
      "Our marketing support helps businesses communicate their value, strengthen brand awareness, and attract relevant audiences. We work with clients to understand their objectives, target market, and positioning before supporting suitable marketing activities. Solutions can be tailored to the client's industry, audience, and campaign goals.",
    scope: [
      "Objective & audience mapping",
      "Positioning support",
      "Channel planning",
      "Campaign execution support",
      "Tailored by industry",
    ],
    art: "/images/services/marketing-solutions.svg",
    artAlt:
      "Illustration of a megaphone broadcasting layered message rings toward an audience of profile cards.",
  },
  {
    slug: "advertising-solutions",
    number: "03",
    title: "Advertising Solutions",
    label: "Advertising Solutions",
    summary:
      "We help businesses promote their products and services through coordinated advertising strategies, campaign planning, audience targeting, and performance-focused optimization.",
    description:
      "We support advertising initiatives through campaign planning, audience identification, promotional messaging, and performance review. Our goal is to help businesses present their products and services clearly and reach audiences relevant to their objectives. Specific platforms, budgets, creative production, and campaign responsibilities are agreed with each client before launch.",
    scope: [
      "Campaign planning",
      "Audience identification",
      "Promotional messaging",
      "Performance review",
      "Agreed platforms & budgets",
    ],
    art: "/images/services/advertising-solutions.svg",
    artAlt:
      "Illustration of an advertising canvas with a targeting reticle, message panels and a performance arc.",
  },
  {
    slug: "sales-customer-acquisition",
    number: "04",
    title: "Sales & Customer Acquisition",
    label: "Sales & Customer Acquisition",
    summary:
      "We support customer acquisition through structured outreach, prospect engagement, appointment setting, and sales support activities.",
    description:
      "We help businesses create and manage customer acquisition activities through prospect engagement, follow-up processes, appointment setting, and sales support. Our work is aligned with the client's sales process, communication standards, and compliance requirements.",
    scope: [
      "Prospect engagement",
      "Follow-up processes",
      "Appointment setting",
      "Sales support",
      "Aligned to your sales process",
    ],
    art: "/images/services/sales-customer-acquisition.svg",
    artAlt:
      "Illustration of a rising staircase of appointments with a handshake mark and a growing line.",
  },
  {
    slug: "insurance-campaign-support",
    number: "05",
    title: "Insurance Lead Generation & Campaign Support",
    label: "Insurance Campaign Support",
    summary:
      "We provide lead generation and customer engagement support for insurance-related campaigns, including Final Expense and Medicare-focused initiatives, subject to applicable requirements.",
    description:
      "We support insurance-related campaigns through prospect engagement, lead generation, qualification, and customer communication. Our experience includes Final Expense and Medicare-focused campaign workflows.",
    compliance:
      "Any Medicare or insurance marketing activity must be structured and reviewed in accordance with applicable federal, state, carrier, and industry requirements. We do not represent unlicensed personnel as licensed insurance professionals.",
    scope: [
      "Prospect engagement",
      "Lead generation",
      "Lead qualification",
      "Customer communication",
      "Final Expense & Medicare-focused workflows",
    ],
    art: "/images/services/insurance-campaign-support.svg",
    artAlt:
      "Illustration of a protective shield over a policy document with verification seals and connected nodes.",
  },
  {
    slug: "business-process-outsourcing",
    number: "06",
    title: "Business Process Outsourcing",
    label: "Business Process Outsourcing",
    summary:
      "We provide flexible business support services that help organizations manage selected operational activities and focus on their core priorities.",
    description:
      "Our business support solutions help organizations outsource selected tasks and workflows so internal teams can focus on core priorities. Scope, staffing, systems, service levels, and reporting are defined according to each project.",
    scope: [
      "Selected tasks & workflows",
      "Defined scope & staffing",
      "Service levels",
      "Reporting",
      "Flexible engagement",
    ],
    art: "/images/services/business-process-outsourcing.svg",
    artAlt:
      "Illustration of interlocking gears and workflow lanes representing outsourced business processes.",
  },
  {
    slug: "customer-engagement-support",
    number: "07",
    title: "Customer Engagement & Support",
    label: "Customer Engagement & Support",
    summary:
      "We help businesses manage customer inquiries, follow-ups, and ongoing communication through organized customer engagement processes.",
    description:
      "We help businesses maintain organized communication with their customers through inquiry handling, follow-ups, information sharing, and support workflows. Processes are designed around the client's service standards and privacy requirements.",
    scope: [
      "Inquiry handling",
      "Follow-ups",
      "Information sharing",
      "Support workflows",
      "Privacy-aware processes",
    ],
    art: "/images/services/customer-engagement-support.svg",
    artAlt:
      "Illustration of conversation bubbles linked in an organised loop with follow-up markers.",
  },
];
