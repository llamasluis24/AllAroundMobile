/**
 * General Mobile Home Repairs — city pages at `/services/general-mobile-home-repairs/:citySlug`.
 * Hub: `/services/general-repairs` (see `services.general-repairs.tsx`).
 */
import {
  MapPin,
  ShieldCheck,
  HardHat,
  MapPinned,
  Move,
  DoorClosed,
  Wind,
  PanelTop,
  Droplets,
  Gauge,
  Handshake,
  Eye,
  MessagesSquare,
  Wrench,
} from "lucide-react";
import type { CityServicePageConfig } from "@/data/cityServicePageTypes";
import heroGeneralRepairsPhoto from "@/assets/general-repair-user-01.png";

const gmrPath = (citySlug: string) => `/services/general-mobile-home-repairs/${citySlug}` as const;

const GENERAL_MOBILE_HOME_REPAIRS_CORE: Pick<
  CityServicePageConfig,
  | "serviceName"
  | "serviceSlug"
  | "heroEyebrow"
  | "primaryServicePageUrl"
  | "heroImageSrc"
  | "heroImageAlt"
  | "commonIssuesHeading"
  | "commonIssues"
  | "whatWeDoHeading"
  | "whatWeDoIntro"
  | "whatWeDoItems"
  | "whatWeDoNote"
> = {
  serviceName: "General Mobile Home Repairs",
  serviceSlug: "general-mobile-home-repairs",
  heroEyebrow: "Local mobile home service",
  primaryServicePageUrl: "/services/general-repairs",
  heroImageSrc: heroGeneralRepairsPhoto,
  heroImageAlt: "Interior and repair work on a manufactured home by a mobile home specialist",
  commonIssuesHeading: "Common Repair Calls We See on Manufactured Homes",
  commonIssues: [
    {
      icon: Move,
      text: "Soft or uneven floors — spongy hall spans, low spots that track a wall line, or squeaks that return after quick fixes.",
    },
    {
      icon: DoorClosed,
      text: "Doors and windows not aligning — sticking after weather swings, daylight at corners, or trim opening in clusters.",
    },
    {
      icon: Wind,
      text: "Ventilation or airflow concerns — stuffy marriage-line rooms, vent blocks, or odors that hint crawlspace or duct issues.",
    },
    {
      icon: PanelTop,
      text: "Wall or trim cracking — texture lines that reopen, proud baseboards, or gaps that follow the home’s movement patterns.",
    },
    {
      icon: Droplets,
      text: "Moisture-related damage — soft drywall near sliders, stains at marriage seams, or musty notes tied to under-home damp.",
    },
    {
      icon: Gauge,
      text: "Aging manufactured home wear — decades of inland heat, seasonal movement, and components tired beyond cosmetic touch-up.",
    },
  ],
  whatWeDoHeading: "What Our General Mobile Home Repair Service Includes",
  whatWeDoIntro:
    "General repairs on manufactured homes need mobile-home sense — marriage lines, chassis flex, and how heat and moisture hit aging materials. We inspect, diagnose symptoms honestly, and recommend work that matches what your home is actually doing.",
  whatWeDoItems: [
    "Mobile home repair inspections that connect interior symptoms to likely causes — including when the crawlspace should be part of the story",
    "Flooring and subfloor observations before you rip finishes twice; we flag when soft spots trace to support or moisture issues below",
    "Door and window adjustments and trim corrections when movement or sag is manageable without over-promising a quick shim fix",
    "Ventilation-related repair recommendations — vent clearing, skirting airflow context, and when HVAC or vapor pros should join the plan",
    "Wall, trim, and interior repair work sized for manufactured construction — not generic site-built assumptions",
    "Crawlspace symptom diagnosis when floors, odors, or doors point under the home; we explain what we need to verify below",
    "Moisture-related repair observations — where water may be traveling, what to dry or replace first, and what to monitor",
    "General manufactured home repair recommendations prioritized for safety, comfort, and realistic budgets",
  ],
  whatWeDoNote:
    "You get practical guidance: what we can address in a repair visit, what needs a specialist, and what is worth watching. Manufactured homes reward honest sequencing — we help you avoid fixing symptoms while misses linger underneath.",
};

type GeneralMobileHomeRepairsUnique = Omit<
  CityServicePageConfig,
  | keyof typeof GENERAL_MOBILE_HOME_REPAIRS_CORE
  | "breadcrumbs"
  | "trustBarItems"
  | "futureCityHubUrl"
>;

export function createGeneralMobileHomeRepairsCityPage(
  unique: GeneralMobileHomeRepairsUnique,
): CityServicePageConfig {
  return {
    ...GENERAL_MOBILE_HOME_REPAIRS_CORE,
    ...unique,
    futureCityHubUrl: `/locations/${unique.citySlug}`,
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "General Mobile Home Repairs", href: "/services/general-repairs" },
      { label: `${unique.cityName}, ${unique.state}` },
    ],
    trustBarItems: [
      { icon: MapPin, label: `Based Near ${unique.cityName}` },
      { icon: ShieldCheck, label: "Licensed & Insured" },
      { icon: HardHat, label: "Manufactured Home Specialists" },
      { icon: MapPinned, label: "Serving Southern California" },
    ],
  };
}

