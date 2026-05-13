/**
 * Master content for `/services` — reusable as the base for future localized “general services” hubs.
 */

export type ServicesHubIntroContent = {
  eyebrow: string;
  heading: string;
  paragraphs: [string, string];
  trustBullets: string[];
};

export type ServicesHubServiceLine = {
  id: string;
  title: string;
  description: string;
  bullets: string[];
  /** Key into `SERVICES_HUB_THUMBNAIL_IDS` */
  thumbnailId: keyof typeof SERVICES_HUB_THUMBNAIL_IDS;
  thumbnailAlt: string;
  route: string;
};

export const SERVICES_HUB_THUMBNAIL_IDS = {
  "mobile-home-leveling": true,
  "foundation-repair": true,
  skirting: true,
  awnings: true,
  "pads-support": true,
  "ground-vapor-barrier": true,
  "general-repairs": true,
  "foundation-certifications": true,
  "pre-purchase-inspections": true,
} as const;

export type ServicesHubSpecializedContent = {
  heading: string;
  lead: string;
  bullets: string[];
  imageAlt: string;
};

export type ServicesHubProblemCard = {
  id: string;
  title: string;
  description: string;
};

export type ServicesHubRegionCity = {
  label: string;
  citySlug: string;
};

export type ServicesHubWhyCard = {
  title: string;
  description: string;
};

export type ServicesHubFaqItem = {
  question: string;
  answer: string;
};

export type ServicesHubFinalCtaContent = {
  headline: string;
  supporting: string;
};

export const servicesHubIntro: ServicesHubIntroContent = {
  eyebrow: "Manufactured home expertise",
  heading: "Why Manufactured Homes Need Specialists — Not Generic Contractors",
  paragraphs: [
    "Manufactured homes are engineered systems: chassis, piers, perimeter skirting, vapor control, and marriage lines behave differently than site-built framing. When something feels “off” upstairs — soft halls, sticking trim, a door that won’t stay true — the story often starts under the home with supports, moisture, or geometry that standard remodel thinking misreads.",
    "Our work stays focused on what actually supports your home: crawlspaces, piers, blocking and leveling paths, skirting and airflow, foundation documentation when lenders ask, and moisture discipline that protects long-term structure. We explain what we see, photograph what we access, and sequence repairs so you are not paying twice for the same missed signal.",
  ],
  trustBullets: [
    "Crawlspace-informed evaluations — we connect interior symptoms to under-home causes.",
    "Leveling, pier, and blocking work sized for manufactured loads and real-world inland climate.",
    "Skirting, vapor barrier, and moisture strategies that respect ventilation — not one-size covers.",
    "Foundation certifications and pre-purchase inspections with HUD/FHA/VA documentation context.",
  ],
};

