import type { LucideIcon } from "lucide-react";

/** One FAQ item for local city–service pages (unique copy per page). */
export type CityServiceFaqItem = {
  question: string;
  answer: string;
};

/** Link to a nearby city variant of the same service (or future hub). */
export type NearbyCityLink = {
  label: string;
  href: string;
};

/** Typical “problem” card: icon + one short line. */
export type CityServiceProblemItem = {
  icon: LucideIcon;
  text: string;
};

/** Benefit / trust point for “Why choose us in [city]”. */
export type CityServiceBenefitItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

/** Trust strip under hero (compact). */
export type CityServiceTrustPoint = {
  label: string;
  icon: LucideIcon;
};

/**
 * Full config for a local SEO city + service landing page.
 * Add a new object per URL (e.g. `/services/{serviceSlug}/{citySlug}`).
 */
export type CityServicePageConfig = {
  cityName: string;
  state: string;
  serviceName: string;
  serviceSlug: string;
  citySlug: string;
  headline: string;
  metaTitle: string;
  metaDescription: string;
  heroEyebrow: string;
  heroSupporting: string;
  heroCaption: string;
  heroImageSrc: string;
  heroImageAlt: string;
  nearbyCities: NearbyCityLink[];
  localIntroHeading: string;
  localIntroParagraphs: [string, string];
  serviceSummary: string;
  whatWeDoIntro: string;
  whatWeDoItems: string[];
  whatWeDoNote: string;
  commonIssuesHeading: string;
  commonIssues: CityServiceProblemItem[];
  whatWeDoHeading: string;
  whyChooseHeading: string;
  whyChooseItems: CityServiceBenefitItem[];
  nearbySectionHeading: string;
  nearbySectionLead: string;
  faqSectionHeading: string;
  faqs: CityServiceFaqItem[];
  finalCtaHeadline: string;
  finalCtaSupporting: string;
  primaryServicePageUrl: string;
  futureCityHubUrl: string;
  trustBarItems: CityServiceTrustPoint[];
  breadcrumbs: { label: string; href?: string }[];
};
