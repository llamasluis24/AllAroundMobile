import { PHONE } from "@/components/site/Header";
import { SITE_EMAIL } from "@/lib/siteContact";
import { absoluteUrl } from "@/lib/siteOrigin";
import type { CityServicePageConfig } from "@/data/cityServicePageTypes";
import { enrichCityServiceFaqAnswer } from "@/lib/cityServiceSemanticEnhancements";

const BUSINESS_NAME = "All Around Mobile Home Services";

function breadcrumbAbsoluteHref(href: string | undefined): string | undefined {
  if (!href) return undefined;
  if (href.startsWith("http")) return href;
  return absoluteUrl(href);
}

function str(v: unknown, fallback = ""): string {
  if (v == null) return fallback;
  const s = String(v).trim();
  return s || fallback;
}

/** JSON-LD for city–service pages: @graph with LocalBusiness, Service, FAQPage, BreadcrumbList. */
export function buildCityServicePageJsonLd(page: CityServicePageConfig): Record<string, unknown> {
  const siteOrigin = absoluteUrl("/");
  const citySlug = str(page.citySlug);
  const serviceSlug = str(page.serviceSlug);
  const canonical = absoluteUrl(`/services/${serviceSlug}/${citySlug}`);
  const businessId = `${siteOrigin}#local-business`;

  const cityName = str(page.cityName);
  const state = str(page.state);
  const serviceName = str(page.serviceName);
  const headline = str(page.headline);
  const metaDescription = str(page.metaDescription);

  const breadcrumbs = Array.isArray(page.breadcrumbs) ? page.breadcrumbs : [];
  const faqs = Array.isArray(page.faqs) ? page.faqs : [];

  const breadcrumbItems = breadcrumbs.map((crumb, i) => {
    const itemUrl = breadcrumbAbsoluteHref(crumb?.href) ?? canonical;
    return {
      "@type": "ListItem",
      position: i + 1,
      name: str(crumb?.label, "Page"),
      item: itemUrl,
    };
  });

  const faqMainEntity = faqs.map((f, i) => ({
    "@type": "Question",
    name: str(f?.question, "Question"),
    acceptedAnswer: {
      "@type": "Answer",
      text: enrichCityServiceFaqAnswer(str(f?.answer), page, i),
    },
  }));

  const regionName = state === "CA" ? "California" : state || "California";

  const placeLabel = [cityName, state].filter(Boolean).join(", ") || "Service area";

  const localBusiness: Record<string, unknown> = {
    "@type": "LocalBusiness",
    "@id": businessId,
    name: BUSINESS_NAME,
    telephone: PHONE,
    email: SITE_EMAIL,
    url: siteOrigin,
    serviceType: serviceName,
    areaServed: [
      {
        "@type": "City",
        name: placeLabel,
      },
      {
        "@type": "State",
        name: regionName,
      },
    ],
    serviceArea: {
      "@type": "Place",
      name: placeLabel,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: cityName,
      addressRegion: state,
      addressCountry: "US",
    },
  };

  const service: Record<string, unknown> = {
    "@type": "Service",
    "@id": `${canonical}#service`,
    name: headline,
    alternateName: `${serviceName} in ${cityName}, ${state}`,
    serviceType: serviceName,
    url: canonical,
    description: metaDescription,
    provider: { "@id": businessId },
    areaServed: {
      "@type": "City",
      name: placeLabel,
    },
    audience: {
      "@type": "PeopleAudience",
      audienceType: "Manufactured and mobile homeowners",
    },
  };

  const faqPage: Record<string, unknown> = {
    "@type": "FAQPage",
    "@id": `${canonical}#faq`,
    isPartOf: { "@id": canonical },
    mainEntity: faqMainEntity,
  };

  const breadcrumbsLd: Record<string, unknown> = {
    "@type": "BreadcrumbList",
    "@id": `${canonical}#breadcrumb`,
    itemListElement: breadcrumbItems,
  };

  return {
    "@context": "https://schema.org",
    "@graph": [localBusiness, service, faqPage, breadcrumbsLd],
  };
}