export const generalMobileHomeRepairsMurrietaCa = createGeneralMobileHomeRepairsCityPage({
  cityName: "Murrieta",
  state: "CA",
  citySlug: "murrieta-ca",
  headline: "General Mobile Home Repairs in Murrieta, CA",
  metaTitle: "General Mobile Home Repairs in Murrieta, CA | All Around Mobile Home Services",
  metaDescription:
    "Murrieta manufactured home repairs: floors, doors, trim, ventilation, and crawl-related symptoms — practical service from All Around Mobile Home Services.",
  heroSupporting:
    "Murrieta manufactured homes see real seasonal movement — wet winters and dry inland heat stress marriage lines, floors, and trim. We troubleshoot with mobile-home experience: what is fixable upstairs, what belongs in a crawl look, and what to stage for later.",
  heroCaption: "Manufactured home repair service for Murrieta homeowners.",
  localIntroHeading: "General Manufactured Home Repairs Near Murrieta",
  localIntroParagraphs: [
    "Older units may still present well until doors drift or a hallway feels soft every summer. Southern California exposure does not forgive skipped maintenance — skirting, vents, and belly integrity all feed the repair list over time.",
    "We stay problem-solving oriented, not alarmist. When crews also route near Temecula, Menifee, Wildomar, or Lake Elsinore, your Murrieta repair plan still reflects this home’s symptoms and crawl evidence.",
  ],
  serviceSummary:
    "Hillside lots and irrigation-heavy perimeters often tie interior repairs to under-home moisture — we say when a crawl check saves a second callback.",
  whyChooseHeading: "Why Murrieta Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home repair experience",
      description:
        "We work inland manufactured homes where grade and heat both shape how repairs behave.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first diagnostic approach",
      description:
        "When floors or doors tell a structural story, we verify what the crawl supports — not guess from trim alone.",
    },
    {
      icon: Handshake,
      title: "Honest repair recommendations",
      description:
        "You hear what is worth fixing now versus what to monitor — without upsell theater.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description:
        "Marriage lines, typical vent issues, and aging components are familiar repair territory.",
    },
    {
      icon: Wrench,
      title: "Practical problem-solving",
      description: "Sequencing matters: we help you fix causes when symptoms keep returning.",
    },
  ],
  nearbySectionHeading: "General Mobile Home Repairs Near Murrieta",
  nearbySectionLead:
    "Murrieta repair visits often coordinate with Temecula, Menifee, Wildomar, and Lake Elsinore scheduling when calendars align.",
  nearbyCities: [
    { label: "Temecula", href: gmrPath("temecula-ca") },
    { label: "Menifee", href: gmrPath("menifee-ca") },
    { label: "Wildomar", href: gmrPath("wildomar-ca") },
    { label: "Lake Elsinore", href: gmrPath("lake-elsinore-ca") },
  ],
  faqSectionHeading: "Murrieta General Mobile Home Repair FAQs",
  faqs: [
    {
      question: "What types of mobile home repairs do you handle in Murrieta?",
      answer:
        "Common manufactured home work: interior and trim repairs, door adjustments, flooring observations, ventilation concerns, and diagnosing symptoms that may tie to crawlspace or moisture. We will say clearly when a specialty trade fits better.",
    },
    {
      question: "Do you inspect underneath the home?",
      answer:
        "When symptoms suggest supports, belly, or moisture below, yes — a crawl look often separates cosmetic fixes from repairs that will repeat.",
    },
    {
      question: "Can flooring or door issues indicate larger problems?",
      answer:
        "Often they can — clustered misalignment or soft spans may track pier movement or moisture. We connect what we see indoors with what we can verify under the home.",
    },
    {
      question: "Do you work on older manufactured homes?",
      answer:
        "Yes — aging components and settled layouts are normal; we prioritize honest scope and safe sequencing.",
    },
    {
      question: "Do you service nearby areas around Murrieta for general repairs?",
      answer:
        "Yes — we regularly coordinate with Temecula, Menifee, Wildomar, and Lake Elsinore. Share your address and access details when you call.",
    },
  ],
  finalCtaHeadline: "Schedule General Mobile Home Repairs in Murrieta, CA",
  finalCtaSupporting:
    "Floors, doors, or trim acting up? Call All Around Mobile Home Services in Murrieta.",
});

