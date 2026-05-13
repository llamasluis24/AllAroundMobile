/**
 * Pre-Purchase Inspections — city pages at `/services/pre-purchase-inspections/:citySlug`.
 * Hub: `/services/pre-purchase-inspections` (see `services.pre-purchase-inspections.tsx`).
 */
import {
  MapPin,
  ShieldCheck,
  HardHat,
  MapPinned,
  Eye,
  Move,
  Droplets,
  Layers,
  Wind,
  AlertTriangle,
  Handshake,
  MessagesSquare,
  ClipboardList,
} from "lucide-react";
import type { CityServicePageConfig } from "@/data/cityServicePageTypes";
import heroInspectionPhoto from "@/assets/hero-inspection.jpg";

const ppiPath = (citySlug: string) => `/services/pre-purchase-inspections/${citySlug}` as const;

const PRE_PURCHASE_INSPECTIONS_CORE: Pick<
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
  serviceName: "Pre-Purchase Inspections",
  serviceSlug: "pre-purchase-inspections",
  heroEyebrow: "Local mobile home service",
  primaryServicePageUrl: "/services/pre-purchase-inspections",
  heroImageSrc: heroInspectionPhoto,
  heroImageAlt:
    "Inspector reviewing conditions under a manufactured home during a pre-purchase inspection",
  commonIssuesHeading: "Why Buyers Schedule Under-Home Inspections",
  commonIssues: [
    {
      icon: Eye,
      text: "Hidden crawlspace issues — moisture at bearing, torn belly, or debris that rarely shows in listing photos or quick walkthroughs.",
    },
    {
      icon: Move,
      text: "Uneven flooring symptoms — low spots, squeaks that track a line, or doors that hint at support movement before you commit.",
    },
    {
      icon: Droplets,
      text: "Moisture or odor concerns — musty notes near marriage lines, soft insulation feel, or damp soil visible at access points.",
    },
    {
      icon: Layers,
      text: "Damaged supports or piers — tilted stacks, crushed caps, or spacing that does not match how the home actually bears weight.",
    },
    {
      icon: Wind,
      text: "Skirting or ventilation issues — torn panels, blocked vents, or details that change how air and moisture move under the home.",
    },
    {
      icon: AlertTriangle,
      text: "Costly problems discovered after purchase — surprises that buyers wish they had documented during escrow, not after keys.",
    },
  ],
  whatWeDoHeading: "What Our Pre-Purchase Inspection Includes",
  whatWeDoIntro:
    "A pre-purchase inspection gives mobile home buyers context money cannot buy from the curb — what the crawlspace actually looks like, how supports and moisture behave, and which observations deserve a specialist before you close.",
  whatWeDoItems: [
    "Under-home crawlspace inspections with attention to access limits, debris, and obvious moisture patterns",
    "Support and foundation observations — pads, piers, caps, shims, and visible alignment relative to the chassis",
    "Moisture condition review and honest notes on odors, soil dampness, and insulation clues beneath the floor",
    "Flooring symptom observations tied to what we can correlate from below — without pretending every soft spot is structural",
    "Skirting and ventilation checks — damaged panels, vent openings, and anything that affects under-home airflow",
    "Photo documentation of notable conditions so you can revisit findings after the visit",
    "Inspection findings summaries in plain language suited for buyers, agents, and family helping with the decision",
    "Recommendations for further repair or engineering evaluation when something falls outside a routine purchase walkthrough",
  ],
  whatWeDoNote:
    "We stay educational and non-alarmist: you deserve clear observations, not theater. When something needs a repair pro or engineer, we say so calmly — with photos to back it up.",
};

type PrePurchaseInspectionsUnique = Omit<
  CityServicePageConfig,
  keyof typeof PRE_PURCHASE_INSPECTIONS_CORE | "breadcrumbs" | "trustBarItems" | "futureCityHubUrl"
>;

