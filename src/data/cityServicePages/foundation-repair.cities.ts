/**
 * Foundation Repair — city pages at `/services/foundation-repair/:citySlug`.
 * Hub: `/services/foundation-repair` (see `services.foundation-repair.tsx`).
 */
import {
  MapPin,
  ShieldCheck,
  HardHat,
  MapPinned,
  Move,
  Layers,
  BrickWall,
  Gauge,
  DoorClosed,
  AlertTriangle,
  Handshake,
  Eye,
  MessagesSquare,
} from "lucide-react";
import type { CityServicePageConfig } from "@/data/cityServicePageTypes";
import heroFoundationPhoto from "@/assets/work-foundation.jpg";

const frPath = (citySlug: string) => `/services/foundation-repair/${citySlug}` as const;

const FOUNDATION_REPAIR_CORE: Pick<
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
  serviceName: "Foundation Repair",
  serviceSlug: "foundation-repair",
  heroEyebrow: "Local mobile home service",
  primaryServicePageUrl: "/services/foundation-repair",
  heroImageSrc: heroFoundationPhoto,
  heroImageAlt:
    "Pier and support work beneath a manufactured home during foundation-related repairs",
  commonIssuesHeading: "Signs Your Manufactured Home Foundation May Need Attention",
  commonIssues: [
    {
      icon: Move,
      text: "Uneven or rolling floors that feel worse along certain walls or marriage lines.",
    },
    {
      icon: Layers,
      text: "Shifting or sinking supports — tilted pier stacks, uneven bearing, or new gaps at blocking.",
    },
    {
      icon: BrickWall,
      text: "Cracked cap blocks, crushed wood posts, or pier lines that no longer load evenly.",
    },
    {
      icon: Gauge,
      text: "Soft flooring symptoms: spongy spans, squeaks that track one direction, or low spots that return after quick fixes.",
    },
    {
      icon: DoorClosed,
      text: "Doors and windows that no longer align — sticking, daylight at corners, or trim opening in clusters.",
    },
    {
      icon: AlertTriangle,
      text: "Visible crawlspace deterioration: rot at wood contact, spalling pads, or moisture staining at supports.",
    },
  ],
  whatWeDoHeading: "What Our Foundation Repair Service Includes",
  whatWeDoIntro:
    "We start under the home. Manufactured home foundations are a support grid, not a monolithic slab — our notes tie interior symptoms to specific pier runs and pads.",
  whatWeDoItems: [
    "Under-home inspections with photo documentation of pier lines, pads, caps, and obvious movement patterns",
    "Pier and support evaluations relative to chassis loads and factory-intended bearing",
    "Foundation stabilization recommendations when supports need reinforcement, rebuild, or redistribution of load",
    "Pad replacement or remediation when concrete or composite pads cup, crack, or sink unevenly",
    "Support corrections when stacks can be made safe with measured adjustments and quality materials",
    "Crawlspace structural review to separate cosmetic symptoms from progressive chassis movement",
    "Reinforcement recommendations when marriage lines, outriggers, or beam paths show stress",
  ],
  whatWeDoNote:
    "You will hear what we measured, what failed, and what can wait — not a fear-based upsell. Structural work should match what the crawlspace actually shows.",
};

type FoundationRepairUnique = Omit<
  CityServicePageConfig,
  keyof typeof FOUNDATION_REPAIR_CORE | "breadcrumbs" | "trustBarItems" | "futureCityHubUrl"
>;

