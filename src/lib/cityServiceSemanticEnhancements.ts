import type { CityServicePageConfig } from "@/data/cityServicePageTypes";

/** Extra localized paragraph after intro — scales for every city–service config. */
export function cityServiceIntroSemanticClose(page: CityServicePageConfig): string {
  const neighbor = (page.nearbyCities ?? [])[0]?.label;
  const neighborClause = neighbor
    ? ` Neighbors in ${neighbor} often describe the same symptoms before we crawl the space in ${page.cityName}.`
    : "";
  return `Manufactured homes around ${page.cityName} respond to inland heat and seasonal moisture like anywhere else in Southern California — symptoms often show up upstairs while the crawlspace carries the clearer signal. We keep ${(page.serviceName ?? "").toLowerCase()} guidance practical for ${page.cityName}, ${page.state}: what belongs in a crawl look, what can wait, and what homeowner language actually matches the photos.${neighborClause}`;
}

/** Lead sentence under “Why choose” heading. */
export function cityServiceWhyChooseSemanticLead(page: CityServicePageConfig): string {
  return `${page.cityName} homeowners deserve crawlspace-first honesty — especially when ${(page.serviceName ?? "").toLowerCase()} spend is on the table. The points below are how we approach manufactured homes in this community without generic contractor defaults.`;
}

/** Natural extension for nearby section lead copy. */
export function cityServiceNearbySemanticAddon(page: CityServicePageConfig): string {
  const nearby = page.nearbyCities ?? [];
  if (nearby.length === 0) return "";
  const labels = nearby
    .slice(0, 3)
    .map((c) => c.label)
    .join(", ");
  return ` ${page.cityName} sits on the same regional routes as ${labels}${nearby.length > 3 ? ", and more" : ""} — comparing local pages can save a phone call when you are deciding which neighborhood context fits best.`;
}

/** Reinforcing line appended to final CTA supporting copy. */
export function cityServiceFinalCtaSemanticLine(page: CityServicePageConfig): string {
  return ` If you are in ${page.cityName}, tell us what you are seeing and we will confirm whether a crawl visit should lead the plan for ${(page.serviceName ?? "").toLowerCase()}.`;
}

/**
 * Light FAQ answer enrichment — skips when the answer already names the city;
 * varies wording slightly by index to avoid robotic repetition.
 */
export function enrichCityServiceFaqAnswer(
  answer: string,
  page: CityServicePageConfig,
  index: number,
): string {
  const city = page.cityName ?? "";
  if (!answer || answer.includes(city)) return answer;
  if (index > 2) return answer;

  const tails = [
    ` That context matters for ${city} manufactured homes when symptoms could trace to supports or perimeter balance.`,
    ` We route similar questions for ${city}, ${page.state} homeowners with the same crawl-first standard.`,
  ];
  const tail = tails[index % tails.length];
  if (answer.endsWith(".") || answer.endsWith("!") || answer.endsWith("?")) {
    return `${answer}${tail}`;
  }
  return `${answer}.${tail}`;
}