export function createPrePurchaseInspectionsCityPage(
  unique: PrePurchaseInspectionsUnique,
): CityServicePageConfig {
  return {
    ...PRE_PURCHASE_INSPECTIONS_CORE,
    ...unique,
    futureCityHubUrl: `/locations/${unique.citySlug}`,
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Pre-Purchase Inspections", href: "/services/pre-purchase-inspections" },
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

export const prePurchaseInspectionsMurrietaCa = createPrePurchaseInspectionsCityPage({
  cityName: "Murrieta",
  state: "CA",
  citySlug: "murrieta-ca",
  headline: "Pre-Purchase Inspections in Murrieta, CA",
  metaTitle: "Pre-Purchase Inspections in Murrieta, CA | All Around Mobile Home Services",
  metaDescription:
    "Murrieta manufactured home pre-purchase inspections: crawlspace evaluations, support and moisture notes, buyer-friendly reporting from All Around Mobile Home Services.",
  heroSupporting:
    "Murrieta buyers deserve a calm, inspection-first look beneath the home — graded lots, irrigation, and inland heat all shape crawlspace conditions. We document what we see, explain it in plain language, and flag when a specialist should follow up before close.",
  heroCaption: "Buyer-focused manufactured home inspections in Murrieta.",
  localIntroHeading: "Manufactured Home Pre-Purchase Inspections Near Murrieta",
  localIntroParagraphs: [
    "Listing photos rarely show cap crush, damp soil along one perimeter, or belly tears only visible from below. Older manufactured homes in Murrieta may still ‘show well’ upstairs while the crawl tells a fuller story mobile home buyers need before earnest money gets heavy.",
    "We treat the visit as buyer peace of mind — not a scare pitch. If routing also lines up with Temecula, Menifee, Wildomar, or Lake Elsinore, your inspection file still reflects this property’s crawl only.",
  ],
  serviceSummary:
    "Murrieta lots often combine hillside context with mature landscaping — we connect site habits to what we photograph under the chassis.",
  whyChooseHeading: "Why Murrieta Buyers Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home inspection experience",
      description:
        "We routinely inspect Southern California manufactured homes where grading and moisture behave unevenly.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description: "Findings trace back to what we observed below the floor — not hallway guesses.",
    },
    {
      icon: ClipboardList,
      title: "Clear communication and reporting",
      description:
        "Summaries and photos are organized so you can share them with agents or family calmly.",
    },
    {
      icon: Handshake,
      title: "Honest observations and recommendations",
      description:
        "We say when something is cosmetic, questionable, or clearly worth a repair bid — without drama.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description:
        "Heat cycles, soil movement, and typical pier layouts inform how we explain conditions.",
    },
  ],
  nearbySectionHeading: "Pre-Purchase Inspections Near Murrieta",
  nearbySectionLead:
    "We often schedule Murrieta buyer inspections alongside Temecula, Menifee, Wildomar, and Lake Elsinore when calendars allow.",
  nearbyCities: [
    { label: "Temecula", href: ppiPath("temecula-ca") },
    { label: "Menifee", href: ppiPath("menifee-ca") },
    { label: "Wildomar", href: ppiPath("wildomar-ca") },
    { label: "Lake Elsinore", href: ppiPath("lake-elsinore-ca") },
  ],
  faqSectionHeading: "Murrieta Pre-Purchase Inspection FAQs",
  faqs: [
    {
      question: "What does a pre-purchase inspection include?",
      answer:
        "A structured under-home crawl visit plus observations on supports, moisture, skirting, ventilation, and notable floor-related clues — with photos and a written-style summary of findings. It complements your general home tour; it does not replace every specialty trade.",
    },
    {
      question: "Do you inspect underneath the Murrieta home?",
      answer:
        "Yes — the crawlspace is where manufactured home stories are most honest. We document pads, piers, belly, and obvious moisture patterns.",
    },
    {
      question: "Can inspections identify leveling or support concerns?",
      answer:
        "We note visible tilt, crush, spacing oddities, and interior symptoms we can relate to the crawl. Final leveling plans may still need a leveling contractor if you proceed — we clarify what we saw versus what they would measure.",
    },
    {
      question: "Will I receive photos or findings?",
      answer:
        "Yes — photo documentation and an organized findings summary are part of the buyer-friendly package.",
    },
    {
      question: "Do you service nearby areas around Murrieta for pre-purchase inspections?",
      answer:
        "Yes — we regularly coordinate with Temecula, Menifee, Wildomar, and Lake Elsinore. Share the listing address and escrow timing when you call.",
    },
  ],
  finalCtaHeadline: "Schedule a Pre-Purchase Inspection in Murrieta, CA",
  finalCtaSupporting:
    "Buying a manufactured home in Murrieta? Start with an under-home inspection from All Around Mobile Home Services.",
});

export const prePurchaseInspectionsTemeculaCa = createPrePurchaseInspectionsCityPage({
  cityName: "Temecula",
  state: "CA",
  citySlug: "temecula-ca",
  headline: "Pre-Purchase Inspections in Temecula, CA",
  metaTitle: "Pre-Purchase Inspections in Temecula, CA | All Around Mobile Home Services",
  metaDescription:
    "Temecula manufactured home pre-purchase inspections: crawlspace evaluations, buyer documentation, moisture and support notes from All Around Mobile Home Services.",
  heroSupporting:
    "Temecula’s market moves quickly, but manufactured home buyers still need time beneath the floor. We inspect crawls thoroughly, capture photos buyers can revisit, and keep language educational — not alarmist — as you weigh the purchase.",
  heroCaption: "Temecula buyer inspections under manufactured homes.",
  localIntroHeading: "Manufactured Home Pre-Purchase Inspections Near Temecula",
  localIntroParagraphs: [
    "Wine-country microclimates do not erase crawlspace moisture — thin vapor coverage, warm afternoons, and tight pier clusters still matter to a buyer’s risk picture. Mobile home purchases here benefit from someone who reads manufactured supports, not just drywall texture.",
    "We focus on what you cannot see from an open-house shuffle: bearing condition, belly integrity, venting, and musty patterns. Murrieta, Wildomar, Menifee, or Winchester may share our week — your Temecula report still stands on this crawl alone.",
  ],
  serviceSummary:
    "Temecula inspections often highlight marriage-line areas and modest crawl heights — we note access limits honestly in findings.",
  whyChooseHeading: "Why Temecula Buyers Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home inspection experience",
      description: "Community lots and custom parcels both get the same crawl discipline.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description:
        "We build observations from soil, plastic, and pier reality — not vibes from the living room.",
    },
    {
      icon: ClipboardList,
      title: "Clear communication and reporting",
      description: "Findings read cleanly for busy buyers coordinating lenders and agents.",
    },
    {
      icon: Handshake,
      title: "Honest observations and recommendations",
      description:
        "You hear what is routine wear versus what deserves a follow-up quote before close.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description: "We translate inland conditions into buyer-friendly context.",
    },
  ],
  nearbySectionHeading: "Pre-Purchase Inspections Near Temecula",
  nearbySectionLead:
    "Temecula buyer visits frequently align with Murrieta, Wildomar, Menifee, and Winchester scheduling.",
  nearbyCities: [
    { label: "Murrieta", href: ppiPath("murrieta-ca") },
    { label: "Wildomar", href: ppiPath("wildomar-ca") },
    { label: "Menifee", href: ppiPath("menifee-ca") },
    { label: "Winchester", href: ppiPath("winchester-ca") },
  ],
  faqSectionHeading: "Temecula Pre-Purchase Inspection FAQs",
  faqs: [
    {
      question: "What does a pre-purchase inspection include?",
      answer:
        "Crawlspace access permitting, we review supports, moisture, skirting, ventilation, and notable floor-related symptoms — with photos and a clear summary. It helps you decide with eyes open before closing.",
    },
    {
      question: "Do you inspect underneath the Temecula home?",
      answer:
        "Yes — manufactured home due diligence starts below the chassis; that is where we spend structured time.",
    },
    {
      question: "Can inspections identify leveling or support concerns?",
      answer:
        "We document visible pier and pad issues, soft-span hints, and interior clues we can tie to the crawl. Specialty leveling contractors may still quantify lifts if you buy — we clarify what inspection confirmed.",
    },
    {
      question: "Will I receive photos or findings?",
      answer: "Yes — documentation is standard so you can compare notes after emotions settle.",
    },
    {
      question: "Do you coordinate Temecula with Murrieta, Wildomar, Menifee, and Winchester?",
      answer:
        "Often — share listing access and contingency dates when booking for practical regional timing.",
    },
  ],
  finalCtaHeadline: "Schedule a Pre-Purchase Inspection in Temecula, CA",
  finalCtaSupporting:
    "Need buyer peace of mind before you offer? Call All Around Mobile Home Services in Temecula.",
});