export function createFoundationRepairCityPage(
  unique: FoundationRepairUnique,
): CityServicePageConfig {
  return {
    ...FOUNDATION_REPAIR_CORE,
    ...unique,
    futureCityHubUrl: `/locations/${unique.citySlug}`,
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Foundation Repair", href: "/services/foundation-repair" },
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

export const foundationRepairMurrietaCa = createFoundationRepairCityPage({
  cityName: "Murrieta",
  state: "CA",
  citySlug: "murrieta-ca",
  headline: "Foundation Repair in Murrieta, CA",
  metaTitle: "Foundation Repair in Murrieta, CA | All Around Mobile Home Services",
  metaDescription:
    "Murrieta manufactured home foundation repair: pier work, pad issues, support stabilization, and crawlspace structural inspections from All Around Mobile Home Services.",
  heroSupporting:
    "When Murrieta soils cycle between wet winters and dry inland heat, manufactured home supports can settle unevenly. We inspect the crawlspace first, document load paths, and recommend stabilization that matches what is actually moving — not a generic quote from the curb.",
  heroCaption: "Under-home support and foundation-related work for Murrieta manufactured homes.",
  localIntroHeading: "Manufactured Home Foundation Repair Near Murrieta",
  localIntroParagraphs: [
    "Murrieta lots see real grade variation — hillsides, cut-and-fill pads, and irrigation that keeps one side of the home wetter than the other. Manufactured homes ride on a distributed pier grid, so small bearing changes indoors often trace back to specific stacks, caps, or pads under the chassis.",
    "Older manufactured homes may run decades-old blocking schedules that made sense when installed but are tired today. We focus on crawlspace evidence — crush, tilt, moisture at wood, and beam alignment — before talking about stabilization, pier replacement, or pad work.",
  ],
  serviceSummary:
    "Our process is inspection-led: walk the interior for symptoms, then verify pier heights and material condition beneath the home. You get a clear picture of what shifted, what is unsafe, and what can be staged if budget needs a phased plan.",
  whyChooseHeading: "Why Murrieta Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home foundation experience",
      description:
        "We work Murrieta crawlspaces regularly and understand how inland soils treat pads and pier stacks over time.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspections",
      description:
        "Photos and measurements come from under the home — not guesses from the living room floor alone.",
    },
    {
      icon: Handshake,
      title: "Honest structural guidance",
      description:
        "If supports are serviceable with minor corrections, we say so. When stacks or pads are failed, we show you why.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California mobile home expertise",
      description:
        "We speak plainly about manufactured home bearing, marriage lines, and what “stable enough” means for your site.",
    },
  ],
  nearbySectionHeading: "Foundation Repair Near Murrieta",
  nearbySectionLead:
    "We route Murrieta foundation visits alongside Temecula, Menifee, Wildomar, and Lake Elsinore when scheduling allows.",
  nearbyCities: [
    { label: "Temecula", href: frPath("temecula-ca") },
    { label: "Menifee", href: frPath("menifee-ca") },
    { label: "Wildomar", href: frPath("wildomar-ca") },
    { label: "Lake Elsinore", href: frPath("lake-elsinore-ca") },
  ],
  faqSectionHeading: "Murrieta Foundation Repair FAQs",
  faqs: [
    {
      question: "How do I know if my mobile home foundation needs repair in Murrieta?",
      answer:
        "Clustered symptoms matter: multiple sticking doors, a rolling floor plane, trim cracks that track a line, or new skirting stress often align with pier movement. We confirm with under-home notes — not a quick interior guess.",
    },
    {
      question: "Can damaged supports affect leveling?",
      answer:
        "Yes — crushed caps or sinking pads load the chassis unevenly. Sometimes supports must be rebuilt or replaced before any leveling plan is safe or durable.",
    },
    {
      question: "Do you inspect crawlspace supports?",
      answer:
        "Always. We review pier stacks, caps, pad edges, and beam contacts, and we flag moisture-related deterioration at wood touching grade.",
    },
    {
      question: "What causes manufactured home foundations to shift here?",
      answer:
        "Moisture cycling in soil, compaction under pads, landscaping changes, and aging materials all move that grid slowly. Murrieta’s heat and hillside lots can concentrate those effects on one corner or marriage line.",
    },
    {
      question: "Do you service nearby areas around Murrieta?",
      answer:
        "Yes — we regularly coordinate foundation work with Temecula, Menifee, Wildomar, and Lake Elsinore routing. Call with your address if you are on the edge of town.",
    },
  ],
  finalCtaHeadline: "Schedule Foundation Repair in Murrieta, CA",
  finalCtaSupporting:
    "Uneven floors or new gaps at supports? Start with a Murrieta crawlspace inspection from All Around Mobile Home Services.",
});

export const foundationRepairTemeculaCa = createFoundationRepairCityPage({
  cityName: "Temecula",
  state: "CA",
  citySlug: "temecula-ca",
  headline: "Foundation Repair in Temecula, CA",
  metaTitle: "Foundation Repair in Temecula, CA | All Around Mobile Home Services",
  metaDescription:
    "Temecula manufactured home foundation repair and stabilization: pier evaluation, pad failure, and structural crawlspace inspections by All Around Mobile Home Services.",
  heroSupporting:
    "Temecula mesa lots and afternoon winds stress manufactured home perimeters and the supports beneath them. We evaluate whether interior symptoms trace to specific pier lines — then outline stabilization options you can budget for with confidence.",
  heroCaption: "Structural support inspection and repair planning for Temecula manufactured homes.",
  localIntroHeading: "Manufactured Home Foundation Repair Near Temecula",
  localIntroParagraphs: [
    "Bench cuts and long drive grades can steer water toward one face of the home while the opposite side stays dry. That pattern loads piers unevenly and shows up inside as sloped halls or cabinet separation that seems to march down the marriage line.",
    "Sun-baked summers also test older cap material and shim packs. We treat Temecula jobs as engineering-minded crawlspace work: document first, then recommend pier replacement, pad work, or reinforcement only where measurements and material condition justify it.",
  ],
  serviceSummary:
    "Expect beam and pier photos tied to interior symptom maps — helpful when you are deciding between localized repair and broader stabilization.",
  whyChooseHeading: "Why Temecula Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Wind- and grade-aware assessments",
      description:
        "We account for exposure and drainage paths that concentrate load on specific support runs.",
    },
    {
      icon: Eye,
      title: "Measured crawlspace documentation",
      description:
        "You see what we see: failed stacks, cracked pads, and tilt patterns — not jargon alone.",
    },
    {
      icon: Handshake,
      title: "Straightforward structural calls",
      description:
        "We separate maintenance shims from failed bearing so you are not paying for theater.",
    },
    {
      icon: MessagesSquare,
      title: "Regional manufactured home experience",
      description:
        "Southern California soils and older install schedules are familiar territory for our crews.",
    },
  ],
  nearbySectionHeading: "Foundation Repair Near Temecula",
  nearbySectionLead:
    "Temecula structural routes often align with Murrieta, Wildomar, Menifee, and Winchester on the calendar.",
  nearbyCities: [
    { label: "Murrieta", href: frPath("murrieta-ca") },
    { label: "Wildomar", href: frPath("wildomar-ca") },
    { label: "Menifee", href: frPath("menifee-ca") },
    { label: "Winchester", href: frPath("winchester-ca") },
  ],
  faqSectionHeading: "Temecula Foundation Repair FAQs",
  faqs: [
    {
      question: "How do I know if my Temecula manufactured home foundation needs repair?",
      answer:
        "Look for symptom clusters after dry spells or wind events — rolling floors, doors that march out of square, or trim cracks that reopen. We verify against pier lines under the home.",
    },
    {
      question: "Can damaged supports affect leveling?",
      answer:
        "Absolutely. Leveling on failed caps or split posts loads the wrong contacts. We rebuild or replace unsound elements before stabilization or lift plans.",
    },
    {
      question: "Do you inspect crawlspace supports?",
      answer: "Yes — full pier, pad, and beam-contact review is standard before we recommend work.",
    },
    {
      question: "What causes mobile home foundations to shift in Temecula?",
      answer:
        "Soil moisture swings, hillside cuts, irrigation patterns, and decades of load on older blocking are common drivers. Wind can also stress perimeters that were already marginal.",
    },
    {
      question: "Do you service areas outside Temecula proper?",
      answer:
        "We align many structural visits with Murrieta, Wildomar, Menifee, and Winchester routing. Share your cross streets for coverage confirmation.",
    },
  ],
  finalCtaHeadline: "Schedule Foundation Repair in Temecula, CA",
  finalCtaSupporting:
    "Worried about sag or new cracking? Book a crawlspace-first review with All Around Mobile Home Services in Temecula.",
});

