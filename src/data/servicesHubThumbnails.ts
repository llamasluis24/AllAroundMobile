import type { SERVICES_HUB_THUMBNAIL_IDS } from "@/data/servicesHubPageContent";
import heroLeveling from "@/assets/work-leveling.jpg";
import heroFoundation from "@/assets/work-foundation.jpg";
import heroSkirting from "@/assets/skirting-hero-showcase.png";
import heroAwnings from "@/assets/awning-hero-new.png";
import heroPads from "@/assets/pads-user-01.png";
import heroVapor from "@/assets/vapor-hero-encapsulated-crawlspace.png";
import heroGeneral from "@/assets/general-repair-user-01.png";
import heroCert from "@/assets/foundation-certification-hero.jpg";
import heroInspection from "@/assets/hero-inspection.jpg";
import photoUnderhome from "@/assets/work-underhome.jpg";

/** Thumbnails for service cards on the master `/services` hub. */
export const servicesHubThumbnails: Record<keyof typeof SERVICES_HUB_THUMBNAIL_IDS, string> = {
  "mobile-home-leveling": heroLeveling,
  "foundation-repair": heroFoundation,
  skirting: heroSkirting,
  awnings: heroAwnings,
  "pads-support": heroPads,
  "ground-vapor-barrier": heroVapor,
  "general-repairs": heroGeneral,
  "foundation-certifications": heroCert,
  "pre-purchase-inspections": heroInspection,
};

/** Large photo for “why specialized” section. */
export const servicesHubSpecializedPhoto = photoUnderhome;