export const generalMobileHomeRepairsTemeculaCa = createGeneralMobileHomeRepairsCityPage({
  cityName: "Temecula",
  state: "CA",
  citySlug: "temecula-ca",
  headline: "General Mobile Home Repairs in Temecula, CA",
  metaTitle: "General Mobile Home Repairs in Temecula, CA | All Around Mobile Home Services",
  metaDescription:
    "Temecula manufactured home repairs: flooring, doors, ventilation, trim, and practical crawl-aware diagnostics from All Around Mobile Home Services.",
  heroSupporting:
    "Temecula homeowners deserve repair crews who speak manufactured home — not every sticky door is ‘just humidity.’ We troubleshoot practically, look below when it matters, and keep recommendations sized to real conditions.",
  heroCaption: "Temecula manufactured home repair and adjustment work.",
  localIntroHeading: "General Manufactured Home Repairs Near Temecula",
  localIntroParagraphs: [
    "Community lots and custom parcels both see heat-driven expansion cycles that reopen trim and stress sliders. General wear stacks up quietly until a hallway feels different year over year.",
    "We pair interior craft with mobile-home judgment. Murrieta, Wildomar, Menifee, or Winchester may share our week — your Temecula repair notes still describe this unit only.",
  ],
  serviceSummary:
    "Wine-country nights can cool marriage-line rooms — we factor ventilation and skirting context into repair advice.",
  whyChooseHeading: "Why Temecula Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home repair experience",
      description:
        "Typical Temecula manufactured layouts and finishing materials are familiar ground.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first diagnostic approach",
      description: "We crawl when symptoms warrant — so upstairs fixes are not blind.",
    },
    {
      icon: Handshake,
      title: "Honest repair recommendations",
      description: "If a symptom needs leveling or vapor pros first, we say so plainly.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description: "Seasonal movement and aging belly details inform how we explain repairs.",
    },
    {
      icon: Wrench,
      title: "Practical problem-solving",
      description: "We help you fix in an order that stops repeat callbacks.",
    },
  ],
  nearbySectionHeading: "General Mobile Home Repairs Near Temecula",
  nearbySectionLead:
    "Temecula repair work frequently aligns with Murrieta, Wildomar, Menifee, and Winchester routing.",
  nearbyCities: [
    { label: "Murrieta", href: gmrPath("murrieta-ca") },
    { label: "Wildomar", href: gmrPath("wildomar-ca") },
    { label: "Menifee", href: gmrPath("menifee-ca") },
    { label: "Winchester", href: gmrPath("winchester-ca") },
  ],
  faqSectionHeading: "Temecula General Mobile Home Repair FAQs",
  faqs: [
    {
      question: "What types of mobile home repairs do you handle?",
      answer:
        "Interior repairs, door and window adjustments, flooring concerns, trim fixes, ventilation-related troubleshooting, and crawl-informed diagnosis when manufactured home symptoms point below the floor.",
    },
    {
      question: "Do you inspect underneath the Temecula home?",
      answer:
        "Yes when soft floors, odors, or clustered misalignment suggests the crawlspace belongs in the conversation.",
    },
    {
      question: "Can flooring or door issues indicate larger problems?",
      answer:
        "They can — especially when problems track a line or worsen each season. We verify against pier and moisture clues when needed.",
    },
    {
      question: "Do you work on older manufactured homes?",
      answer:
        "Absolutely — older chassis flex and aged finishes are standard repair context for us.",
    },
    {
      question: "Do you coordinate Temecula with Murrieta, Wildomar, Menifee, and Winchester?",
      answer:
        "Often — mention side-yard access or weekend timing when booking so regional stops stay practical.",
    },
  ],
  finalCtaHeadline: "Schedule General Mobile Home Repairs in Temecula, CA",
  finalCtaSupporting:
    "Need a manufactured-home-savvy repair visit in Temecula? Contact All Around Mobile Home Services.",
});

export const generalMobileHomeRepairsMenifeeCa = createGeneralMobileHomeRepairsCityPage({
  cityName: "Menifee",
  state: "CA",
  citySlug: "menifee-ca",
  headline: "General Mobile Home Repairs in Menifee, CA",
  metaTitle: "General Mobile Home Repairs in Menifee, CA | All Around Mobile Home Services",
  metaDescription:
    "Menifee manufactured home repairs: practical fixes for floors, doors, trim, vents, and moisture symptoms from All Around Mobile Home Services.",
  heroSupporting:
    "Menifee manufactured homes — parks or private lots — still flex with heat and irrigation. We handle general repairs with crawl-aware thinking so you do not pay twice for the same symptom.",
  heroCaption: "Manufactured home maintenance and repairs in Menifee.",
  localIntroHeading: "General Manufactured Home Repairs Near Menifee",
  localIntroParagraphs: [
    "Mature trees and sprinklers can bias moisture to one side of the home while the living room looks fine. Wear shows up as trim cracks, soft bathroom corners, or doors that scrape every spring.",
    "Our tone stays homeowner-friendly and experienced. Murrieta, Perris, Sun City, or Lake Elsinore may share routing — your Menifee repair scope stands on this inspection.",
  ],
  serviceSummary:
    "Park paperwork or HOA notices sometimes pair with repairs — we keep communication clear if coordinators need simple scope language.",
  whyChooseHeading: "Why Menifee Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home repair experience",
      description:
        "Community density and private lots both get the same mobile-home repair judgment.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first diagnostic approach",
      description: "We look below when interior clues say the crawl matters.",
    },
    {
      icon: Handshake,
      title: "Honest repair recommendations",
      description: "No fear selling — just proportional fixes tied to what we see.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description: "Inland sun and perimeter damp are part of how we read recurring symptoms.",
    },
    {
      icon: Wrench,
      title: "Practical problem-solving",
      description: "We sequence drywall, trim, and subfloor thinking so work lasts.",
    },
  ],
  nearbySectionHeading: "General Mobile Home Repairs Near Menifee",
  nearbySectionLead:
    "Menifee repair calls often batch with Murrieta, Perris, Sun City, and Lake Elsinore along sensible loops.",
  nearbyCities: [
    { label: "Murrieta", href: gmrPath("murrieta-ca") },
    { label: "Perris", href: gmrPath("perris-ca") },
    { label: "Sun City", href: gmrPath("sun-city-ca") },
    { label: "Lake Elsinore", href: gmrPath("lake-elsinore-ca") },
  ],
  faqSectionHeading: "Menifee General Mobile Home Repair FAQs",
  faqs: [
    {
      question: "What types of mobile home repairs do you handle?",
      answer:
        "Flooring and trim work, door adjustments, ventilation issues tied to skirting or vents, interior repairs, and diagnosis when moisture or supports may be involved on manufactured homes.",
    },
    {
      question: "Do you inspect underneath the Menifee home?",
      answer:
        "When symptoms suggest it — especially soft spans, mustiness, or movement patterns along marriage lines.",
    },
    {
      question: "Can flooring or door issues indicate larger problems?",
      answer:
        "Yes — we correlate indoor clusters with crawl evidence when that is the responsible next step.",
    },
    {
      question: "Do you work on older manufactured homes?",
      answer: "Regularly — age is expected; we focus on safe, sensible repair paths.",
    },
    {
      question: "Do you schedule Menifee with Murrieta, Perris, Sun City, and Lake Elsinore?",
      answer: "Yes — call with gate codes or park rules so regional appointments stay efficient.",
    },
  ],
  finalCtaHeadline: "Schedule General Mobile Home Repairs in Menifee, CA",
  finalCtaSupporting: "Wear and tear adding up in Menifee? Book All Around Mobile Home Services.",
});

