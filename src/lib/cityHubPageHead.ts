import { PHONE } from "@/components/site/Header";
import type { CityHubPageModel } from "@/data/cityHubPages";
import { absoluteUrl } from "@/lib/siteOrigin";
import { safeJsonLdStringify } from "@/lib/safeJsonLd";

export function cityHubPageHead(hub: CityHubPageModel) {
  const canonical = absoluteUrl(`/locations/${hub.citySlug}`);
  const itemListElements = hub.serviceLinks.map((link, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: link.title,
    item: absoluteUrl(link.href),
  }));

  return {
    meta: [
      { title: hub.metaTitle },
      { name: "description", content: hub.metaDescription },
      { property: "og:title", content: hub.metaTitle },
      { property: "og:description", content: hub.metaDescription },
    ],
    links: [{ rel: "canonical", href: canonical }],
    scripts: [
      {
        type: "application/ld+json",
        children: safeJsonLdStringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${canonical}#webpage`,
              name: hub.heroHeadline,
              description: hub.metaDescription,
              url: canonical,
            },
            {
              "@type": "ItemList",
              "@id": `${canonical}#services`,
              name: `Manufactured home services in ${hub.cityName}, ${hub.state}`,
              itemListElement: itemListElements,
            },
            {
              "@type": "LocalBusiness",
              name: "All Around Mobile Home Services",
              telephone: PHONE,
              areaServed: {
                "@type": "City",
                name: `${hub.cityName}, ${hub.state}`,
              },
            },
          ],
        }),
      },
    ],
  };
}