export const prePurchaseInspectionsMenifeeCa = createPrePurchaseInspectionsCityPage({
  cityName: "Menifee",
  state: "CA",
  citySlug: "menifee-ca",
  headline: "Pre-Purchase Inspections in Menifee, CA",
  metaTitle: "Pre-Purchase Inspections in Menifee, CA | All Around Mobile Home Services",
  metaDescription:
    "Menifee manufactured home pre-purchase inspections: crawlspace photos, support evaluations, moisture notes for buyers from All Around Mobile Home Services.",
  heroSupporting:
    "Menifee manufactured home sales mix community living with private lots — either way, buyers need a crawl they can understand. We inspect below the home, summarize honestly, and keep recommendations proportional to what photos show.",
  heroCaption: "Pre-purchase crawl inspections for Menifee buyers.",
  localIntroHeading: "Manufactured Home Pre-Purchase Inspections Near Menifee",
  localIntroParagraphs: [
    "Irrigation and mature trees can keep one crawl perimeter damp while the rest reads ‘fine’ at a glance. Older mobile homes may present shiny kitchens upstairs and tired belly plastic downstairs — both deserve daylight before purchase.",
    "Our tone stays buyer-oriented: educational summaries, no fear selling. Murrieta, Perris, Sun City, or Lake Elsinore may fall on shared routes — your Menifee inspection narrative stays local to this unit.",
  ],
  serviceSummary:
    "Park rules sometimes shape access — we confirm gate or escort needs when you book so inspection day stays smooth.",
  whyChooseHeading: "Why Menifee Buyers Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home inspection experience",
      description: "Parks and fee-simple lots both get thorough manufactured-home crawl attention.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description: "We photograph supports and moisture paths buyers actually need to see.",
    },
    {
      icon: ClipboardList,
      title: "Clear communication and reporting",
      description: "Summaries work for agents, lenders’ curiosity questions, and family reviewers.",
    },
    {
      icon: Handshake,
      title: "Honest observations and recommendations",
      description:
        "If something is uncertain, we label it that way — not as a guaranteed disaster.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description: "We speak plainly about perimeter damp and typical Inland Empire pier layouts.",
    },
  ],
  nearbySectionHeading: "Pre-Purchase Inspections Near Menifee",
  nearbySectionLead:
    "Menifee buyer inspections often run on loops that include Murrieta, Perris, Sun City, and Lake Elsinore.",
  nearbyCities: [
    { label: "Murrieta", href: ppiPath("murrieta-ca") },
    { label: "Perris", href: ppiPath("perris-ca") },
    { label: "Sun City", href: ppiPath("sun-city-ca") },
    { label: "Lake Elsinore", href: ppiPath("lake-elsinore-ca") },
  ],
  faqSectionHeading: "Menifee Pre-Purchase Inspection FAQs",
  faqs: [
    {
      question: "What does a pre-purchase inspection include?",
      answer:
        "Structured crawl review, support and moisture observations, skirting and vent checks, photos, and a findings summary tailored for manufactured home buyers.",
    },
    {
      question: "Do you inspect underneath the Menifee home?",
      answer: "Yes — under-home access is the core of meaningful manufactured home due diligence.",
    },
    {
      question: "Can inspections identify leveling or support concerns?",
      answer:
        "We capture visible pier, pad, and spacing issues plus interior symptoms that correlate. Further leveling quotes may still be needed — we separate observation from contractor scope.",
    },
    {
      question: "Will I receive photos or findings?",
      answer: "Yes — documentation helps you revisit conditions after touring multiple listings.",
    },
    {
      question: "Do you schedule Menifee with Murrieta, Perris, Sun City, and Lake Elsinore?",
      answer:
        "Regularly — mention HOA or park access rules when booking for cleaner regional coordination.",
    },
  ],
  finalCtaHeadline: "Schedule a Pre-Purchase Inspection in Menifee, CA",
  finalCtaSupporting:
    "Offer pending? Book All Around Mobile Home Services for a Menifee crawl review.",
});