export const generalMobileHomeRepairsWildomarCa = createGeneralMobileHomeRepairsCityPage({
  cityName: "Wildomar",
  state: "CA",
  citySlug: "wildomar-ca",
  headline: "General Mobile Home Repairs in Wildomar, CA",
  metaTitle: "General Mobile Home Repairs in Wildomar, CA | All Around Mobile Home Services",
  metaDescription:
    "Wildomar manufactured home repairs: floors, doors, vents, trim, and crawl-related fixes — All Around Mobile Home Services.",
  heroSupporting:
    "Wildomar parcels see wind, seasonal rain, and dust that still ages vents, skirting, and interior finishes. We repair manufactured homes with practical sequencing — fix what is failing, diagnose what keeps coming back.",
  heroCaption: "Mobile home repair visits serving Wildomar.",
  localIntroHeading: "General Manufactured Home Repairs Near Wildomar",
  localIntroParagraphs: [
    "Rural-leaning lots sometimes mean repairs wait until a door will not latch. Manufactured homes still telegraph movement through trim and floors — general wear deserves mobile-home-specific attention, not generic patch jobs.",
    "We troubleshoot honestly. Murrieta, Temecula, Lake Elsinore, or Menifee may share a crew week — your Wildomar repair conversation stays local to this home.",
  ],
  serviceSummary:
    "Long gravel perimeters and wind-driven debris can affect vents and skirting — we fold that into repair recommendations when relevant.",
  whyChooseHeading: "Why Wildomar Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home repair experience",
      description: "We service community streets and open parcels with the same repair standards.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first diagnostic approach",
      description: "Crawl checks land when symptoms refuse to stay cosmetic.",
    },
    {
      icon: Handshake,
      title: "Honest repair recommendations",
      description: "You get clear boundaries between handyman scope and specialist needs.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description:
        "Inland Empire conditions inform how we talk about recurring cracks or soft floors.",
    },
    {
      icon: Wrench,
      title: "Practical problem-solving",
      description: "We prefer fixes that survive the next heat wave — not quick hides.",
    },
  ],
  nearbySectionHeading: "General Mobile Home Repairs Near Wildomar",
  nearbySectionLead:
    "Wildomar repair routing often includes Murrieta, Temecula, Lake Elsinore, and Menifee when access is straightforward.",
  nearbyCities: [
    { label: "Murrieta", href: gmrPath("murrieta-ca") },
    { label: "Temecula", href: gmrPath("temecula-ca") },
    { label: "Lake Elsinore", href: gmrPath("lake-elsinore-ca") },
    { label: "Menifee", href: gmrPath("menifee-ca") },
  ],
  faqSectionHeading: "Wildomar General Mobile Home Repair FAQs",
  faqs: [
    {
      question: "What types of mobile home repairs do Wildomar homeowners call you for?",
      answer:
        "Door and trim fixes, flooring concerns, ventilation troubleshooting, interior repairs, and symptoms that may need under-home verification on manufactured homes.",
    },
    {
      question: "Do you inspect underneath the home?",
      answer:
        "Yes when floors, odors, or misalignment suggest supports or moisture below should be reviewed.",
    },
    {
      question: "Can flooring or door issues indicate larger problems?",
      answer:
        "They often can on manufactured homes — we verify rather than assume every issue is cosmetic.",
    },
    {
      question: "Do you work on older manufactured homes?",
      answer: "Yes — age is normal; we recommend repairs that match real conditions.",
    },
    {
      question: "Do you schedule Wildomar with Murrieta, Temecula, Lake Elsinore, and Menifee?",
      answer: "Often — note dogs, gates, and crawl hatch access when you book.",
    },
  ],
  finalCtaHeadline: "Schedule General Mobile Home Repairs in Wildomar, CA",
  finalCtaSupporting:
    "Need practical manufactured home fixes in Wildomar? Call All Around Mobile Home Services.",
});