export const foundationRepairMenifeeCa = createFoundationRepairCityPage({
  cityName: "Menifee",
  state: "CA",
  citySlug: "menifee-ca",
  headline: "Foundation Repair in Menifee, CA",
  metaTitle: "Foundation Repair in Menifee, CA | All Around Mobile Home Services",
  metaDescription:
    "Menifee mobile home foundation repair: pier and pad evaluation, stabilization, and structural support work from All Around Mobile Home Services.",
  heroSupporting:
    "Menifee blends legacy parks and newer infill — foundation conditions vary by era and pad prep. We diagnose manufactured home supports from the crawlspace out and recommend stabilization that fits what your chassis actually needs.",
  heroCaption: "Foundation and support inspections for Menifee manufactured homes.",
  localIntroHeading: "Manufactured Home Foundation Repair Near Menifee",
  localIntroParagraphs: [
    "Tighter lots and active landscaping can keep moisture against one long wall while the opposite side dries hard. That asymmetry is a common driver of slow pier settlement and soft floor feel in manufactured homes.",
    "Sun City–adjacent neighborhoods and older Menifee streets often run support schedules that predate today’s inspection expectations. We still verify every pier line on site — anecdotal stories from Murrieta, Perris, Sun City, or Lake Elsinore never replace your measurements.",
  ],
  serviceSummary:
    "You will get a crawlspace note set that ties symptoms to bearing points — a better basis for pier replacement, pad swaps, or reinforcement than interior patchwork alone.",
  whyChooseHeading: "Why Menifee Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Park and infill variety",
      description:
        "We understand how different eras of Menifee installs behave under long-term load.",
    },
    {
      icon: Eye,
      title: "Inspection-led planning",
      description:
        "Stabilization scopes follow what failed in the crawlspace, not a standard package price.",
    },
    {
      icon: Handshake,
      title: "Honest staging options",
      description:
        "When safety allows phased work, we map what must happen first versus what can follow.",
    },
    {
      icon: MessagesSquare,
      title: "Clear structural communication",
      description:
        "Plain-language summaries help families and HOA or park offices stay aligned on scope.",
    },
  ],
  nearbySectionHeading: "Foundation Repair Near Menifee",
  nearbySectionLead:
    "Menifee foundation routes commonly tie to Murrieta, Perris, Sun City, and Lake Elsinore on the same scheduling weeks.",
  nearbyCities: [
    { label: "Murrieta", href: frPath("murrieta-ca") },
    { label: "Perris", href: frPath("perris-ca") },
    { label: "Sun City", href: frPath("sun-city-ca") },
    { label: "Lake Elsinore", href: frPath("lake-elsinore-ca") },
  ],
  faqSectionHeading: "Menifee Foundation Repair FAQs",
  faqs: [
    {
      question: "How do I know if my mobile home foundation needs repair in Menifee?",
      answer:
        "Interior symptom clusters plus crawlspace evidence decide it. We check for crushed caps, leaning stacks, and pad shear before recommending stabilization.",
    },
    {
      question: "Can damaged supports affect leveling?",
      answer:
        "Yes — leveling without fixing failed bearing transfers stress to neighboring piers. We correct supports first when needed.",
    },
    {
      question: "Do you inspect crawlspace supports?",
      answer: "Yes — including marriage-line areas and outriggers where twist often shows first.",
    },
    {
      question: "What causes manufactured homes to settle in Menifee?",
      answer:
        "Soil compaction, moisture against one face, vibration from nearby construction, and simply aging materials under steady load.",
    },
    {
      question: "Do you serve Sun City and edges toward Perris or Lake Elsinore?",
      answer:
        "Regularly — foundation crews batch Murrieta, Perris, Sun City, and Lake Elsinore with Menifee. Send your lot address for routing.",
    },
  ],
  finalCtaHeadline: "Schedule Foundation Repair in Menifee, CA",
  finalCtaSupporting:
    "Soft spans or new door bind? Book a Menifee crawlspace inspection with All Around Mobile Home Services.",
});