export const prePurchaseInspectionsWildomarCa = createPrePurchaseInspectionsCityPage({
  cityName: "Wildomar",
  state: "CA",
  citySlug: "wildomar-ca",
  headline: "Pre-Purchase Inspections in Wildomar, CA",
  metaTitle: "Pre-Purchase Inspections in Wildomar, CA | All Around Mobile Home Services",
  metaDescription:
    "Wildomar manufactured home pre-purchase inspections: rural-lot crawl reviews, buyer reporting, moisture and support notes from All Around Mobile Home Services.",
  heroSupporting:
    "Wildomar buyers on larger or wind-exposed lots still need the same under-home clarity as tighter communities. We crawl, photograph, and summarize — keeping tone professional and non-alarmist while you decide if the listing fits your budget.",
  heroCaption: "Buyer inspections beneath Wildomar manufactured homes.",
  localIntroHeading: "Manufactured Home Pre-Purchase Inspections Near Wildomar",
  localIntroParagraphs: [
    "Grass can grow tall under skirting until a sale forces a look — mobile home buyers should not inherit mystery moisture or post-close pier surprises. A pre-purchase crawl visit turns ‘I think it is fine’ into documented fact.",
    "We respect that you may be weighing multiple inland listings. Murrieta, Temecula, Lake Elsinore, or Menifee may share our route later in the week — each inspection report still isolates this Wildomar crawl.",
  ],
  serviceSummary:
    "Wind and drainage habits here can skew damp to one side — we document asymmetry buyers can understand.",
  whyChooseHeading: "Why Wildomar Buyers Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home inspection experience",
      description:
        "Rural parcels and community streets both get calm, thorough crawl documentation.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description:
        "Observations start beneath the chassis — where manufactured homes keep secrets.",
    },
    {
      icon: ClipboardList,
      title: "Clear communication and reporting",
      description: "You leave with readable notes instead of jargon soup.",
    },
    {
      icon: Handshake,
      title: "Honest observations and recommendations",
      description:
        "We recommend specialists when appropriate — without turning every scuff into panic.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description: "Typical pier aging and skirting wear get explained in buyer-friendly terms.",
    },
  ],
  nearbySectionHeading: "Pre-Purchase Inspections Near Wildomar",
  nearbySectionLead:
    "Wildomar buyer visits often batch with Murrieta, Temecula, Lake Elsinore, and Menifee when access is confirmed.",
  nearbyCities: [
    { label: "Murrieta", href: ppiPath("murrieta-ca") },
    { label: "Temecula", href: ppiPath("temecula-ca") },
    { label: "Lake Elsinore", href: ppiPath("lake-elsinore-ca") },
    { label: "Menifee", href: ppiPath("menifee-ca") },
  ],
  faqSectionHeading: "Wildomar Pre-Purchase Inspection FAQs",
  faqs: [
    {
      question: "What does a pre-purchase inspection include?",
      answer:
        "Crawlspace-focused review of supports, moisture, skirting, vents, and notable symptoms tied to the floor system — plus photos and a summary for buyers.",
    },
    {
      question: "Do you inspect underneath the Wildomar home?",
      answer: "Yes — that is the heart of manufactured home due diligence before purchase.",
    },
    {
      question: "Can inspections identify leveling or support concerns?",
      answer:
        "We record visible stack, pad, and spacing issues and relate them to what you feel inside. Leveling contractors may quantify next steps if you proceed.",
    },
    {
      question: "Will I receive photos or findings?",
      answer: "Yes — visual documentation supports confident decisions with agents or family.",
    },
    {
      question: "Do you schedule Wildomar with Murrieta, Temecula, Lake Elsinore, and Menifee?",
      answer:
        "Often — note dogs, gates, and side-yard clearance so regional routing stays realistic.",
    },
  ],
  finalCtaHeadline: "Schedule a Pre-Purchase Inspection in Wildomar, CA",
  finalCtaSupporting:
    "Considering a Wildomar manufactured home? Book an under-home inspection with All Around Mobile Home Services.",
});

