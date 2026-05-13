/**
 * Local SEO city hub pages: `/locations/:citySlug`
 * Parent hubs linking to all city–service URLs for that city.
 */

export type CityHubNearby = {
  cityName: string;
  citySlug: string;
};

/** One row in the “services in this city” grid (URLs built per city slug). */
export type CityHubServiceLine = {
  serviceSlug: string;
  title: string;
  description: string;
};

export type CityHubWhyItem = {
  title: string;
  description: string;
};

export type CityHubFaqItem = {
  question: string;
  answer: string;
};

export type CityHubPageConfig = {
  cityName: string;
  citySlug: string;
  state: string;
  metaTitle: string;
  metaDescription: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSupporting: string;
  localIntro: string;
  nearbyCities: CityHubNearby[];
  whyChooseHeading: string;
  whyChooseItems: CityHubWhyItem[];
  commonIssuesHeading: string;
  commonIssuesParagraphs: string[];
  faqSectionHeading: string;
  faqs: CityHubFaqItem[];
  finalCtaHeadline: string;
  finalCtaSupporting: string;
};

export type CityHubPageModel = CityHubPageConfig & {
  serviceLinks: Array<CityHubServiceLine & { href: string }>;
};

/** Nine service lines — order matches main service pillars + city–service registry slugs. */
export const HUB_SERVICE_LINES: readonly CityHubServiceLine[] = [
  {
    serviceSlug: "mobile-home-leveling",
    title: "Mobile Home Leveling",
    description:
      "Releveling, pier and support adjustments, and honest crawlspace-informed recommendations when floors or doors tell a story.",
  },
  {
    serviceSlug: "foundation-repair",
    title: "Foundation Repair",
    description:
      "Support work sized for manufactured loads — pier lines, twisting, and bearing issues inspected before major commitments.",
  },
  {
    serviceSlug: "mobile-home-skirting",
    title: "Skirting Installation & Repair",
    description:
      "Airflow, access, and protection around the perimeter — critical for moisture balance and code-sensible curb presentation.",
  },
  {
    serviceSlug: "awnings",
    title: "Awnings",
    description:
      "Shade and weather protection that plays nice with manufactured wall lines, anchors, and realistic wind loads.",
  },
  {
    serviceSlug: "pads-and-supports",
    title: "Pads & Supports",
    description:
      "Concrete pads, pier stacks, and support paths that actually bear the home — not guesses from the driveway.",
  },
  {
    serviceSlug: "ground-vapor-barrier",
    title: "Ground Vapor Barrier",
    description:
      "Crawlspace moisture discipline: ground cover strategy and staging with ventilation and skirting in mind.",
  },
  {
    serviceSlug: "general-mobile-home-repairs",
    title: "General Mobile Home Repairs",
    description:
      "Interior symptoms tied back to manufactured construction — marriage lines, chassis flex, and when to look below.",
  },
  {
    serviceSlug: "foundation-certifications",
    title: "Foundation Certifications",
    description:
      "Documentation and field review when lenders, insurers, or buyers need defensible foundation or tie-down clarity.",
  },
  {
    serviceSlug: "pre-purchase-inspections",
    title: "Pre-Purchase Inspections",
    description:
      "Buyer-side manufactured home inspections with crawl access prioritized — before surprises become closing leverage.",
  },
] as const;

const WHY_CHOOSE_DEFAULTS: CityHubWhyItem[] = [
  {
    title: "Local field experience",
    description:
      "We work weekly in Riverside County and the Inland Empire — the same heat, wind, and moisture swings your manufactured home sees.",
  },
  {
    title: "Manufactured-home-specific",
    description:
      "Marriage lines, chassis behavior, and pier geometry are not site-built defaults. Our recommendations assume factory construction.",
  },
  {
    title: "Crawlspace-first honesty",
    description:
      "When floors, odors, leveling, or support questions need under-home verification, we say so early — with photos you can follow.",
  },
  {
    title: "Inspection-minded sequencing",
    description:
      "Big quotes without seeing load are avoided. We stage work so corrective steps match what the structure is actually doing.",
  },
  {
    title: "Southern California coverage",
    description:
      "County lines do not change how manufactured homes move. We route teams across the region without diluting crawl discipline.",
  },
];