export const foundationRepairWildomarCa = createFoundationRepairCityPage({
  cityName: "Wildomar",
  state: "CA",
  citySlug: "wildomar-ca",
  headline: "Foundation Repair in Wildomar, CA",
  metaTitle: "Foundation Repair in Wildomar, CA | All Around Mobile Home Services",
  metaDescription:
    "Wildomar manufactured home foundation repair: pier replacement, pad stabilization, and structural support inspections from All Around Mobile Home Services.",
  heroSupporting:
    "Wildomar sits between foothill soils and valley floor moisture patterns — manufactured home supports can drift unevenly block by block. We document pier and pad reality under the chassis before proposing foundation stabilization.",
  heroCaption: "Structural foundation assessment for Wildomar manufactured homes.",
  localIntroHeading: "Manufactured Home Foundation Repair Near Wildomar",
  localIntroParagraphs: [
    "Drainage swales, horse properties, and long side yards can concentrate moisture on one corner while wind dries another. That sets up asymmetric settlement — the kind that reads as a low hallway or trim cracking along one marriage wing.",
    "Older homes may have pier lines spaced for budgets decades ago. We still verify spacing, cap condition, and beam contact in the crawlspace, then align recommendations with how Wildomar soils and grading behave on your specific parcel.",
  ],
  serviceSummary:
    "Structural plans here emphasize honest load mapping: where piers are low, where pads cup, and where reinforcement buys durability instead of cosmetic cover-ups.",
  whyChooseHeading: "Why Wildomar Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Corridor crawlspace familiarity",
      description:
        "Wildomar routing overlaps practical patterns we see toward Murrieta, Temecula, Lake Elsinore, and Menifee.",
    },
    {
      icon: Eye,
      title: "Evidence-based inspections",
      description: "Photos and structural notes come from beneath the home, not curb estimates.",
    },
    {
      icon: Handshake,
      title: "No blanket pier rebuilds",
      description: "Replace what failed; stabilize what can serve — we spell out the difference.",
    },
    {
      icon: MessagesSquare,
      title: "Rural-friendly logistics",
      description: "Gates, easements, and crawl hatches get confirmed before crews mobilize.",
    },
  ],
  nearbySectionHeading: "Foundation Repair Near Wildomar",
  nearbySectionLead:
    "Wildomar structural visits align with Murrieta, Temecula, Lake Elsinore, and Menifee routing for efficient crawlspace access days.",
  nearbyCities: [
    { label: "Murrieta", href: frPath("murrieta-ca") },
    { label: "Temecula", href: frPath("temecula-ca") },
    { label: "Lake Elsinore", href: frPath("lake-elsinore-ca") },
    { label: "Menifee", href: frPath("menifee-ca") },
  ],
  faqSectionHeading: "Wildomar Foundation Repair FAQs",
  faqs: [
    {
      question: "How do I know if my Wildomar mobile home foundation needs repair?",
      answer:
        "Pair interior clues with crawlspace findings: tilted stacks, cracked pads, moisture at posts. One sticky door alone is not always structural — clusters plus pier evidence tell the story.",
    },
    {
      question: "Can damaged supports affect leveling?",
      answer:
        "Yes. Failed caps or split posts change how loads travel. We fix bearing problems before discussing plane corrections.",
    },
    {
      question: "Do you inspect crawlspace supports?",
      answer: "Yes — including ground contact and wood at grade where moisture rots hide.",
    },
    {
      question: "What causes foundations to shift near Wildomar?",
      answer:
        "Seasonal moisture changes, hillside grading, long dry spells, and aging pier materials under steady manufactured home loads.",
    },
    {
      question:
        "Do you travel toward Murrieta, Temecula, Lake Elsinore, or Menifee on the same trips?",
      answer:
        "Often — many stabilization assessments share that routing week. Call with access notes for your lot.",
    },
  ],
  finalCtaHeadline: "Schedule Foundation Repair in Wildomar, CA",
  finalCtaSupporting:
    "Concerns under the home? Schedule a Wildomar structural crawlspace review with All Around Mobile Home Services.",
});

export const foundationRepairLakeElsinoreCa = createFoundationRepairCityPage({
  cityName: "Lake Elsinore",
  state: "CA",
  citySlug: "lake-elsinore-ca",
  headline: "Foundation Repair in Lake Elsinore, CA",
  metaTitle: "Foundation Repair in Lake Elsinore, CA | All Around Mobile Home Services",
  metaDescription:
    "Lake Elsinore manufactured home foundation repair: pier and pad stabilization, structural crawlspace inspections, and honest recommendations from All Around Mobile Home Services.",
  heroSupporting:
    "Lake-effect gusts, bench grades, and seasonal moisture swings load manufactured home foundations unevenly here. We inspect supports under the chassis and recommend stabilization tied to measured movement — not speculation from the street.",
  heroCaption: "Foundation support evaluation for Lake Elsinore manufactured homes.",
  localIntroHeading: "Manufactured Home Foundation Repair Near Lake Elsinore",
  localIntroParagraphs: [
    "Homes near the bowl can see grit and wind stress at the perimeter while crawlspace edges dry at different rates than shaded sides. Foundation symptoms often track those microclimate differences before owners notice obvious pier tilt from outside.",
    "View lots may twist the chassis when one end loads hotter than the other. We identify low pier runs, cupped pads, and beam stress so reinforcement or replacement targets the real failure — especially when scheduling lines up with Wildomar, Murrieta, Canyon Lake, or Perris routing.",
  ],
  serviceSummary:
    "Structural work near the lake emphasizes moisture context with hard pier data — helpful when seasonal humidity amplifies minor interior clues.",
  whyChooseHeading: "Why Lake Elsinore Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Bench and bowl experience",
      description:
        "We understand how lake-adjacent exposure changes pad and pier behavior compared with flat inland lots.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first process",
      description:
        "Documentation happens under the home — where manufactured home foundations actually live.",
    },
    {
      icon: Handshake,
      title: "Measured recommendations",
      description:
        "You will see which stacks are failed versus merely out of tolerance before approving scope.",
    },
    {
      icon: MessagesSquare,
      title: "Inland Southern California expertise",
      description: "Older installs and modern chassis both get the same honest bearing review.",
    },
  ],
  nearbySectionHeading: "Foundation Repair Near Lake Elsinore",
  nearbySectionLead:
    "Lake Elsinore foundation assessments frequently ride with Wildomar, Murrieta, Canyon Lake, and Perris when crews are already in the corridor.",
  nearbyCities: [
    { label: "Wildomar", href: frPath("wildomar-ca") },
    { label: "Murrieta", href: frPath("murrieta-ca") },
    { label: "Canyon Lake", href: frPath("canyon-lake-ca") },
    { label: "Perris", href: frPath("perris-ca") },
  ],
  faqSectionHeading: "Lake Elsinore Foundation Repair FAQs",
  faqs: [
    {
      question: "How do I know if my mobile home foundation needs repair near Lake Elsinore?",
      answer:
        "Track interior symptoms after windy or humid stretches, then verify in the crawlspace. We map rolls, low zones, and failed contacts to specific pier lines.",
    },
    {
      question: "Can damaged supports affect leveling?",
      answer:
        "Yes — unstable stacks make any plane correction unreliable. We address failed bearing before stabilization or lift conversations.",
    },
    {
      question: "Do you inspect crawlspace supports?",
      answer: "Always — pad edges, cap crush, and wood at grade included.",
    },
    {
      question: "What causes manufactured home foundations to shift here?",
      answer:
        "Moisture gradients, wind-driven perimeter stress, soil stiffening after storms, and years of load on aging materials.",
    },
    {
      question: "Do you coordinate with Wildomar, Murrieta, Canyon Lake, and Perris routing?",
      answer:
        "Yes — many structural visits share that week. Mention gate or hillside access when you book.",
    },
  ],
  finalCtaHeadline: "Schedule Foundation Repair in Lake Elsinore, CA",
  finalCtaSupporting:
    "Uneven bearing or new sag? Start with a Lake Elsinore crawlspace inspection from All Around Mobile Home Services.",
});