export const prePurchaseInspectionsLakeElsinoreCa = createPrePurchaseInspectionsCityPage({
  cityName: "Lake Elsinore",
  state: "CA",
  citySlug: "lake-elsinore-ca",
  headline: "Pre-Purchase Inspections in Lake Elsinore, CA",
  metaTitle: "Pre-Purchase Inspections in Lake Elsinore, CA | All Around Mobile Home Services",
  metaDescription:
    "Lake Elsinore manufactured home pre-purchase inspections: hillside crawl reviews, buyer photos, moisture and support documentation from All Around Mobile Home Services.",
  heroSupporting:
    "Graded lots and lake-area humidity can concentrate moisture or eccentric loading under manufactured homes. We inspect crawls with buyer education in mind — clear photos, steady language, and smart flags when something needs a specialist.",
  heroCaption: "Pre-purchase inspections on Lake Elsinore manufactured home lots.",
  localIntroHeading: "Manufactured Home Pre-Purchase Inspections Near Lake Elsinore",
  localIntroParagraphs: [
    "View buyers often fall in love with elevation — the crawl may tell a different moisture or pier story worth knowing before appraisal and close. Older manufactured homes near the lake can show soft perimeter soils while the interior still photographs beautifully.",
    "We document slope context without exaggeration. Wildomar, Murrieta, Canyon Lake, or Perris may share scheduling bandwidth — your Lake Elsinore findings belong only to this address.",
  ],
  serviceSummary:
    "Downslope damp and vent patterns get noted so buyers understand seasonal behavior — not just today’s snapshot.",
  whyChooseHeading: "Why Lake Elsinore Buyers Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home inspection experience",
      description:
        "Hillside manufactured homes and modest crawls are familiar buyer education territory.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description:
        "We correlate what the ground is doing with what you feel upstairs when possible.",
    },
    {
      icon: ClipboardList,
      title: "Clear communication and reporting",
      description: "Summaries help distant co-buyers follow along without technical overload.",
    },
    {
      icon: Handshake,
      title: "Honest observations and recommendations",
      description: "We label uncertainty clearly — buyers deserve proportional concern.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description: "Lake microclimate talk stays practical and inspection-grounded.",
    },
  ],
  nearbySectionHeading: "Pre-Purchase Inspections Near Lake Elsinore",
  nearbySectionLead:
    "Lake Elsinore buyer inspections commonly coordinate with Wildomar, Murrieta, Canyon Lake, and Perris.",
  nearbyCities: [
    { label: "Wildomar", href: ppiPath("wildomar-ca") },
    { label: "Murrieta", href: ppiPath("murrieta-ca") },
    { label: "Canyon Lake", href: ppiPath("canyon-lake-ca") },
    { label: "Perris", href: ppiPath("perris-ca") },
  ],
  faqSectionHeading: "Lake Elsinore Pre-Purchase Inspection FAQs",
  faqs: [
    {
      question: "What does a pre-purchase inspection include?",
      answer:
        "Under-home review, support and moisture documentation, skirting and vent notes, photos, and a buyer-oriented findings summary for manufactured homes.",
    },
    {
      question: "Do you inspect underneath the Lake Elsinore home?",
      answer:
        "Yes — slope lots especially benefit from structured crawl photography before purchase.",
    },
    {
      question: "Can inspections identify leveling or support concerns?",
      answer:
        "We capture pier and pad evidence buyers should see and relate symptoms when visible. Leveling pros may still refine numbers after you own it.",
    },
    {
      question: "Will I receive photos or findings?",
      answer: "Yes — documentation is core to buyer peace of mind.",
    },
    {
      question: "Do you align Lake Elsinore with Wildomar, Murrieta, Canyon Lake, and Perris?",
      answer: "Yes — share steep driveway or gate details when booking for safer regional stops.",
    },
  ],
  finalCtaHeadline: "Schedule a Pre-Purchase Inspection in Lake Elsinore, CA",
  finalCtaSupporting:
    "Buying near the lake? Book All Around Mobile Home Services for a thorough crawl review.",
});

export const prePurchaseInspectionsHemetCa = createPrePurchaseInspectionsCityPage({
  cityName: "Hemet",
  state: "CA",
  citySlug: "hemet-ca",
  headline: "Pre-Purchase Inspections in Hemet, CA",
  metaTitle: "Pre-Purchase Inspections in Hemet, CA | All Around Mobile Home Services",
  metaDescription:
    "Hemet manufactured home pre-purchase inspections: San Jacinto Valley crawl evaluations, buyer reporting, support and moisture notes from All Around Mobile Home Services.",
  heroSupporting:
    "Valley heat ages wood posts and plastic belly while buyers tour in cool mornings. We crawl manufactured homes in Hemet with patience — photos, honest moisture notes, and calm guidance on what might matter before you waive contingencies.",
  heroCaption: "Valley buyer inspections under manufactured homes in Hemet.",
  localIntroHeading: "Manufactured Home Pre-Purchase Inspections Near Hemet",
  localIntroParagraphs: [
    "Mature landscaping and irrigation can hide damp soil along skirting through escrow — mobile home buyers benefit from someone who reads crawlspace soil honestly, not optimistically. Older units may still finance fine while needing maintenance clarity.",
    "We emphasize buyer education: what is typical wear, what deserves bids, what can wait. Menifee, Sun City, Winchester, or Perris may share our calendar — your Hemet file reflects only this inspection.",
  ],
  serviceSummary:
    "Valley crawls sometimes hold surprising debris — prep expectations get communicated before we slide under.",
  whyChooseHeading: "Why Hemet Buyers Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home inspection experience",
      description: "Parks and valley lots both receive detailed manufactured-home crawl review.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description: "Wood-at-grade and cap details are documented, not glossed over.",
    },
    {
      icon: ClipboardList,
      title: "Clear communication and reporting",
      description: "Findings stay organized for busy buyers juggling jobs and loan paperwork.",
    },
    {
      icon: Handshake,
      title: "Honest observations and recommendations",
      description:
        "We avoid catastrophizing normal aging — and we do not hide real red flags either.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description: "Desert-leaning dryness still meets irrigated damp — we explain both calmly.",
    },
  ],
  nearbySectionHeading: "Pre-Purchase Inspections Near Hemet",
  nearbySectionLead:
    "Hemet buyer inspections frequently coordinate with Menifee, Sun City, Winchester, and Perris valley routing.",
  nearbyCities: [
    { label: "Menifee", href: ppiPath("menifee-ca") },
    { label: "Sun City", href: ppiPath("sun-city-ca") },
    { label: "Winchester", href: ppiPath("winchester-ca") },
    { label: "Perris", href: ppiPath("perris-ca") },
  ],
  faqSectionHeading: "Hemet Pre-Purchase Inspection FAQs",
  faqs: [
    {
      question: "What does a pre-purchase inspection include?",
      answer:
        "Crawlspace inspection, support and moisture observations, skirting and vent review, photos, and a summary written for manufactured home buyers before purchase.",
    },
    {
      question: "Do you inspect underneath the Hemet home?",
      answer: "Yes — supports, pads, belly, and soil cues are part of the documented walkthrough.",
    },
    {
      question: "Can inspections identify leveling or support concerns?",
      answer:
        "We note crush, tilt, soft-span hints, and interior correlations. Leveling contractors can quantify if you move forward.",
    },
    {
      question: "Will I receive photos or findings?",
      answer: "Yes — you get visual and narrative documentation suited for family review.",
    },
    {
      question: "Do you link Hemet appointments with Menifee, Sun City, Winchester, and Perris?",
      answer:
        "Yes — share escrow deadlines and crawl access when booking for valley-efficient timing.",
    },
  ],
  finalCtaHeadline: "Schedule a Pre-Purchase Inspection in Hemet, CA",
  finalCtaSupporting:
    "Need under-home clarity before you buy in Hemet? Call All Around Mobile Home Services.",
});

