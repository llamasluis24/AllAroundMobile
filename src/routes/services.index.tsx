import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, CTASection } from "./services";
import { ServicesHubIntroSection } from "@/components/services-hub/ServicesHubIntroSection";
import { ServicesHubGridSection } from "@/components/services-hub/ServicesHubGridSection";
import { ServicesHubSpecializedSection } from "@/components/services-hub/ServicesHubSpecializedSection";
import { ServicesHubProblemsSection } from "@/components/services-hub/ServicesHubProblemsSection";
import { ServicesHubRegionSection } from "@/components/services-hub/ServicesHubRegionSection";
import { ServicesHubWhyChooseSection } from "@/components/services-hub/ServicesHubWhyChooseSection";
import { ServicesHubFaqSection } from "@/components/services-hub/ServicesHubFaqSection";
import {
  servicesHubIntro,
  servicesHubServiceLines,
  servicesHubSpecialized,
  servicesHubProblems,
  servicesHubRegionCities,
  servicesHubWhyChoose,
  servicesHubFaqs,
  servicesHubFinalCta,
} from "@/data/servicesHubPageContent";
import { servicesHubFaqPageJsonLd } from "@/lib/servicesHubFaqSchema";
import { absoluteUrl } from "@/lib/siteOrigin";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      {
        title: "Mobile Home Services | Leveling, Foundation, Skirting, Inspections & More",
      },
      {
        name: "description",
        content:
          "Manufactured home specialists in Southern California: leveling, foundation repair, skirting, vapor barrier, awnings, pads & supports, general repairs, certifications, and pre-purchase inspections — with crawlspace-informed evaluations and local city hubs.",
      },
      {
        property: "og:title",
        content: "Mobile Home Services Built for Manufactured Homes",
      },
      {
        property: "og:description",
        content:
          "Nine service lines with honest crawl-first judgment — serving Murrieta, Temecula, Menifee, and communities across Southern California.",
      },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/services") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(servicesHubFaqPageJsonLd(servicesHubFaqs)),
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Specialized Mobile Home Services"
        subtitle="Everything we do is built around manufactured homes — leveling, supports, moisture, skirting, certifications, and inspections with crawlspace context when it matters."
      />
      <ServicesHubIntroSection content={servicesHubIntro} />
      <ServicesHubGridSection services={servicesHubServiceLines} />
      <ServicesHubSpecializedSection content={servicesHubSpecialized} />
      <ServicesHubProblemsSection cards={servicesHubProblems} />
      <ServicesHubRegionSection cities={servicesHubRegionCities} />
      <ServicesHubWhyChooseSection cards={servicesHubWhyChoose} />
      <ServicesHubFaqSection faqs={servicesHubFaqs} />
      <CTASection
        headline={servicesHubFinalCta.headline}
        subtitle={servicesHubFinalCta.supporting}
      />
    </>
  );
}
