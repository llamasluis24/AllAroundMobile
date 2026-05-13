import type { ServicesHubFaqItem } from "@/data/servicesHubPageContent";

/** JSON-LD for FAQ rich results (https://schema.org/FAQPage). */
export function servicesHubFaqPageJsonLd(faqs: ServicesHubFaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}