export const prePurchaseInspectionsSunCityCa = createPrePurchaseInspectionsCityPage({
  cityName: "Sun City",
  state: "CA",
  citySlug: "sun-city-ca",
  headline: "Pre-Purchase Inspections in Sun City, CA",
  metaTitle: "Pre-Purchase Inspections in Sun City, CA | All Around Mobile Home Services",
  metaDescription:
    "Sun City manufactured home pre-purchase inspections: patient crawl reviews, buyer-friendly summaries, photos from All Around Mobile Home Services.",
  heroSupporting:
    "Sun City buyers — including those coordinating with adult children — deserve inspections explained clearly. We crawl beneath manufactured homes, capture thorough photos, and deliver findings without pressure or scare tactics.",
  heroCaption: "Calm, thorough pre-purchase inspections in Sun City.",
  localIntroHeading: "Manufactured Home Pre-Purchase Inspections Near Sun City",
  localIntroParagraphs: [
    "Active-adult communities still sell manufactured homes with real crawlspace histories. Peace of mind means knowing if moisture, supports, or skirting need attention — not learning it after keys and mover deposits.",
    "We keep communication patient and documentation shareable. Menifee, Hemet, Perris, or Murrieta may appear on regional calendars — your Sun City inspection remains its own buyer file.",
  ],
  serviceSummary:
    "HOA gate rules get confirmed up front so inspection day feels predictable, not rushed.",
  whyChooseHeading: "Why Sun City Buyers Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home inspection experience",
      description: "We respect mature-community access while still delivering full crawl review.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description: "Low crawls still receive structured photo coverage when access allows.",
    },
    {
      icon: ClipboardList,
      title: "Clear communication and reporting",
      description: "Summaries read well for remote family helping evaluate a purchase.",
    },
    {
      icon: Handshake,
      title: "Honest observations and recommendations",
      description: "We answer questions calmly — education is the goal.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description: "Typical community-lot moisture patterns are explained accessibly.",
    },
  ],
  nearbySectionHeading: "Pre-Purchase Inspections Near Sun City",
  nearbySectionLead:
    "Sun City buyer visits often align with Menifee, Hemet, Perris, and Murrieta appointment planning.",
  nearbyCities: [
    { label: "Menifee", href: ppiPath("menifee-ca") },
    { label: "Hemet", href: ppiPath("hemet-ca") },
    { label: "Perris", href: ppiPath("perris-ca") },
    { label: "Murrieta", href: ppiPath("murrieta-ca") },
  ],
  faqSectionHeading: "Sun City Pre-Purchase Inspection FAQs",
  faqs: [
    {
      question: "What does a pre-purchase inspection include?",
      answer:
        "Manufactured-home-focused crawl review, support and moisture notes, skirting and vent checks, photos, and a clear findings summary for buyers.",
    },
    {
      question: "Do you inspect underneath the Sun City home?",
      answer: "Yes — under-home conditions are documented whenever safe crawl access is available.",
    },
    {
      question: "Can inspections identify leveling or support concerns?",
      answer:
        "We capture visible structural clues buyers should weigh before closing. Leveling specialists may add measurements if you proceed.",
    },
    {
      question: "Will I receive photos or findings?",
      answer: "Yes — both are standard so you can review with confidence.",
    },
    {
      question: "Do you batch Sun City with Menifee, Hemet, Perris, and Murrieta?",
      answer: "Often — mention HOA parking or escort needs when booking for smoother coordination.",
    },
  ],
  finalCtaHeadline: "Schedule a Pre-Purchase Inspection in Sun City, CA",
  finalCtaSupporting:
    "Family helping with a Sun City purchase? Book All Around Mobile Home Services for a respectful crawl review.",
});