export const generalMobileHomeRepairsLakeElsinoreCa = createGeneralMobileHomeRepairsCityPage({
  cityName: "Lake Elsinore",
  state: "CA",
  citySlug: "lake-elsinore-ca",
  headline: "General Mobile Home Repairs in Lake Elsinore, CA",
  metaTitle: "General Mobile Home Repairs in Lake Elsinore, CA | All Around Mobile Home Services",
  metaDescription:
    "Lake Elsinore manufactured home repairs: hillside-savvy fixes for floors, doors, trim, vents, and moisture symptoms from All Around Mobile Home Services.",
  heroSupporting:
    "Graded lots and lake-area humidity stress manufactured finishes differently room to room. We repair with slope and moisture context — when to adjust trim, when to chase crawl clues, and when to call in a moisture or support specialist.",
  heroCaption: "Repair service for Lake Elsinore manufactured homes.",
  localIntroHeading: "General Manufactured Home Repairs Near Lake Elsinore",
  localIntroParagraphs: [
    "Downslope rooms may feel softer or smell mustier while the street side looks untouched. Southern California swings still push marriage-line flex — general wear plus site conditions deserves experienced read.",
    "We keep solutions practical for homeowners. Wildomar, Murrieta, Canyon Lake, or Perris may appear on shared calendars — your Lake Elsinore work list reflects this address.",
  ],
  serviceSummary:
    "We name when interior repairs should wait until drainage or crawl moisture is addressed — saves repeat drywall patches.",
  whyChooseHeading: "Why Lake Elsinore Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home repair experience",
      description: "Hillside manufactured homes and interior symptoms are familiar paired work.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first diagnostic approach",
      description: "Slope-related sag gets honest crawl correlation when needed.",
    },
    {
      icon: Handshake,
      title: "Honest repair recommendations",
      description: "We separate cosmetic touch-up from movement that will reopen cracks.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description: "Lake microclimate talk stays grounded in what we see indoors and below.",
    },
    {
      icon: Wrench,
      title: "Practical problem-solving",
      description: "Repair order matters on graded lots — we help you choose wisely.",
    },
  ],
  nearbySectionHeading: "General Mobile Home Repairs Near Lake Elsinore",
  nearbySectionLead:
    "Lake Elsinore visits often coordinate with Wildomar, Murrieta, Canyon Lake, and Perris for regional efficiency.",
  nearbyCities: [
    { label: "Wildomar", href: gmrPath("wildomar-ca") },
    { label: "Murrieta", href: gmrPath("murrieta-ca") },
    { label: "Canyon Lake", href: gmrPath("canyon-lake-ca") },
    { label: "Perris", href: gmrPath("perris-ca") },
  ],
  faqSectionHeading: "Lake Elsinore General Mobile Home Repair FAQs",
  faqs: [
    {
      question: "What types of mobile home repairs do you handle?",
      answer:
        "Flooring repairs and observations, door adjustments, vent and airflow concerns, wall and trim work, moisture-related fixes, and manufactured home troubleshooting that may include crawl diagnosis.",
    },
    {
      question: "Do you inspect underneath the Lake Elsinore home?",
      answer:
        "When soft floors, odors, or slope-aiming symptoms say the crawl should be part of the repair plan.",
    },
    {
      question: "Can flooring or door issues indicate larger problems?",
      answer:
        "Often on hillside lots — we verify pier and moisture behavior before you invest in finishes alone.",
    },
    {
      question: "Do you work on older manufactured homes?",
      answer:
        "Yes — combined age and lake-area humidity are common; we scope repairs realistically.",
    },
    {
      question: "Do you align Lake Elsinore with Wildomar, Murrieta, Canyon Lake, and Perris?",
      answer: "Yes — share steep driveway or access notes when booking for safer routing.",
    },
  ],
  finalCtaHeadline: "Schedule General Mobile Home Repairs in Lake Elsinore, CA",
  finalCtaSupporting:
    "Interior wear or slope quirks in Lake Elsinore? Book All Around Mobile Home Services.",
});

export const generalMobileHomeRepairsHemetCa = createGeneralMobileHomeRepairsCityPage({
  cityName: "Hemet",
  state: "CA",
  citySlug: "hemet-ca",
  headline: "General Mobile Home Repairs in Hemet, CA",
  metaTitle: "General Mobile Home Repairs in Hemet, CA | All Around Mobile Home Services",
  metaDescription:
    "Hemet manufactured home repairs: valley heat wear, doors, floors, trim, ventilation help from All Around Mobile Home Services.",
  heroSupporting:
    "San Jacinto Valley heat ages seals, sliders, and belly-adjacent finishes faster than many owners expect. We approach Hemet manufactured home repairs practically — fix what is broken, explain what heat and moisture are doing, crawl when the story points down.",
  heroCaption: "Valley manufactured home repairs in Hemet.",
  localIntroHeading: "General Manufactured Home Repairs Near Hemet",
  localIntroParagraphs: [
    "Irrigation and mature shade can park damp along one skirting face while the rest of the home bakes. Doors stick, texture cracks return, and soft bathroom corners hint at moisture paths older mobiles know well.",
    "We keep recommendations trustworthy and staged when budgets need breathing room. Menifee, Sun City, Winchester, or Perris may share crew timing — your Hemet repair list is still home-specific.",
  ],
  serviceSummary:
    "Valley repairs often pair interior fixes with vent and skirting context — we speak to both clearly.",
  whyChooseHeading: "Why Hemet Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home repair experience",
      description: "Parks and larger valley lots both get experienced mobile-home repair visits.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first diagnostic approach",
      description:
        "Wood-at-grade and belly symptoms get crawl correlation when symptoms demand it.",
    },
    {
      icon: Handshake,
      title: "Honest repair recommendations",
      description: "We will tell you if a symptom needs support or vapor work before pretty trim.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description: "Heat, wind, and irrigation patterns inform our repair sequencing talk.",
    },
    {
      icon: Wrench,
      title: "Practical problem-solving",
      description: "We focus on repairs that stop repeat homeowner frustration.",
    },
  ],
  nearbySectionHeading: "General Mobile Home Repairs Near Hemet",
  nearbySectionLead:
    "Hemet repair routing frequently coordinates Menifee, Sun City, Winchester, and Perris along valley paths.",
  nearbyCities: [
    { label: "Menifee", href: gmrPath("menifee-ca") },
    { label: "Sun City", href: gmrPath("sun-city-ca") },
    { label: "Winchester", href: gmrPath("winchester-ca") },
    { label: "Perris", href: gmrPath("perris-ca") },
  ],
  faqSectionHeading: "Hemet General Mobile Home Repair FAQs",
  faqs: [
    {
      question: "What types of mobile home repairs do you handle in Hemet?",
      answer:
        "Interior repairs, door and window adjustments, flooring and subfloor observations, vent issues, trim and wall fixes, and crawl-informed diagnosis when manufactured home symptoms suggest under-home causes.",
    },
    {
      question: "Do you inspect underneath the Hemet home?",
      answer:
        "When odors, soft spans, or clustered misalignment make the crawl the responsible next step.",
    },
    {
      question: "Can flooring or door issues indicate larger problems?",
      answer:
        "They can — valley flex and moisture can team up; we verify before you invest in cosmetics alone.",
    },
    {
      question: "Do you work on older manufactured homes?",
      answer: "Yes — many Hemet homes are mature; we scope honestly for age-appropriate repairs.",
    },
    {
      question: "Do you link Hemet appointments with Menifee, Sun City, Winchester, and Perris?",
      answer: "Yes — mention crawl access and pets when booking for smoother valley coordination.",
    },
  ],
  finalCtaHeadline: "Schedule General Mobile Home Repairs in Hemet, CA",
  finalCtaSupporting:
    "Heat-worn finishes or sticky doors in Hemet? Call All Around Mobile Home Services.",
});