export const foundationRepairHemetCa = createFoundationRepairCityPage({
  cityName: "Hemet",
  state: "CA",
  citySlug: "hemet-ca",
  headline: "Foundation Repair in Hemet, CA",
  metaTitle: "Foundation Repair in Hemet, CA | All Around Mobile Home Services",
  metaDescription:
    "Hemet manufactured home foundation repair: aged pier and pad work, stabilization, and crawlspace structural inspections from All Around Mobile Home Services.",
  heroSupporting:
    "San Jacinto Valley heat cycles age caps, shims, and wood posts faster than many owners realize. We evaluate manufactured home supports with an eye toward long-term stabilization — not quick shims that telegraph failure next summer.",
  heroCaption: "Structural foundation inspection for Hemet manufactured homes.",
  localIntroHeading: "Manufactured Home Foundation Repair Near Hemet",
  localIntroParagraphs: [
    "Older parks and mature trees can keep one side of the home damp while the other bakes — classic setup for uneven pier settlement and soft floor feel. Manufactured homes on tight blocking budgets from decades ago are common here.",
    "We still treat every crawlspace as unique: measure twist, document crush at caps, and separate moisture-related deterioration from simple shrinkage. That discipline matters whether your neighbors compare notes with Menifee, Sun City, Winchester, or Perris.",
  ],
  serviceSummary:
    "Valley work often includes pad replacement and post-and-cap rebuilds — we sequence stabilization so safe bearing returns before cosmetic interior fixes.",
  whyChooseHeading: "Why Hemet Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Legacy home experience",
      description: "We know how decades of inland heat treat pier materials common in Hemet parks.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspections",
      description: "Structural calls come from what we touch and photograph beneath the chassis.",
    },
    {
      icon: Handshake,
      title: "Honest repair boundaries",
      description:
        "If a phased plan is safe, we outline it — not push a single-scope rebuild by default.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured homes",
      description:
        "From marriage-line stress to outrigger fatigue, we speak the vocabulary clearly.",
    },
  ],
  nearbySectionHeading: "Foundation Repair Near Hemet",
  nearbySectionLead:
    "Hemet stabilization routes often batch Menifee, Sun City, Winchester, and Perris for valley-efficient scheduling.",
  nearbyCities: [
    { label: "Menifee", href: frPath("menifee-ca") },
    { label: "Sun City", href: frPath("sun-city-ca") },
    { label: "Winchester", href: frPath("winchester-ca") },
    { label: "Perris", href: frPath("perris-ca") },
  ],
  faqSectionHeading: "Hemet Foundation Repair FAQs",
  faqs: [
    {
      question: "How do I know if my Hemet mobile home foundation needs repair?",
      answer:
        "Look for progressive sag — trim that will not stay tight, doors that worsen each summer, or spongy spans that follow a line. We verify causes in the crawlspace.",
    },
    {
      question: "Can damaged supports affect leveling?",
      answer:
        "Extremely common with brittle stacks. We rebuild failed bearing so stabilization or leveling lasts.",
    },
    {
      question: "Do you inspect crawlspace supports?",
      answer:
        "Yes — wood at grade and spalling pads get the same attention as steel and block stacks.",
    },
    {
      question: "What causes manufactured home foundations to shift in the valley?",
      answer:
        "Clay-like moisture swings, irrigation patterns, compaction, and simple years under load on older materials.",
    },
    {
      question: "Do you connect Hemet work with Menifee, Sun City, Winchester, and Perris?",
      answer:
        "Regularly — share park or parcel access details and we will confirm the next structural routing window.",
    },
  ],
  finalCtaHeadline: "Schedule Foundation Repair in Hemet, CA",
  finalCtaSupporting:
    "Worried about aging supports? Book a Hemet crawlspace structural inspection with All Around Mobile Home Services.",
});