export const prePurchaseInspectionsPerrisCa = createPrePurchaseInspectionsCityPage({
  cityName: "Perris",
  state: "CA",
  citySlug: "perris-ca",
  headline: "Pre-Purchase Inspections in Perris, CA",
  metaTitle: "Pre-Purchase Inspections in Perris, CA | All Around Mobile Home Services",
  metaDescription:
    "Perris manufactured home pre-purchase inspections: I-215 corridor crawl reviews, buyer documentation, moisture and support notes from All Around Mobile Home Services.",
  heroSupporting:
    "Desert swings and storm runoff still shape crawlspace moisture in Perris. Buyers need under-home photos and plain-language summaries — we inspect manufactured supports thoroughly and keep the tone professional, not sensational.",
  heroCaption: "Buyer due diligence beneath Perris manufactured homes.",
  localIntroHeading: "Manufactured Home Pre-Purchase Inspections Near Perris",
  localIntroParagraphs: [
    "Fast growth can mean listings hide pier fatigue behind fresh paint. Mobile home buyers along the corridor benefit from crawl documentation before appraisal surprises or post-close regret.",
    "We separate observation from repair bids: you learn what we saw, not a construction sales pitch. Menifee, Lake Elsinore, Sun City, or Hemet may share a scheduling week — your Perris report stays address-specific.",
  ],
  serviceSummary:
    "Gravel pad moisture behavior after rain matters to buyers — we note soil cues honestly.",
  whyChooseHeading: "Why Perris Buyers Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home inspection experience",
      description: "Corridor communities and edges of town both get careful crawl attention.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description: "We work from pier-line reality — not listing copy.",
    },
    {
      icon: ClipboardList,
      title: "Clear communication and reporting",
      description: "Photos and summaries help you compare homes on your short list.",
    },
    {
      icon: Handshake,
      title: "Honest observations and recommendations",
      description: "If a specialist should follow up, we say why — calmly and specifically.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description: "Soil and moisture swings get explained in buyer-friendly language.",
    },
  ],
  nearbySectionHeading: "Pre-Purchase Inspections Near Perris",
  nearbySectionLead:
    "Perris buyer inspections often coordinate with Menifee, Lake Elsinore, Sun City, and Hemet along valley loops.",
  nearbyCities: [
    { label: "Menifee", href: ppiPath("menifee-ca") },
    { label: "Lake Elsinore", href: ppiPath("lake-elsinore-ca") },
    { label: "Sun City", href: ppiPath("sun-city-ca") },
    { label: "Hemet", href: ppiPath("hemet-ca") },
  ],
  faqSectionHeading: "Perris Pre-Purchase Inspection FAQs",
  faqs: [
    {
      question: "What does a pre-purchase inspection include?",
      answer:
        "Structured crawl access review, support and moisture documentation, skirting and vent observations, photos, and a buyer summary for manufactured homes.",
    },
    {
      question: "Do you inspect underneath the Perris home?",
      answer: "Yes — that is how buyers gain confidence beyond a casual walkthrough.",
    },
    {
      question: "Can inspections identify leveling or support concerns?",
      answer:
        "We document visible issues and relate interior clues. Leveling contractors may still fine-tune if you buy.",
    },
    {
      question: "Will I receive photos or findings?",
      answer: "Yes — standard documentation supports smart offers and contingency decisions.",
    },
    {
      question: "Do you schedule Perris with Menifee, Lake Elsinore, Sun City, and Hemet?",
      answer: "Regularly — share listing access and side-yard clearance when you book.",
    },
  ],
  finalCtaHeadline: "Schedule a Pre-Purchase Inspection in Perris, CA",
  finalCtaSupporting:
    "Offer window closing? Book All Around Mobile Home Services for a Perris crawl inspection.",
});

export const prePurchaseInspectionsCanyonLakeCa = createPrePurchaseInspectionsCityPage({
  cityName: "Canyon Lake",
  state: "CA",
  citySlug: "canyon-lake-ca",
  headline: "Pre-Purchase Inspections in Canyon Lake, CA",
  metaTitle: "Pre-Purchase Inspections in Canyon Lake, CA | All Around Mobile Home Services",
  metaDescription:
    "Canyon Lake manufactured home pre-purchase inspections: gated-community crawl reviews, buyer photos, moisture and support notes from All Around Mobile Home Services.",
  heroSupporting:
    "Lake communities mean gates, slopes, and humidity patterns buyers should understand before closing. We inspect manufactured home crawls with clear photos and steady reporting — educational tone, buyer-first priorities.",
  heroCaption: "Pre-purchase crawls for Canyon Lake manufactured home buyers.",
  localIntroHeading: "Manufactured Home Pre-Purchase Inspections Near Canyon Lake",
  localIntroParagraphs: [
    "Steep drives and tight side yards can make crawls awkward — they still deserve documentation, not optimism. Older manufactured homes near the water may show moisture or vent issues a showroom tour skips.",
    "We plan access respectfully with HOA rules in mind. Lake Elsinore, Menifee, Wildomar, or Perris may share crew timing — your Canyon Lake findings reference only this crawl.",
  ],
  serviceSummary:
    "Slope and microclimate context gets written so buyers understand seasonal behavior, not just one dry afternoon.",
  whyChooseHeading: "Why Canyon Lake Buyers Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home inspection experience",
      description: "Gated hillsides and modest clearances are familiar inspection environments.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description: "We still prioritize beneath-the-floor evidence when access allows.",
    },
    {
      icon: ClipboardList,
      title: "Clear communication and reporting",
      description: "Summaries help agents and co-buyers stay aligned on facts.",
    },
    {
      icon: Handshake,
      title: "Honest observations and recommendations",
      description: "We flag real concerns without turning every scratch into fear.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description: "Lake humidity and hillside runoff get explained accessibly.",
    },
  ],
  nearbySectionHeading: "Pre-Purchase Inspections Near Canyon Lake",
  nearbySectionLead:
    "Canyon Lake buyer inspections often ride with Lake Elsinore, Menifee, Wildomar, and Perris when access is preset.",
  nearbyCities: [
    { label: "Lake Elsinore", href: ppiPath("lake-elsinore-ca") },
    { label: "Menifee", href: ppiPath("menifee-ca") },
    { label: "Wildomar", href: ppiPath("wildomar-ca") },
    { label: "Perris", href: ppiPath("perris-ca") },
  ],
  faqSectionHeading: "Canyon Lake Pre-Purchase Inspection FAQs",
  faqs: [
    {
      question: "What does a pre-purchase inspection include?",
      answer:
        "Manufactured-home crawl review, support and moisture documentation, skirting and vent notes, photos, and buyer-oriented findings — coordinated with gate access when needed.",
    },
    {
      question: "Do you inspect underneath the Canyon Lake home?",
      answer: "Yes — under-home documentation is central to meaningful buyer due diligence.",
    },
    {
      question: "Can inspections identify leveling or support concerns?",
      answer:
        "We record pier and pad evidence buyers should know and connect symptoms when visible. Specialists may quantify further after purchase.",
    },
    {
      question: "Will I receive photos or findings?",
      answer: "Yes — both are included for confident decision-making.",
    },
    {
      question: "Do you coordinate Lake Elsinore, Menifee, Wildomar, and Perris for Canyon Lake?",
      answer: "Often — share visitor or gate steps early so regional routing avoids delays.",
    },
  ],
  finalCtaHeadline: "Schedule a Pre-Purchase Inspection in Canyon Lake, CA",
  finalCtaSupporting:
    "Buying inside the gates? Book All Around Mobile Home Services for a Canyon Lake crawl review.",
});