export const generalMobileHomeRepairsSunCityCa = createGeneralMobileHomeRepairsCityPage({
  cityName: "Sun City",
  state: "CA",
  citySlug: "sun-city-ca",
  headline: "General Mobile Home Repairs in Sun City, CA",
  metaTitle: "General Mobile Home Repairs in Sun City, CA | All Around Mobile Home Services",
  metaDescription:
    "Sun City manufactured home repairs: patient service for floors, doors, trim, vents, and crawl-related symptoms from All Around Mobile Home Services.",
  heroSupporting:
    "Sun City residents deserve repair visits explained clearly — especially when adult children help coordinate work. We fix manufactured home issues practically, crawl when symptoms warrant, and avoid alarmist talk.",
  heroCaption: "Manufactured home repairs tailored for Sun City homeowners.",
  localIntroHeading: "General Manufactured Home Repairs Near Sun City",
  localIntroParagraphs: [
    "Active-adult communities still see the same flex, vent, and trim wear as any inland manufactured home — often quietly until doors scrape or a hall feels softer. General maintenance procrastination is normal; we meet it with experienced sequencing.",
    "We prioritize honest scope and tidy communication. Menifee, Hemet, Perris, or Murrieta may share routing — your Sun City repair plan reflects only this home.",
  ],
  serviceSummary:
    "HOA parking and escort rules get confirmed when you book so repair day stays straightforward.",
  whyChooseHeading: "Why Sun City Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home repair experience",
      description: "Mature neighborhoods and modest crawls are familiar repair environments.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first diagnostic approach",
      description: "We verify below when interior clues say supports or moisture matter.",
    },
    {
      icon: Handshake,
      title: "Honest repair recommendations",
      description: "Calm guidance — proportional fixes without scare language.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description: "Heat and seasonal movement inform how we discuss recurring issues.",
    },
    {
      icon: Wrench,
      title: "Practical problem-solving",
      description: "We help you fix once thoughtfully instead of twice hastily.",
    },
  ],
  nearbySectionHeading: "General Mobile Home Repairs Near Sun City",
  nearbySectionLead:
    "Sun City repair calls often align with Menifee, Hemet, Perris, and Murrieta scheduling.",
  nearbyCities: [
    { label: "Menifee", href: gmrPath("menifee-ca") },
    { label: "Hemet", href: gmrPath("hemet-ca") },
    { label: "Perris", href: gmrPath("perris-ca") },
    { label: "Murrieta", href: gmrPath("murrieta-ca") },
  ],
  faqSectionHeading: "Sun City General Mobile Home Repair FAQs",
  faqs: [
    {
      question: "What types of mobile home repairs do you handle in Sun City?",
      answer:
        "Interior and trim repairs, door adjustments, flooring observations, ventilation concerns, moisture-related fixes, and crawl-informed troubleshooting on manufactured homes — with clear scope boundaries.",
    },
    {
      question: "Do you inspect underneath the Sun City home?",
      answer:
        "When odors, soft floors, or marriage-line symptoms suggest the crawl belongs in the repair conversation.",
    },
    {
      question: "Can flooring or door issues indicate larger problems?",
      answer:
        "They sometimes do; we correlate with under-home clues instead of guessing from drywall alone.",
    },
    {
      question: "Do you work on older manufactured homes?",
      answer:
        "Yes — many Sun City homes are gracefully aging; we recommend repairs that respect that reality.",
    },
    {
      question: "Do you batch Sun City with Menifee, Hemet, Perris, and Murrieta?",
      answer: "Often — share HOA parking or gate notes when booking for smoother coordination.",
    },
  ],
  finalCtaHeadline: "Schedule General Mobile Home Repairs in Sun City, CA",
  finalCtaSupporting:
    "Prefer calm, experienced repair guidance? Book All Around Mobile Home Services in Sun City.",
});