export const foundationRepairSunCityCa = createFoundationRepairCityPage({
  cityName: "Sun City",
  state: "CA",
  citySlug: "sun-city-ca",
  headline: "Foundation Repair in Sun City, CA",
  metaTitle: "Foundation Repair in Sun City, CA | All Around Mobile Home Services",
  metaDescription:
    "Sun City manufactured home foundation repair: careful pier and pad assessments, stabilization plans, and crawlspace inspections from All Around Mobile Home Services.",
  heroSupporting:
    "Sun City homes deserve calm, well-explained structural guidance. We inspect manufactured home supports thoroughly, recommend stabilization only where crawlspace evidence supports it, and keep communication patient and clear.",
  heroCaption: "Foundation repair assessments tailored for Sun City manufactured homes.",
  localIntroHeading: "Manufactured Home Foundation Repair Near Sun City",
  localIntroParagraphs: [
    "Uniform lots can hide slow settlement until doors scrape or a hall feels lower every year. Manufactured homes on older pads may look fine from the street while caps compress quietly under the marriage line.",
    "Because residents often coordinate with family in Menifee, Hemet, Perris, or Murrieta, we still anchor every plan in your pier photos — neighbor stories inform context, not scope.",
  ],
  serviceSummary:
    "Expect conservative structural language: what is urgent for safety, what can follow in a second phase, and what is stable enough to monitor.",
  whyChooseHeading: "Why Sun City Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Active-adult community pacing",
      description:
        "We respect HOA or park paperwork and explain scopes for households coordinating remotely.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspections",
      description: "Bearing decisions come from under the home — the only place they are reliable.",
    },
    {
      icon: Handshake,
      title: "Trust-focused recommendations",
      description: "No fear selling — if supports are serviceable, we document why.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California expertise",
      description:
        "Manufactured home grids, pads, and pier replacements are familiar structural territory.",
    },
  ],
  nearbySectionHeading: "Foundation Repair Near Sun City",
  nearbySectionLead:
    "Sun City structural visits often align with Menifee, Hemet, Perris, and Murrieta routing for practical appointment timing.",
  nearbyCities: [
    { label: "Menifee", href: frPath("menifee-ca") },
    { label: "Hemet", href: frPath("hemet-ca") },
    { label: "Perris", href: frPath("perris-ca") },
    { label: "Murrieta", href: frPath("murrieta-ca") },
  ],
  faqSectionHeading: "Sun City Foundation Repair FAQs",
  faqs: [
    {
      question: "How do I know if my Sun City mobile home foundation needs repair?",
      answer:
        "Watch for gradual changes that cluster — hall slope, multiple sticky doors, trim that will not stay caulked. We confirm against pier and pad evidence beneath the home.",
    },
    {
      question: "Can damaged supports affect leveling?",
      answer:
        "Yes — brittle or leaning stacks distort any leveling plan. We correct structural bearing first when needed.",
    },
    {
      question: "Do you inspect crawlspace supports?",
      answer: "Yes — with attention to modest crawl heights common in mature communities.",
    },
    {
      question: "What causes manufactured homes to settle in Sun City?",
      answer:
        "Long-term load on older pads, moisture against one perimeter face, and normal soil movement under inland conditions.",
    },
    {
      question: "Do you schedule with Menifee, Hemet, Perris, and Murrieta on the same weeks?",
      answer:
        "Often — that routing keeps waits reasonable. Call with gate or carport access notes.",
    },
  ],
  finalCtaHeadline: "Schedule Foundation Repair in Sun City, CA",
  finalCtaSupporting:
    "Want a careful structural read without pressure? Book All Around Mobile Home Services in Sun City.",
});

