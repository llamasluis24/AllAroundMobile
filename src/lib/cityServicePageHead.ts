import type { CityServicePageConfig } from "@/data/cityServicePageTypes";
import { absoluteUrl } from "@/lib/siteOrigin";
import { buildCityServicePageJsonLd } from "@/lib/cityServiceJsonLd";
import { safeJsonLdStringify } from "@/lib/safeJsonLd";

/** Shared head + JSON-LD for any city–service landing page (used by the dynamic route). */
export function cityServicePageHead(page: CityServicePageConfig) {
  const canonicalPath = `/services/${page.serviceSlug}/${page.citySlug}`;
  const canonical = absoluteUrl(canonicalPath);
  return {
    meta: [
      { title: page.metaTitle },
      { name: "description", content: page.metaDescription },
      { property: "og:title", content: page.metaTitle },
      { property: "og:description", content: page.metaDescription },
    ],
    links: [{ rel: "canonical", href: canonical }],
    scripts: [
      {
        type: "application/ld+json",
        children: safeJsonLdStringify(buildCityServicePageJsonLd(page)),
      },
    ],
  };
}