export const servicesHubServiceLines: ServicesHubServiceLine[] = [
  {
    id: "leveling",
    title: "Mobile Home Leveling",
    description:
      "Restore floor plane and door truth with honest diagnosis — hydraulic work only after we understand what the structure is doing.",
    bullets: ["Soft floors", "Sticking doors & windows", "Uneven supports", "Hydraulic leveling"],
    thumbnailId: "mobile-home-leveling",
    thumbnailAlt: "Mobile home leveling and support work beneath a manufactured home",
    route: "/services/mobile-home-leveling",
  },
  {
    id: "foundation",
    title: "Foundation Repair",
    description:
      "Pier replacement, reinforcement, and support correction for manufactured homes — staged with crawl access whenever major spend is on the table.",
    bullets: [
      "Pier replacement",
      "Structural reinforcement",
      "Support correction",
      "Crawlspace stabilization",
    ],
    thumbnailId: "foundation-repair",
    thumbnailAlt: "Foundation and pier repair on a manufactured home site",
    route: "/services/foundation-repair",
  },
  {
    id: "skirting",
    title: "Skirting Installation & Repair",
    description:
      "Perimeter protection, curb appeal, and ventilation-aware skirting repair — critical for moisture balance and code-sensible presentation.",
    bullets: [
      "Vinyl & metal options",
      "Ventilation planning",
      "Weather & pest barriers",
      "Clean installs",
    ],
    thumbnailId: "skirting",
    thumbnailAlt: "Quality skirting installation around a manufactured home perimeter",
    route: "/services/skirting",
  },
  {
    id: "awnings",
    title: "Awnings",
    description:
      "Shade and weather protection sized for manufactured wall attachments, anchors, and realistic wind exposure.",
    bullets: [
      "Entry & patio shade",
      "Window protection",
      "Mounting for factory walls",
      "Repairs & reinforcement",
    ],
    thumbnailId: "awnings",
    thumbnailAlt: "Patio awning providing shade on a manufactured home",
    route: "/services/awnings",
  },
  {
    id: "pads",
    title: "Pads & Supports",
    description:
      "Concrete pads, pier stacks, and shims that actually bear load — not guesses from the curb.",
    bullets: ["Pad assessment", "Pier geometry", "Shim & blocking", "Load-aware corrections"],
    thumbnailId: "pads-support",
    thumbnailAlt: "Concrete pad and pier supports beneath a manufactured home",
    route: "/services/pads-support",
  },
  {
    id: "vapor",
    title: "Ground Vapor Barrier",
    description:
      "Ground-cover strategy and crawl discipline to control moisture, odors, and long-term deterioration under the home.",
    bullets: [
      "Ground liner installs",
      "Seam & pier detail",
      "Encapsulation context",
      "Ventilation pairing",
    ],
    thumbnailId: "ground-vapor-barrier",
    thumbnailAlt: "Crawlspace vapor barrier installation under a manufactured home",
    route: "/services/ground-vapor-barrier",
  },
  {
    id: "general",
    title: "General Mobile Home Repairs",
    description:
      "Interior and exterior repairs interpreted through manufactured construction — marriage lines, chassis flex, and when the crawl matters.",
    bullets: ["Floors & trim", "Door adjustments", "Moisture symptoms", "Practical prioritization"],
    thumbnailId: "general-repairs",
    thumbnailAlt: "Interior repairs and maintenance for a manufactured home",
    route: "/services/general-repairs",
  },
  {
    id: "certifications",
    title: "Foundation Certifications",
    description:
      "Field review and documentation coordination when lenders, insurers, or parks need defensible foundation or tie-down clarity.",
    bullets: [
      "HUD context",
      "FHA/VA alignment",
      "Photo-backed notes",
      "Engineering coordination when needed",
    ],
    thumbnailId: "foundation-certifications",
    thumbnailAlt: "Foundation certification inspection documentation for a manufactured home",
    route: "/services/foundation-certifications",
  },
  {
    id: "inspections",
    title: "Pre-Purchase Inspections",
    description:
      "Buyer-side inspections with crawl priority — know what you are inheriting before close, not after move-in surprises.",
    bullets: [
      "Supports & moisture",
      "Skirting & perimeter",
      "Roof indicators",
      "Written documentation",
    ],
    thumbnailId: "pre-purchase-inspections",
    thumbnailAlt: "Pre-purchase manufactured home inspection with crawlspace access",
    route: "/services/pre-purchase-inspections",
  },
];

export const servicesHubSpecialized: ServicesHubSpecializedContent = {
  heading: "Why Specialized Mobile Home Contractors Matter",
  lead: "A manufactured home is not a smaller site-built house — it is a chassis-supported system with different tolerances, faster seasonal movement in inland California, and support paths that only make sense when someone has been under hundreds of them.",
  bullets: [
    "Engineered as a transportable unit — loads and marriage lines follow factory logic, not stud-by-stud assumptions.",
    "Support systems (piers, pads, blocking) are spaced and loaded for manufactured geometry — not generic post-and-beam habits.",
    "Crawlspace access is often where honest answers live; skipping it can mean elegant interior work built on a shifting story below.",
    "Moisture and skirting ventilation work together — perimeter changes without crawl context can trap damp or starve airflow.",
    "We are comfortable with documentation lanes — HUD/FHA/VA foundation questions and buyer inspections are part of the same specialty.",
  ],
  imageAlt: "Technician evaluating support structure beneath a manufactured home crawlspace",
};

export const servicesHubProblems: ServicesHubProblemCard[] = [
  {
    id: "floors",
    title: "Soft / uneven floors",
    description:
      "Hall sponginess or low spots often trace to pier lines, marriage-line flex, or moisture — not just “old carpet.”",
  },
  {
    id: "moisture",
    title: "Crawlspace moisture",
    description:
      "Musty odors, cupped sheathing clues, or chronic damp signal vapor, drainage, or skirting balance issues worth mapping early.",
  },
  {
    id: "supports",
    title: "Sagging supports",
    description:
      "When stacks tilt, pads crumble, or blocking loses contact, loads reroute in ways interior trim cannot fix alone.",
  },
  {
    id: "skirting",
    title: "Damaged skirting",
    description:
      "Torn or missing perimeter panels hurt airflow planning, pest defense, and curb appeal — and can telegraph moisture patterns.",
  },
  {
    id: "foundation",
    title: "Foundation shifting",
    description:
      "Twist, diagonal cracks in pad edges, or repeating door clusters can mean support movement worth photographing below.",
  },
  {
    id: "doors",
    title: "Door & window alignment",
    description:
      "Seasonal sticking can be benign — or the first readable sign that the chassis and pier line need a structured look.",
  },
];