export const prePurchaseInspectionsWinchesterCa = createPrePurchaseInspectionsCityPage({
  cityName: "Winchester",
  state: "CA",
  citySlug: "winchester-ca",
  headline: "Pre-Purchase Inspections in Winchester, CA",
  metaTitle: "Pre-Purchase Inspections in Winchester, CA | All Around Mobile Home Services",
  metaDescription:
    "Winchester manufactured home pre-purchase inspections: rural-lot crawl reviews, buyer reporting tied to Temecula, Hemet, Menifee, and Murrieta routing.",
  heroSupporting:
    "Spread-out lots still need the same buyer diligence as tight parks. We crawl Winchester manufactured homes, document supports and moisture calmly, and deliver photos plus summaries suited for thoughtful purchase decisions.",
  heroCaption: "Rural buyer inspections under Winchester manufactured homes.",
  localIntroHeading: "Manufactured Home Pre-Purchase Inspections Near Winchester",
  localIntroParagraphs: [
    "Long gravel drives can mean crawls go unseen until a motivated buyer finally peers under — we encourage documenting conditions before wires transfer, not after movers arrive. Heat, wind, and irrigation still age skirting and belly plastic on rural parcels.",
    "We keep tone educational for first-time manufactured home buyers and seasoned homeowners alike. Temecula, Hemet, Menifee, and Murrieta corridor routing may align — your Winchester inspection file is still unique to this lot.",
  ],
  serviceSummary:
    "Access planning matters on larger parcels — we confirm gates, dogs, and crawl hatches when you schedule.",
  whyChooseHeading: "Why Winchester Buyers Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home inspection experience",
      description: "Rural manufactured homes and buyer-focused reporting go together here.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description: "We document pier lines buyers might not revisit until something fails.",
    },
    {
      icon: ClipboardList,
      title: "Clear communication and reporting",
      description: "Summaries help when multiple relatives weigh in on a property.",
    },
    {
      icon: Handshake,
      title: "Honest observations and recommendations",
      description: "Proportional language — no alarmism, no brushing off real issues.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description: "Inland conditions are explained plainly for confident offers.",
    },
  ],
  nearbySectionHeading: "Pre-Purchase Inspections Near Winchester",
  nearbySectionLead:
    "Winchester buyer inspections often bundle with Temecula, Hemet, Menifee, and Murrieta along practical routes.",
  nearbyCities: [
    { label: "Temecula", href: ppiPath("temecula-ca") },
    { label: "Hemet", href: ppiPath("hemet-ca") },
    { label: "Menifee", href: ppiPath("menifee-ca") },
    { label: "Murrieta", href: ppiPath("murrieta-ca") },
  ],
  faqSectionHeading: "Winchester Pre-Purchase Inspection FAQs",
  faqs: [
    {
      question: "What does a pre-purchase inspection include?",
      answer:
        "Crawlspace inspection with support and moisture notes, skirting and vent review, photos, and a buyer-friendly findings summary for manufactured homes.",
    },
    {
      question: "Do you inspect underneath the Winchester home?",
      answer: "Yes — rural lots still deserve the same under-home documentation as city parcels.",
    },
    {
      question: "Can inspections identify leveling or support concerns?",
      answer:
        "We photograph visible pier and pad conditions and note interior symptoms when they correlate. Leveling contractors may refine plans after closing if needed.",
    },
    {
      question: "Will I receive photos or findings?",
      answer: "Yes — documentation is part of buyer peace of mind on larger lots too.",
    },
    {
      question:
        "Do you travel the 79 corridor with Temecula, Hemet, Menifee, and Murrieta for inspections?",
      answer:
        "Yes — Winchester appointments commonly bundle with those cities. Share road access and pet details when booking.",
    },
  ],
  finalCtaHeadline: "Schedule a Pre-Purchase Inspection in Winchester, CA",
  finalCtaSupporting:
    "Considering a rural manufactured home? Book All Around Mobile Home Services in Winchester.",
});

/** All registered Pre-Purchase Inspections city pages (extend when adding cities). */
export const prePurchaseInspectionsCityPages: CityServicePageConfig[] = [
  prePurchaseInspectionsMurrietaCa,
  prePurchaseInspectionsTemeculaCa,
  prePurchaseInspectionsMenifeeCa,
  prePurchaseInspectionsWildomarCa,
  prePurchaseInspectionsLakeElsinoreCa,
  prePurchaseInspectionsHemetCa,
  prePurchaseInspectionsSunCityCa,
  prePurchaseInspectionsPerrisCa,
  prePurchaseInspectionsCanyonLakeCa,
  prePurchaseInspectionsWinchesterCa,
];