const NEIGHBORS: Record<string, CityHubNearby[]> = {
  "murrieta-ca": [
    { cityName: "Temecula", citySlug: "temecula-ca" },
    { cityName: "Menifee", citySlug: "menifee-ca" },
    { cityName: "Wildomar", citySlug: "wildomar-ca" },
    { cityName: "Lake Elsinore", citySlug: "lake-elsinore-ca" },
    { cityName: "Sun City", citySlug: "sun-city-ca" },
  ],
  "temecula-ca": [
    { cityName: "Murrieta", citySlug: "murrieta-ca" },
    { cityName: "Menifee", citySlug: "menifee-ca" },
    { cityName: "Wildomar", citySlug: "wildomar-ca" },
    { cityName: "Lake Elsinore", citySlug: "lake-elsinore-ca" },
  ],
  "menifee-ca": [
    { cityName: "Murrieta", citySlug: "murrieta-ca" },
    { cityName: "Sun City", citySlug: "sun-city-ca" },
    { cityName: "Perris", citySlug: "perris-ca" },
    { cityName: "Wildomar", citySlug: "wildomar-ca" },
    { cityName: "Hemet", citySlug: "hemet-ca" },
  ],
  "wildomar-ca": [
    { cityName: "Murrieta", citySlug: "murrieta-ca" },
    { cityName: "Lake Elsinore", citySlug: "lake-elsinore-ca" },
    { cityName: "Menifee", citySlug: "menifee-ca" },
    { cityName: "Temecula", citySlug: "temecula-ca" },
  ],
  "lake-elsinore-ca": [
    { cityName: "Wildomar", citySlug: "wildomar-ca" },
    { cityName: "Murrieta", citySlug: "murrieta-ca" },
    { cityName: "Canyon Lake", citySlug: "canyon-lake-ca" },
    { cityName: "Menifee", citySlug: "menifee-ca" },
  ],
  "hemet-ca": [
    { cityName: "Menifee", citySlug: "menifee-ca" },
    { cityName: "Perris", citySlug: "perris-ca" },
    { cityName: "Sun City", citySlug: "sun-city-ca" },
    { cityName: "Winchester", citySlug: "winchester-ca" },
  ],
  "sun-city-ca": [
    { cityName: "Menifee", citySlug: "menifee-ca" },
    { cityName: "Murrieta", citySlug: "murrieta-ca" },
    { cityName: "Hemet", citySlug: "hemet-ca" },
    { cityName: "Perris", citySlug: "perris-ca" },
  ],
  "perris-ca": [
    { cityName: "Menifee", citySlug: "menifee-ca" },
    { cityName: "Lake Elsinore", citySlug: "lake-elsinore-ca" },
    { cityName: "Sun City", citySlug: "sun-city-ca" },
    { cityName: "Hemet", citySlug: "hemet-ca" },
  ],
  "canyon-lake-ca": [
    { cityName: "Lake Elsinore", citySlug: "lake-elsinore-ca" },
    { cityName: "Murrieta", citySlug: "murrieta-ca" },
    { cityName: "Menifee", citySlug: "menifee-ca" },
    { cityName: "Wildomar", citySlug: "wildomar-ca" },
  ],
  "winchester-ca": [
    { cityName: "Hemet", citySlug: "hemet-ca" },
    { cityName: "Menifee", citySlug: "menifee-ca" },
    { cityName: "Murrieta", citySlug: "murrieta-ca" },
    { cityName: "Temecula", citySlug: "temecula-ca" },
  ],
};