/** Southern California hub links — order matches marketing list. */
export const servicesHubRegionCities: ServicesHubRegionCity[] = [
  { label: "Murrieta", citySlug: "murrieta-ca" },
  { label: "Temecula", citySlug: "temecula-ca" },
  { label: "Menifee", citySlug: "menifee-ca" },
  { label: "Wildomar", citySlug: "wildomar-ca" },
  { label: "Lake Elsinore", citySlug: "lake-elsinore-ca" },
  { label: "Hemet", citySlug: "hemet-ca" },
  { label: "Sun City", citySlug: "sun-city-ca" },
  { label: "Perris", citySlug: "perris-ca" },
  { label: "Canyon Lake", citySlug: "canyon-lake-ca" },
  { label: "Winchester", citySlug: "winchester-ca" },
];

export const servicesHubWhyChoose: ServicesHubWhyCard[] = [
  {
    title: "Manufactured-home-specific experience",
    description:
      "We spend our weeks under chassis, pier lines, and perimeter systems — not treating your home like a downsized custom build.",
  },
  {
    title: "Crawlspace-first evaluations",
    description:
      "When the symptoms point below, we say so plainly and show what we can verify — not a comfort speech from the driveway.",
  },
  {
    title: "Honest repair recommendations",
    description:
      "Work is staged for what the structure is doing: what belongs now, what should wait, and what is reasonable to monitor.",
  },
  {
    title: "Southern California familiarity",
    description:
      "Inland heat, winter moisture swings, and wind exposure show up the same way in crawlspaces from Riverside County outward.",
  },
  {
    title: "Structural support expertise",
    description:
      "Leveling, pads, piers, and reinforcement decisions are tied to load paths we have seen succeed — and fail — in the field.",
  },
  {
    title: "FHA/VA foundation familiarity",
    description:
      "Certifications and documentation requests are handled with field discipline so third parties get answers they can actually use.",
  },
];

export const servicesHubFaqs: ServicesHubFaqItem[] = [
  {
    question: "What types of mobile home repairs do you handle?",
    answer:
      "We focus on manufactured-home systems: leveling and support work, foundation repair, skirting, vapor barrier, pads and piers, general repairs interpreted with crawl context, certifications, and pre-purchase inspections. If something is outside our lane, we tell you clearly.",
  },
  {
    question: "Do mobile homes need re-leveling?",
    answer:
      "Some do — when pier contact, marriage-line behavior, or seasonal movement creates a floor plane problem or repeated door issues. We confirm with measurement and under-home context instead of selling a package because the home is older.",
  },
  {
    question: "Can crawlspace moisture damage a manufactured home?",
    answer:
      "Yes. Ground moisture, blocked airflow, or failed perimeter discipline can stress wood components, insulation, and air quality. We prioritize vapor strategy and ventilation honesty rather than a quick cosmetic fix upstairs.",
  },
  {
    question: "Do you repair skirting and supports?",
    answer:
      "Yes. Skirting repairs often pair with airflow planning, and support work is sized for manufactured geometry — pads, piers, shims, and blocking as the story under the home demands.",
  },
  {
    question: "Do you inspect crawlspaces?",
    answer:
      "When symptoms or scope require it, we plan crawl access and photograph what we can verify. Major structural quotes without seeing load paths is not how we work.",
  },
  {
    question: "Do you work on older manufactured homes?",
    answer:
      "Often — age increases the odds marriage lines, supports, and moisture history matter more, not less. We explain realistic outcomes for older chassis and when documentation or engineering should join the conversation.",
  },
  {
    question: "Do you provide foundation certifications?",
    answer:
      "Yes. We perform foundation certification work with field notes aligned to common lender and program expectations — and coordinate engineering when the situation requires it.",
  },
  {
    question: "What areas do you service?",
    answer:
      "We maintain active routes across Southern California — including Riverside County hubs like Murrieta, Temecula, and Menifee, plus broader coverage into the Inland Empire and neighboring counties. Call with your address for routing honesty.",
  },
];

export const servicesHubFinalCta: ServicesHubFinalCtaContent = {
  headline: "Schedule a Crawlspace-Smart Inspection",
  supporting:
    "Tell us what you are seeing — soft floors, doors, odors, or documentation deadlines. We bring mobile-home-specific judgment and photograph what we access so your next step is informed, not guessed.",
};
