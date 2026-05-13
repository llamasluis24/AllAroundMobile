import { getAllCityServicePageConfigs } from "@/data/cityServicePageRegistry";
import { CITY_HUB_SLUG_ORDER, getCityHubPage } from "@/data/cityHubPages";

export type SeoUrlType = "main_service" | "city_service" | "city_hub" | "static";

export type SeoUrlInventoryEntry = {
  /** Site path beginning with `/` */
  url: string;
  type: SeoUrlType;
  /** Registry / dynamic service slug (e.g. `pads-and-supports`), when applicable */
  serviceSlug?: string;
  citySlug?: string;
  cityName?: string;
  serviceName?: string;
  /** Main service page path when this row is a city_service and differs from `serviceSlug` URL segment */
  primaryServicePagePath?: string;
};

function byCityOrder(a: { citySlug: string }, b: { citySlug: string }): number {
  const ia = CITY_HUB_SLUG_ORDER.indexOf(a.citySlug);
  const ib = CITY_HUB_SLUG_ORDER.indexOf(b.citySlug);
  const sa = ia === -1 ? 999 : ia;
  const sb = ib === -1 ? 999 : ib;
  if (sa !== sb) return sa - sb;
  return a.citySlug.localeCompare(b.citySlug);
}

function byServiceSlug(a: { serviceSlug: string }, b: { serviceSlug: string }): number {
  return a.serviceSlug.localeCompare(b.serviceSlug);
}

/** One representative config per main service hub URL (from city–service registry). */
export function getMainServicePageInventory(): SeoUrlInventoryEntry[] {
  const configs = getAllCityServicePageConfigs();
  const byPrimary = new Map<string, (typeof configs)[0]>();
  for (const c of configs) {
    if (!byPrimary.has(c.primaryServicePageUrl)) {
      byPrimary.set(c.primaryServicePageUrl, c);
    }
  }
  return [...byPrimary.entries()]
    .sort(([pathA], [pathB]) => pathA.localeCompare(pathB))
    .map(([path, c]) => ({
      url: path,
      type: "main_service" as const,
      serviceSlug: c.serviceSlug,
      serviceName: c.serviceName,
      primaryServicePagePath: path,
    }));
}

export function getCityServicePageInventory(): SeoUrlInventoryEntry[] {
  return getAllCityServicePageConfigs()
    .map((c) => ({
      url: `/services/${c.serviceSlug}/${c.citySlug}`,
      type: "city_service" as const,
      serviceSlug: c.serviceSlug,
      citySlug: c.citySlug,
      cityName: c.cityName,
      serviceName: c.serviceName,
      primaryServicePagePath: c.primaryServicePageUrl,
    }))
    .sort((a, b) => {
      const svc = byServiceSlug(a, b);
      if (svc !== 0) return svc;
      return byCityOrder(a, b);
    });
}

export function getCityHubPageInventory(): SeoUrlInventoryEntry[] {
  return CITY_HUB_SLUG_ORDER.map((citySlug) => {
    const hub = getCityHubPage(citySlug);
    if (!hub) {
      throw new Error(`Missing city hub config for slug: ${citySlug}`);
    }
    return {
      url: `/locations/${citySlug}`,
      type: "city_hub" as const,
      citySlug: hub.citySlug,
      cityName: hub.cityName,
    };
  });
}

/** Core marketing / indexable static routes (extend as new top-level pages ship). */
export function getStaticPageInventory(): SeoUrlInventoryEntry[] {
  return [
    { url: "/", type: "static" },
    { url: "/about", type: "static" },
    { url: "/contact", type: "static" },
    { url: "/services", type: "static" },
    { url: "/inspections", type: "static" },
  ];
}

export function getFullSeoUrlInventory(): SeoUrlInventoryEntry[] {
  return [
    ...getStaticPageInventory(),
    ...getMainServicePageInventory(),
    ...getCityHubPageInventory(),
    ...getCityServicePageInventory(),
  ];
}