type HubSeed = {
  citySlug: string;
  cityName: string;
  angle: string;
  metaDescription: string;
};

const HUB_SEEDS: HubSeed[] = [
  {
    citySlug: "murrieta-ca",
    cityName: "Murrieta",
    angle:
      "Murrieta’s inland pattern — dry summers, winter moisture spells, and steady inland wind — keeps manufactured homes moving on their piers.",
    metaDescription:
      "Murrieta manufactured home services: leveling, foundation repair, skirting, vapor barrier, inspections, certifications, awnings, and pads — with crawl-informed estimates from All Around Mobile Home Services.",
  },
  {
    citySlug: "temecula-ca",
    cityName: "Temecula",
    angle:
      "Temecula homes split time between wine-country heat and winter rainfall; marriage lines and perimeter skirting often show it first.",
    metaDescription:
      "Temecula mobile home services covering leveling, foundation and support work, skirting, moisture management, repairs, certifications, and buyer inspections.",
  },
  {
    citySlug: "menifee-ca",
    cityName: "Menifee",
    angle:
      "Menifee’s mix of established parks and newer placements rewards teams that read both aging systems and fresh stabilizer setups.",
    metaDescription:
      "Menifee manufactured home specialists for leveling, pier and pad paths, skirting, vapor barrier, general repairs, certifications, and pre-purchase inspections.",
  },
  {
    citySlug: "wildomar-ca",
    cityName: "Wildomar",
    angle:
      "Wildomar’s hillside pockets and exposure add twist and wind cases — good reasons to verify support before cosmetic fixes.",
    metaDescription:
      "Wildomar mobile home services: structural leveling and foundation support, skirting, ground cover, repairs, awnings, inspections, and certifications.",
  },
  {
    citySlug: "lake-elsinore-ca",
    cityName: "Lake Elsinore",
    angle:
      "Lake breeze, summer heat, and seasonal moisture around the water influence crawl conditions — vapor and skirting matter here.",
    metaDescription:
      "Lake Elsinore manufactured home leveling, foundation repair, skirting, vapor barrier, pads & supports, repairs, inspections, and certifications.",
  },
  {
    citySlug: "hemet-ca",
    cityName: "Hemet",
    angle:
      "Hemet’s summer intensity and winter rains stress older marriage-line homes — symptoms often trace to supports, not just trim.",
    metaDescription:
      "Hemet mobile home leveling, foundation and pad work, skirting, vapor management, general repairs, certifications, and pre-purchase inspections.",
  },
  {
    citySlug: "sun-city-ca",
    cityName: "Sun City",
    angle:
      "Sun City’s mature manufactured housing stock needs disciplined crawl looks — soft floors and doors are data, not nuisances.",
    metaDescription:
      "Sun City manufactured home services: leveling, supports, skirting, moisture control, general repairs, certifications, and buyer inspections.",
  },
  {
    citySlug: "perris-ca",
    cityName: "Perris",
    angle:
      "Perris wind exposure and inland bake reward vapor-aware crews and pier geometry that respects manufactured chassis behavior.",
    metaDescription:
      "Perris mobile home leveling, foundation repair, skirting, pads, vapor barrier, repairs, awnings, certifications, and pre-purchase inspections.",
  },
  {
    citySlug: "canyon-lake-ca",
    cityName: "Canyon Lake",
    angle:
      "Tight community layouts and lake-adjacent microclimates make perimeter and crawl discipline a priority for long-term comfort.",
    metaDescription:
      "Canyon Lake manufactured home services — leveling, foundation support, skirting, vapor barrier, repairs, inspections, and certifications.",
  },
  {
    citySlug: "winchester-ca",
    cityName: "Winchester",
    angle:
      "Winchester’s rural-inland swings show up in door alignment and marriage-line chatter — we verify supports before masking symptoms.",
    metaDescription:
      "Winchester mobile home leveling, foundation and pad paths, skirting, vapor control, general repairs, certifications, and inspections.",
  },
];