export const foundationRepairPerrisCa = createFoundationRepairCityPage({
  cityName: "Perris",
  state: "CA",
  citySlug: "perris-ca",
  headline: "Foundation Repair in Perris, CA",
  metaTitle: "Foundation Repair in Perris, CA | All Around Mobile Home Services",
  metaDescription:
    "Perris manufactured home foundation repair: pier and pad evaluation, crawlspace stabilization plans, and honest structural guidance from All Around Mobile Home Services along the I-215 corridor.",
  heroSupporting:
    "Perris mixes rapid growth with older pad and pier generations that assumed milder moisture swings. When storms rewrite soil stiffness in a few days, crawlspace supports tell the story first — tilt, crush, and beam misalignment we document before recommending stabilization.",
  heroCaption: "Structural foundation assessments for Perris manufactured homes.",
  localIntroHeading: "Manufactured Home Foundation Repair Near Perris",
  localIntroParagraphs: [
    "Lots along the I-215 corridor and rail-adjacent pockets often see eccentric loading, long irrigation runs, and gravel pads that shed water unevenly. Manufactured homes on those sites can show progressive sag or marriage-line stress while exterior skirting still looks straight.",
    "We correlate interior clusters with pier measurements and pad condition — separating vibration-adjacent wear from moisture-softened bearing. When crews move through Menifee, Lake Elsinore, Sun City, or Hemet the same week, we use that rhythm so structural visits stay practical, not improvised one-offs.",
  ],
  serviceSummary:
    "Perris work frequently overlaps pad perimeter checks and drainage context — stabilization plans should survive the next wet winter, not just this month’s dry crawlspace.",
  whyChooseHeading: "Why Perris Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Corridor routing experience",
      description:
        "We book manufactured home foundation inspections along the same Menifee, Lake Elsinore, Sun City, and Hemet loops you already drive for errands.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspections",
      description:
        "Structural decisions come from cap crush, stack tilt, and wood at grade — photographed and explained.",
    },
    {
      icon: Handshake,
      title: "Honest stabilization scope",
      description:
        "If runoff or one wet corner is driving asymmetry, we name it — not hide behind a generic pier package.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured homes",
      description:
        "Grids, pads, pier replacements, and reinforcement options are familiar vocabulary under Perris chassis.",
    },
  ],
  nearbySectionHeading: "Foundation Repair Near Perris",
  nearbySectionLead:
    "Perris structural visits often batch with Menifee, Lake Elsinore, Sun City, and Hemet for valley-efficient scheduling.",
  nearbyCities: [
    { label: "Menifee", href: frPath("menifee-ca") },
    { label: "Lake Elsinore", href: frPath("lake-elsinore-ca") },
    { label: "Sun City", href: frPath("sun-city-ca") },
    { label: "Hemet", href: frPath("hemet-ca") },
  ],
  faqSectionHeading: "Perris Foundation Repair FAQs",
  faqs: [
    {
      question: "How do I know if my mobile home foundation needs repair in Perris?",
      answer:
        "Watch for symptoms that worsen after rain cycles: trim that opens in spring, doors that drift, or soft floors that track toward one pier line. We confirm causes beneath the chassis with notes you can keep.",
    },
    {
      question: "Can damaged supports affect leveling?",
      answer:
        "Yes — failed stacks distort any lift plan. We rebuild or replace unsound bearing so later leveling or stabilization holds.",
    },
    {
      question: "Do you inspect crawlspace supports?",
      answer:
        "Always — including post-storm conditions that test gravel pad edges common on Perris lots.",
    },
    {
      question: "What causes manufactured home foundations to shift near Perris?",
      answer:
        "Soil moisture swings, compaction, irrigation patterns, long-term load on aging caps and wood, and vibration-adjacent fatigue on some parcels.",
    },
    {
      question:
        "Do you coordinate foundation visits with Menifee, Lake Elsinore, Sun City, and Hemet?",
      answer:
        "Yes — share your street address and access notes when you book; we often align Perris inspections with those routes when it shortens wait times.",
    },
  ],
  finalCtaHeadline: "Schedule Foundation Repair in Perris, CA",
  finalCtaSupporting:
    "Seeing new gaps after wet weather? Book a Perris crawlspace structural assessment with All Around Mobile Home Services.",
});

export const foundationRepairCanyonLakeCa = createFoundationRepairCityPage({
  cityName: "Canyon Lake",
  state: "CA",
  citySlug: "canyon-lake-ca",
  headline: "Foundation Repair in Canyon Lake, CA",
  metaTitle: "Foundation Repair in Canyon Lake, CA | All Around Mobile Home Services",
  metaDescription:
    "Canyon Lake manufactured home foundation repair: hillside pier checks, pad and support stabilization, and gated-community crawlspace inspections from All Around Mobile Home Services.",
  heroSupporting:
    "Steep driveways, lake-adjacent humidity, and tight side yards mean Canyon Lake manufactured homes can hide crawlspace deterioration until floors roll or doors stick. We plan under-home access honestly and document supports before recommending stabilization.",
  heroCaption:
    "Foundation and support evaluations for Canyon Lake manufactured homes on sloped lots.",
  localIntroHeading: "Manufactured Home Foundation Repair Near Canyon Lake",
  localIntroParagraphs: [
    "View lots often load one side of the pier grid harder than the other; you may feel a low that aims toward the lake-facing wall before obvious exterior tilt appears. Seasonal visitors and shoreline moisture can soften soils differently than drier benches a few streets over.",
    "Structural calls here should reference measured crawlspace evidence, not interior touch-ups alone. We batch candid under-home time with Lake Elsinore, Menifee, Wildomar, and Perris routing when gate rules and driveway grades allow — fewer repeat mobilizations for homeowners who need a clear stabilization plan.",
  ],
  serviceSummary:
    "Eccentric loading on hillside homes is common; we flag redistribution needs early so marriage-line stress does not become a bigger interior repair.",
  whyChooseHeading: "Why Canyon Lake Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Challenging-lot experience",
      description:
        "Aggressive grades, offset crawl hatches, and manufactured home layouts are familiar structural territory.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspections",
      description:
        "We photograph the pier runs that track your interior slope before discussing reinforcement.",
    },
    {
      icon: Handshake,
      title: "Honest access boundaries",
      description:
        "If clearance limits what we can adjust safely in one visit, you hear that up front — not mid-job.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California expertise",
      description:
        "Pads, pier replacement, and stabilization language stay clear for homeowners coordinating from out of town.",
    },
  ],
  nearbySectionHeading: "Foundation Repair Near Canyon Lake",
  nearbySectionLead:
    "Canyon Lake appointments often ride the same week as Lake Elsinore, Menifee, Wildomar, and Perris when gate access is lined up early.",
  nearbyCities: [
    { label: "Lake Elsinore", href: frPath("lake-elsinore-ca") },
    { label: "Menifee", href: frPath("menifee-ca") },
    { label: "Wildomar", href: frPath("wildomar-ca") },
    { label: "Perris", href: frPath("perris-ca") },
  ],
  faqSectionHeading: "Canyon Lake Foundation Repair FAQs",
  faqs: [
    {
      question: "How do I know if my mobile home foundation needs repair in Canyon Lake?",
      answer:
        "View lots often show twist indoors first. If sag aims downslope toward the lake side across multiple rooms, we verify chassis movement under the home rather than assuming subfloor flex only.",
    },
    {
      question: "Can damaged supports affect leveling?",
      answer:
        "Slope lots concentrate load on fewer piers when stacks fail. We replace or rebuild failed bearing, then discuss safe correction paths.",
    },
    {
      question: "Do you inspect crawlspace supports?",
      answer:
        "Yes — including tight clearances where cracked pads can hide behind skirting until someone looks.",
    },
    {
      question: "What causes manufactured home foundations to shift around the lake?",
      answer:
        "Microclimate moisture, hillside runoff, seasonal softening, and years of eccentric load on older piers and pads.",
    },
    {
      question:
        "Do you coordinate Lake Elsinore, Menifee, Wildomar, and Perris routing for Canyon Lake?",
      answer:
        "Often — share gate codes or visitor rules when booking so crews can align those stops without losing time at the gate.",
    },
  ],
  finalCtaHeadline: "Schedule Foundation Repair in Canyon Lake, CA",
  finalCtaSupporting:
    "Sloped lot with new floor movement? Book a Canyon Lake crawlspace inspection with All Around Mobile Home Services.",
});

