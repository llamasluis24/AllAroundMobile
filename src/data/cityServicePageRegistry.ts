import type { CityServicePageConfig } from "@/data/cityServicePageTypes";
import { mobileHomeLevelingCityPages } from "@/data/cityServicePages/mobile-home-leveling.cities";
import { mobileHomeSkirtingCityPages } from "@/data/cityServicePages/mobile-home-skirting.cities";
import { foundationRepairCityPages } from "@/data/cityServicePages/foundation-repair.cities";
import { padsAndSupportsCityPages } from "@/data/cityServicePages/pads-and-supports.cities";
import { groundVaporBarrierCityPages } from "@/data/cityServicePages/ground-vapor-barrier.cities";
import { foundationCertificationsCityPages } from "@/data/cityServicePages/foundation-certifications.cities";
import { prePurchaseInspectionsCityPages } from "@/data/cityServicePages/pre-purchase-inspections.cities";
import { generalMobileHomeRepairsCityPages } from "@/data/cityServicePages/general-mobile-home-repairs.cities";
import { awningsCityPages } from "@/data/cityServicePages/awnings.cities";

/**
 * ============================================================================
 * City–service local SEO registry
 * ============================================================================
 * Keys MUST be `${serviceSlug}/${citySlug}` to match `/services/:serviceSlug/:citySlug`.
 *
 * Add a new service line later (e.g. skirting):
 * 1. Create `cityServicePages/skirting.cities.ts` with configs + array export.
 * 2. Merge that array into `allCityServicePageConfigs` below (or build the map in a loop).
 *
 * See: `src/data/city-service-pages/README.md` for full workflow.
 * ============================================================================
 */

const allCityServicePageConfigs: CityServicePageConfig[] = [
  ...mobileHomeLevelingCityPages,
  ...mobileHomeSkirtingCityPages,
  ...foundationRepairCityPages,
  ...padsAndSupportsCityPages,
  ...groundVaporBarrierCityPages,
  ...foundationCertificationsCityPages,
  ...prePurchaseInspectionsCityPages,
  ...generalMobileHomeRepairsCityPages,
  ...awningsCityPages,
];

export const cityServicePageRegistry: Record<string, CityServicePageConfig> = Object.fromEntries(
  allCityServicePageConfigs.map((page) => [`${page.serviceSlug}/${page.citySlug}`, page]),
) as Record<string, CityServicePageConfig>;

export function getCityServicePageConfig(
  serviceSlug: string,
  citySlug: string,
): CityServicePageConfig | undefined {
  return cityServicePageRegistry[`${serviceSlug}/${citySlug}`];
}

/** Exports for sitemaps, audits, or future generators. */
export function getAllCityServicePageConfigs(): CityServicePageConfig[] {
  return allCityServicePageConfigs;
}