function faqsForCity(cityName: string): CityHubFaqItem[] {
  return [
    {
      question: `Do you service manufactured homes throughout ${cityName}?`,
      answer: `Yes — we maintain active routes in ${cityName} and nearby communities. If your address sits just outside city limits, we still schedule when the job fits manufactured construction and crawl access.`,
    },
    {
      question: "Will you actually enter the crawlspace when it matters?",
      answer:
        "When floors, odors, leveling, or support questions require it, we plan under-home verification and show what we find. We do not quote major structural work blind.",
    },
    {
      question: "Can you help with lender or insurance foundation paperwork?",
      answer:
        "Our foundation certification visits are built for documentation requests — we align field notes with what third parties typically need to see.",
    },
    {
      question: "How fast can we get on the schedule?",
      answer:
        "Most weeks include inspection and smaller stabilization openings. After your call we route the next realistic slot for your address and service line.",
    },
  ];
}

function buildConfig(seed: HubSeed): CityHubPageConfig {
  const { cityName, citySlug, angle, metaDescription } = seed;
  return {
    cityName,
    citySlug,
    state: "CA",
    metaTitle: `Mobile Home Services in ${cityName}, CA | All Around Mobile Home Services`,
    metaDescription,
    heroEyebrow: `${cityName}, CA`,
    heroHeadline: `Mobile Home Services in ${cityName}, CA`,
    heroSupporting: angle,
    localIntro: `${angle} All Around Mobile Home Services keeps manufactured homeowners in ${cityName} out of guesswork: we connect interior symptoms to crawl realities, stage vapor and skirting honestly, and only recommend structural spend when geometry and photos justify it. Use this hub to jump straight into the local service page you need — leveling, foundation repair, skirting, awnings, supports, vapor barrier, general repairs, certifications, or a pre-purchase inspection routed for manufactured homes.`,
    nearbyCities: NEIGHBORS[citySlug] ?? [],
    whyChooseHeading: `Why ${cityName} Homeowners Choose Us`,
    whyChooseItems: WHY_CHOOSE_DEFAULTS,
    commonIssuesHeading: `Common Manufactured Home Issues Around ${cityName}`,
    commonIssuesParagraphs: [
      `In ${cityName}, manufactured homes often telegraph stress through soft hall spans, sticky doors, or trim that re-opens after a season. Those signs frequently tie back to pier lines, pad bearing, moisture under the home, or marriage-line movement — not a fresh coat of paint upstairs.`,
      `Skipping the crawl look can mean paying twice: once for interior patches and again when the real issue remains on the chassis. We treat symptoms as a map — and we walk ${cityName} homeowners through what belongs in a crawl inspection, what can be staged, and what is reasonable to monitor.`,
    ],
    faqSectionHeading: `${cityName} Mobile Home Service FAQs`,
    faqs: faqsForCity(cityName),
    finalCtaHeadline: `Ready to Talk About Your ${cityName} Manufactured Home?`,
    finalCtaSupporting:
      "Schedule an inspection or call — we answer honestly, photograph what we access, and sequence work that matches what your home is doing.",
  };
}

const CITY_HUB_REGISTRY: Record<string, CityHubPageConfig> = Object.fromEntries(
  HUB_SEEDS.map((s) => [s.citySlug, buildConfig(s)]),
);

/** Canonical order for sitemaps, service-area grids, and audits. */
export const CITY_HUB_SLUG_ORDER = HUB_SEEDS.map((s) => s.citySlug);

export function getCityHubPage(citySlug: string): CityHubPageModel | undefined {
  const base = CITY_HUB_REGISTRY[citySlug];
  if (!base) return undefined;
  return {
    ...base,
    serviceLinks: HUB_SERVICE_LINES.map((line) => ({
      ...line,
      href: `/services/${line.serviceSlug}/${citySlug}`,
    })),
  };
}