export const foundationRepairWinchesterCa = createFoundationRepairCityPage({
  cityName: "Winchester",
  state: "CA",
  citySlug: "winchester-ca",
  headline: "Foundation Repair in Winchester, CA",
  metaTitle: "Foundation Repair in Winchester, CA | All Around Mobile Home Services",
  metaDescription:
    "Winchester manufactured home foundation repair: rural-lot pier and pad assessments, crawlspace stabilization guidance, and scheduling tied to Temecula, Hemet, Menifee, and Murrieta runs.",
  heroSupporting:
    "Winchester parcels are often larger, with long pad perimeters and drainage swales that keep one corner wetter through spring. Manufactured homes here can show progressive sag while owners assume a soft floor is ‘just how mobiles feel’ — we read the crawlspace and explain what is stable versus what is moving.",
  heroCaption: "Rural-lot foundation and support inspections for Winchester manufactured homes.",
  localIntroHeading: "Manufactured Home Foundation Repair Near Winchester",
  localIntroParagraphs: [
    "Horse-country lots mean offset parking, detached outbuildings, and pier lines that see less casual observation than tight suburban parks. Wind, expansive grading, and uneven moisture can age caps and wood posts on a timeline neighbors might not share.",
    "We encourage treating recurring interior misalignment as a prompt for documented bearing checks — not repeated cosmetic tweaks. Winchester sits on the same practical corridor as Temecula, Hemet, Menifee, and Murrieta, so structural visits can align with routes you already recognize instead of treating the property as an island.",
  ],
  serviceSummary:
    "Equipment staging and crawl clearance matter on bigger lots; we note haul routes and firm ground needs when stabilization requires heavier work.",
  whyChooseHeading: "Why Winchester Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Rural-lot manufactured homes",
      description:
        "We schedule valley-to-corridor routes that already include Temecula, Hemet, Menifee, and Murrieta.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspections",
      description:
        "Pier photos help households review findings with family — even when someone cannot be on-site.",
    },
    {
      icon: Handshake,
      title: "Honest structural scope",
      description:
        "If phased stabilization is safe, we outline urgency versus monitor — without a fear pitch.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California expertise",
      description:
        "Pads, pier replacement, and reinforcement options are explained in plain homeowner language.",
    },
  ],
  nearbySectionHeading: "Foundation Repair Near Winchester",
  nearbySectionLead:
    "Winchester shares practical ties with Temecula, Hemet, Menifee, and Murrieta — we schedule foundation work that respects those distances.",
  nearbyCities: [
    { label: "Temecula", href: frPath("temecula-ca") },
    { label: "Hemet", href: frPath("hemet-ca") },
    { label: "Menifee", href: frPath("menifee-ca") },
    { label: "Murrieta", href: frPath("murrieta-ca") },
  ],
  faqSectionHeading: "Winchester Foundation Repair FAQs",
  faqs: [
    {
      question: "How do I know if my mobile home foundation needs repair in Winchester?",
      answer:
        "On large lots, verify patterns across multiple rooms. Sag that follows a straight line down the home usually maps to pier drift — we measure beneath the chassis to confirm.",
    },
    {
      question: "Can damaged supports affect leveling?",
      answer:
        "Yes — wide lots still concentrate load on specific runs. Failed stacks must be corrected before any lift or stabilization plan is trustworthy.",
    },
    {
      question: "Do you inspect crawlspace supports?",
      answer:
        "Always — including long gravel perimeters where pads can cup unevenly out of sight from the driveway.",
    },
    {
      question: "What causes manufactured home foundations to shift on rural Winchester lots?",
      answer:
        "Uneven moisture from swales or irrigation, soil cycles inland, aging wood and cap materials, and years of load without regular under-home review.",
    },
    {
      question:
        "Do you travel the 79 corridor with Temecula, Hemet, Menifee, and Murrieta routing?",
      answer:
        "Yes — Winchester jobs often bundle with those cities along connecting highways. Call with road access, gates, and pets noted before we arrive.",
    },
  ],
  finalCtaHeadline: "Schedule Foundation Repair in Winchester, CA",
  finalCtaSupporting:
    "Spread-out lot with new door misalignment? Book All Around Mobile Home Services for a Winchester crawlspace assessment.",
});

/** All registered Foundation Repair city pages (extend when adding cities). */
export const foundationRepairCityPages: CityServicePageConfig[] = [
  foundationRepairMurrietaCa,
  foundationRepairTemeculaCa,
  foundationRepairMenifeeCa,
  foundationRepairWildomarCa,
  foundationRepairLakeElsinoreCa,
  foundationRepairHemetCa,
  foundationRepairSunCityCa,
  foundationRepairPerrisCa,
  foundationRepairCanyonLakeCa,
  foundationRepairWinchesterCa,
];