export const generalMobileHomeRepairsPerrisCa = createGeneralMobileHomeRepairsCityPage({
  cityName: "Perris",
  state: "CA",
  citySlug: "perris-ca",
  headline: "General Mobile Home Repairs in Perris, CA",
  metaTitle: "General Mobile Home Repairs in Perris, CA | All Around Mobile Home Services",
  metaDescription:
    "Perris manufactured home repairs: I-215 corridor fixes for floors, doors, trim, vents, and moisture clues from All Around Mobile Home Services.",
  heroSupporting:
    "Desert dryness and storm swings both stress manufactured finishes and venting around Perris. We repair with mobile-home judgment — adjust when adjustment fits, crawl when supports or moisture may be driving symptoms.",
  heroCaption: "Mobile home repair visits in Perris.",
  localIntroHeading: "General Manufactured Home Repairs Near Perris",
  localIntroParagraphs: [
    "Rapid growth neighborhoods still run on older belly plastic and tired trim — general wear shows up as cracks that reopen after rain or doors that drift each season. Southern California exposure keeps those symptoms honest.",
    "We solve problems practically for homeowners and landlords alike. Menifee, Lake Elsinore, Sun City, or Hemet may share crew weeks — your Perris repair scope remains address-specific.",
  ],
  serviceSummary:
    "Gravel pads and long irrigation runs sometimes tie interior fixes to perimeter moisture — we note when under-home checks save repeat repairs.",
  whyChooseHeading: "Why Perris Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home repair experience",
      description: "Corridor communities and valley edges both get thorough repair visits.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first diagnostic approach",
      description: "Crawl access when recurring symptoms refuse simple interior fixes.",
    },
    {
      icon: Handshake,
      title: "Honest repair recommendations",
      description: "Straight talk about DIY limits and when specialists earn their call.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description: "Moisture and heat cycles inform how we explain manufactured home wear.",
    },
    {
      icon: Wrench,
      title: "Practical problem-solving",
      description: "We sequence work so budgets land on durable outcomes.",
    },
  ],
  nearbySectionHeading: "General Mobile Home Repairs Near Perris",
  nearbySectionLead:
    "Perris repair appointments often coordinate with Menifee, Lake Elsinore, Sun City, and Hemet.",
  nearbyCities: [
    { label: "Menifee", href: gmrPath("menifee-ca") },
    { label: "Lake Elsinore", href: gmrPath("lake-elsinore-ca") },
    { label: "Sun City", href: gmrPath("sun-city-ca") },
    { label: "Hemet", href: gmrPath("hemet-ca") },
  ],
  faqSectionHeading: "Perris General Mobile Home Repair FAQs",
  faqs: [
    {
      question: "What types of mobile home repairs do you handle in Perris?",
      answer:
        "Doors, trim, flooring concerns, vent and airflow troubleshooting, moisture-related repairs, interior fixes, and manufactured home diagnosis that may include under-home inspection when warranted.",
    },
    {
      question: "Do you inspect underneath the Perris home?",
      answer:
        "Yes when soft floors, mustiness, or misalignment patterns suggest crawlspace causes.",
    },
    {
      question: "Can flooring or door issues indicate larger problems?",
      answer: "They can after wet seasons or long-term flex; we verify before you re-finish twice.",
    },
    {
      question: "Do you work on older manufactured homes?",
      answer: "Regularly — age plus corridor weather is standard context for us.",
    },
    {
      question: "Do you schedule Perris with Menifee, Lake Elsinore, Sun City, and Hemet?",
      answer: "Yes — share side-yard access and pet details when booking for regional efficiency.",
    },
  ],
  finalCtaHeadline: "Schedule General Mobile Home Repairs in Perris, CA",
  finalCtaSupporting: "Repairs piling up in Perris? Call All Around Mobile Home Services.",
});

export const generalMobileHomeRepairsCanyonLakeCa = createGeneralMobileHomeRepairsCityPage({
  cityName: "Canyon Lake",
  state: "CA",
  citySlug: "canyon-lake-ca",
  headline: "General Mobile Home Repairs in Canyon Lake, CA",
  metaTitle: "General Mobile Home Repairs in Canyon Lake, CA | All Around Mobile Home Services",
  metaDescription:
    "Canyon Lake manufactured home repairs: gated-community fixes for floors, doors, trim, vents, and moisture symptoms from All Around Mobile Home Services.",
  heroSupporting:
    "Steep drives and lake-area humidity still produce sticky doors, soft spans, and vent issues like any inland manufactured home. We repair thoughtfully — respecting HOA access while diagnosing when the crawlspace is part of the fix.",
  heroCaption: "Manufactured home repairs in Canyon Lake.",
  localIntroHeading: "General Manufactured Home Repairs Near Canyon Lake",
  localIntroParagraphs: [
    "Slope and microclimate can aim moisture or flex toward one side of the plan — trim cracks and bathroom floors often tell that story first. General wear on older mobiles stacks with those site habits over time.",
    "We stay trustworthy and practical for homeowners coordinating remotely. Lake Elsinore, Menifee, Wildomar, or Perris may share calendar bandwidth — Canyon Lake repairs stay tied to this crawl.",
  ],
  serviceSummary:
    "Gate codes and narrow side yards get confirmed early so repair visits start on time.",
  whyChooseHeading: "Why Canyon Lake Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home repair experience",
      description: "Hillside manufactured homes and community rules are familiar territory.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first diagnostic approach",
      description: "We correlate slope symptoms with crawl evidence when repairs keep returning.",
    },
    {
      icon: Handshake,
      title: "Honest repair recommendations",
      description: "No drama — just what the home is doing and what fixes match.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description: "Lake humidity and heat inform repair explanations accessibly.",
    },
    {
      icon: Wrench,
      title: "Practical problem-solving",
      description: "We sequence interior work around real moisture or movement drivers.",
    },
  ],
  nearbySectionHeading: "General Mobile Home Repairs Near Canyon Lake",
  nearbySectionLead:
    "Canyon Lake repairs often ride with Lake Elsinore, Menifee, Wildomar, and Perris when access is preset.",
  nearbyCities: [
    { label: "Lake Elsinore", href: gmrPath("lake-elsinore-ca") },
    { label: "Menifee", href: gmrPath("menifee-ca") },
    { label: "Wildomar", href: gmrPath("wildomar-ca") },
    { label: "Perris", href: gmrPath("perris-ca") },
  ],
  faqSectionHeading: "Canyon Lake General Mobile Home Repair FAQs",
  faqs: [
    {
      question: "What types of mobile home repairs do you handle in Canyon Lake?",
      answer:
        "Doors and windows, trim and drywall touch-ups, flooring concerns, vent issues, moisture-related repairs, and manufactured home troubleshooting with crawl diagnosis when symptoms warrant.",
    },
    {
      question: "Do you inspect underneath the Canyon Lake home?",
      answer:
        "When soft floors, odors, or slope-related misalignment suggest under-home review belongs in the plan.",
    },
    {
      question: "Can flooring or door issues indicate larger problems?",
      answer:
        "Often on graded lake lots — we verify supports and moisture before cosmetic-only fixes.",
    },
    {
      question: "Do you work on older manufactured homes?",
      answer: "Yes — combined age and shoreline humidity are routine repair context.",
    },
    {
      question: "Do you coordinate Lake Elsinore, Menifee, Wildomar, and Perris for Canyon Lake?",
      answer: "Often — share visitor or gate policies when booking to avoid delays.",
    },
  ],
  finalCtaHeadline: "Schedule General Mobile Home Repairs in Canyon Lake, CA",
  finalCtaSupporting:
    "Interior fixes or vent issues inside the gates? Book All Around Mobile Home Services.",
});

export const generalMobileHomeRepairsWinchesterCa = createGeneralMobileHomeRepairsCityPage({
  cityName: "Winchester",
  state: "CA",
  citySlug: "winchester-ca",
  headline: "General Mobile Home Repairs in Winchester, CA",
  metaTitle: "General Mobile Home Repairs in Winchester, CA | All Around Mobile Home Services",
  metaDescription:
    "Winchester manufactured home repairs: rural-lot fixes for floors, doors, trim, ventilation, and crawl symptoms — All Around Mobile Home Services.",
  heroSupporting:
    "Spread-out Winchester parcels still flex with heat and wind like tighter communities — doors drift, trim cracks return, and vents collect debris. We bring manufactured-home repair experience to rural lots with practical crawl-aware diagnosis.",
  heroCaption: "Rural manufactured home repairs near Winchester.",
  localIntroHeading: "General Manufactured Home Repairs Near Winchester",
  localIntroParagraphs: [
    "Long skirting runs and offset crawl hatches sometimes delay attention until problems snowball. General wear on aging mobiles is normal — Southern California sun and seasonal moisture still sharpen the repair list over years.",
    "We prioritize homeowner-friendly explanations and honest sequencing. Temecula, Hemet, Menifee, and Murrieta may share corridor routing — your Winchester scope documents this property alone.",
  ],
  serviceSummary:
    "Dogs, gates, and staging space get confirmed up front on larger parcels — fewer surprises on repair day.",
  whyChooseHeading: "Why Winchester Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home repair experience",
      description:
        "Rural manufactured homes get the same mobile-home-specific judgment as park lots.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first diagnostic approach",
      description: "We crawl when soft spans or odors say the under-home story matters.",
    },
    {
      icon: Handshake,
      title: "Honest repair recommendations",
      description: "Clear lines between handyman fixes and trades that need specialists.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description: "Corridor and inland patterns inform repair advice without jargon overload.",
    },
    {
      icon: Wrench,
      title: "Practical problem-solving",
      description: "We fix in an order that respects your schedule and budget.",
    },
  ],
  nearbySectionHeading: "General Mobile Home Repairs Near Winchester",
  nearbySectionLead:
    "Winchester repairs often bundle with Temecula, Hemet, Menifee, and Murrieta along practical routes.",
  nearbyCities: [
    { label: "Temecula", href: gmrPath("temecula-ca") },
    { label: "Hemet", href: gmrPath("hemet-ca") },
    { label: "Menifee", href: gmrPath("menifee-ca") },
    { label: "Murrieta", href: gmrPath("murrieta-ca") },
  ],
  faqSectionHeading: "Winchester General Mobile Home Repair FAQs",
  faqs: [
    {
      question: "What types of mobile home repairs do you handle in Winchester?",
      answer:
        "Interior repairs, door and trim adjustments, flooring observations, ventilation concerns, moisture-related fixes, and manufactured home diagnosis with crawl inspection when symptoms point below.",
    },
    {
      question: "Do you inspect underneath the Winchester home?",
      answer:
        "Yes when recurring floors, odors, or misalignment suggest the crawlspace should inform repairs.",
    },
    {
      question: "Can flooring or door issues indicate larger problems?",
      answer:
        "They can on larger lots where flex concentrates — we verify supports and moisture when needed.",
    },
    {
      question: "Do you work on older manufactured homes?",
      answer: "Yes — rural aging mobiles are common; we scope repairs to match real wear.",
    },
    {
      question:
        "Do you travel the 79 corridor with Temecula, Hemet, Menifee, and Murrieta for repairs?",
      answer:
        "Yes — Winchester commonly bundles with those cities. Share road access and pets when booking.",
    },
  ],
  finalCtaHeadline: "Schedule General Mobile Home Repairs in Winchester, CA",
  finalCtaSupporting:
    "Rural manufactured home wear adding up? Book All Around Mobile Home Services in Winchester.",
});

/** All registered General Mobile Home Repairs city pages (extend when adding cities). */
export const generalMobileHomeRepairsCityPages: CityServicePageConfig[] = [
  generalMobileHomeRepairsMurrietaCa,
  generalMobileHomeRepairsTemeculaCa,
  generalMobileHomeRepairsMenifeeCa,
  generalMobileHomeRepairsWildomarCa,
  generalMobileHomeRepairsLakeElsinoreCa,
  generalMobileHomeRepairsHemetCa,
  generalMobileHomeRepairsSunCityCa,
  generalMobileHomeRepairsPerrisCa,
  generalMobileHomeRepairsCanyonLakeCa,
  generalMobileHomeRepairsWinchesterCa,
];
