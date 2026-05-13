/**
 * Ground Vapor Barrier — city pages at `/services/ground-vapor-barrier/:citySlug`.
 * Hub: `/services/ground-vapor-barrier` (see `services.ground-vapor-barrier.tsx`).
 */
import {
  MapPin,
  ShieldCheck,
  HardHat,
  MapPinned,
  Droplets,
  Wind,
  Layers,
  Bug,
  Move,
  AlertTriangle,
  Handshake,
  Eye,
  MessagesSquare,
} from "lucide-react";
import type { CityServicePageConfig } from "@/data/cityServicePageTypes";
import heroVaporPhoto from "@/assets/vapor-hero-encapsulated-crawlspace.png";

const gvbPath = (citySlug: string) => `/services/ground-vapor-barrier/${citySlug}` as const;

const GROUND_VAPOR_BARRIER_CORE: Pick<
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
  serviceName: "Ground Vapor Barrier",
  serviceSlug: "ground-vapor-barrier",
  heroEyebrow: "Local mobile home service",
  primaryServicePageUrl: "/services/ground-vapor-barrier",
  heroImageSrc: heroVaporPhoto,
  heroImageAlt:
    "Reinforced ground vapor barrier installed over soil in a manufactured home crawlspace",
  commonIssuesHeading: "Crawlspace Moisture Problems We Often See",
  commonIssues: [
    {
      icon: Droplets,
      text: "Dirt crawlspace moisture — standing damp soil, sheen after irrigation or rain, or mud that never really dries along the perimeter.",
    },
    {
      icon: Wind,
      text: "Musty odors that return after cleaning — air pulled from below carries ground moisture and organic soil smells into living spaces.",
    },
    {
      icon: Layers,
      text: "Damp insulation or belly-wrap stains — moisture migration wets materials that should stay dry, speeding compression and fiber breakdown.",
    },
    {
      icon: Bug,
      text: "Pest-friendly crawlspace conditions — consistent soil dampness and organic debris invite pathways that skirting alone will not fix.",
    },
    {
      icon: Move,
      text: "Soft or uneven flooring symptoms — not always structural; sometimes chronic under-home humidity swells subfloor edges or masks where drying is uneven.",
    },
    {
      icon: AlertTriangle,
      text: "Under-home deterioration — rust on metal near grade, wood darkening at pier contacts, or plastic that has shredded from foot traffic and sun-aging.",
    },
  ],
  whatWeDoHeading: "What Our Ground Vapor Barrier Service Includes",
  whatWeDoIntro:
    "A ground vapor barrier slows moisture migration from soil into your manufactured home crawlspace. We pair reinforced material, careful prep, and sealed seams with an honest read of what is happening under your floor — heat, season swings, and soil type included.",
  whatWeDoItems: [
    "Crawlspace inspection with photo notes on soil moisture patterns, debris, and existing plastic or barriers",
    "Ground preparation — clearing sharp debris, grading low pockets that pond, and readying the soil surface for durable liner contact",
    "Vapor barrier installation using reinforced material suited to foot traffic and pier work common under manufactured homes",
    "Seam sealing and perimeter attention so the sheet system works as a system, not a loose drop cloth",
    "Pier and support wrapping when applicable to maintain a continuous moisture break around posts and pad edges",
    "Moisture condition review — what the crawl smells like, how soil is behaving, and what symptoms might trace upstairs",
    "Recommendations for ventilation or humidity control when passive barrier work should pair with active air movement",
  ],
  whatWeDoNote:
    "We explain what a barrier can and cannot do. If musty air is also a drainage or duct issue, we will say so — vapor control should match the real crawlspace story.",
};

type GroundVaporBarrierUnique = Omit<
  CityServicePageConfig,
  keyof typeof GROUND_VAPOR_BARRIER_CORE | "breadcrumbs" | "trustBarItems" | "futureCityHubUrl"
>;

export function createGroundVaporBarrierCityPage(
  unique: GroundVaporBarrierUnique,
): CityServicePageConfig {
  return {
    ...GROUND_VAPOR_BARRIER_CORE,
    ...unique,
    futureCityHubUrl: `/locations/${unique.citySlug}`,
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Ground Vapor Barrier", href: "/services/ground-vapor-barrier" },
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

export const groundVaporBarrierMurrietaCa = createGroundVaporBarrierCityPage({
  cityName: "Murrieta",
  state: "CA",
  citySlug: "murrieta-ca",
  headline: "Ground Vapor Barrier in Murrieta, CA",
  metaTitle: "Ground Vapor Barrier in Murrieta, CA | All Around Mobile Home Services",
  metaDescription:
    "Murrieta manufactured home ground vapor barrier installation: crawlspace moisture control, reinforced liner, seam sealing, and honest prep from All Around Mobile Home Services.",
  heroSupporting:
    "Murrieta lots swing between wet winters and long inland heat. Dirt crawlspaces push ground moisture upward all year — a quality vapor barrier, proper prep, and sealed seams give older manufactured homes a calmer under-home climate.",
  heroCaption: "Crawlspace vapor barrier work for Murrieta manufactured homes.",
  localIntroHeading: "Ground Vapor Barrier & Crawlspace Protection Near Murrieta",
  localIntroParagraphs: [
    "Hillside cuts, irrigation near skirting, and mature landscaping can keep one side of a manufactured home damper than the other. Ground moisture does not need standing water to migrate — damp soil against a thin or torn poly sheet is enough to keep a crawl smelling tired.",
    "We document what the soil and old plastic are doing before we recommend material scope. When crews also move through Temecula, Menifee, Wildomar, or Lake Elsinore, your crawl notes still stand on their own — neighbor comparisons inform climate context, not your warranty list.",
  ],
  serviceSummary:
    "Murrieta work often balances heat-driven drying against perimeter damp — we talk honestly about where seams and piers need the most attention.",
  whyChooseHeading: "Why Murrieta Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home crawlspace experience",
      description:
        "We work dirt crawls common to inland Southern California parks and custom lots with real foot traffic under the chassis.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description:
        "Photos and moisture observations come from beneath the home — not guesses from the driveway.",
    },
    {
      icon: Handshake,
      title: "Honest moisture recommendations",
      description:
        "If cleanup or drainage talk belongs in the conversation, you hear it — not a one-size vapor quote.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California mobile home expertise",
      description:
        "Heat, soil swings, and older belly details are part of how we explain vapor barrier value here.",
    },
  ],
  nearbySectionHeading: "Ground Vapor Barrier Near Murrieta",
  nearbySectionLead:
    "We often schedule Murrieta vapor barrier visits alongside Temecula, Menifee, Wildomar, and Lake Elsinore routing when calendars line up.",
  nearbyCities: [
    { label: "Temecula", href: gvbPath("temecula-ca") },
    { label: "Menifee", href: gvbPath("menifee-ca") },
    { label: "Wildomar", href: gvbPath("wildomar-ca") },
    { label: "Lake Elsinore", href: gvbPath("lake-elsinore-ca") },
  ],
  faqSectionHeading: "Murrieta Ground Vapor Barrier FAQs",
  faqs: [
    {
      question: "What does a ground vapor barrier do under a manufactured home?",
      answer:
        "It slows moisture moving from soil into the crawlspace air. That helps protect insulation, subfloor edges, and metal near grade — and often calms musty conditions tied to ground dampness.",
    },
    {
      question: "How do I know if my Murrieta crawlspace needs a vapor barrier?",
      answer:
        "Persistent musty smells, damp soil whenever you peek under the home, shredded old plastic, or belly insulation that feels stiff or smells wet are common clues. We confirm with an on-site crawl inspection.",
    },
    {
      question: "Can a vapor barrier help with musty odors?",
      answer:
        "Often yes when odors track ground moisture. If mustiness also comes from duct leakage or drainage, we separate those paths so you invest in fixes that match the source.",
    },
    {
      question: "Do you inspect the crawlspace first?",
      answer:
        "Always — we measure effort to prep, note pier clutter, and photograph soil conditions before quoting reinforced material and seam work.",
    },
    {
      question: "Do you service nearby areas around Murrieta for vapor barrier work?",
      answer:
        "Yes — we regularly coordinate with Temecula, Menifee, Wildomar, and Lake Elsinore appointments. Share your address and crawl access when you call.",
    },
  ],
  finalCtaHeadline: "Schedule Ground Vapor Barrier Service in Murrieta, CA",
  finalCtaSupporting:
    "Tired crawlspace smell or damp dirt below? Book a Murrieta inspection with All Around Mobile Home Services.",
});

export const groundVaporBarrierTemeculaCa = createGroundVaporBarrierCityPage({
  cityName: "Temecula",
  state: "CA",
  citySlug: "temecula-ca",
  headline: "Ground Vapor Barrier in Temecula, CA",
  metaTitle: "Ground Vapor Barrier in Temecula, CA | All Around Mobile Home Services",
  metaDescription:
    "Temecula manufactured home crawlspace vapor barriers: reinforced ground liner, moisture control, prep and sealing from All Around Mobile Home Services.",
  heroSupporting:
    "Even in wine-country microclimates, crawlspace soil exhales moisture through long inland summers. We install vapor barriers with manufactured homes in mind — tighter pier grids, occasional low crawls, and plastic that needs to survive real maintenance traffic.",
  heroCaption: "Under-home moisture protection for Temecula manufactured homes.",
  localIntroHeading: "Ground Vapor Barrier & Crawlspace Protection Near Temecula",
  localIntroParagraphs: [
    "Older manufactured homes may still rely on thin poly that UV and foot traffic turned brittle. Temecula heat accelerates that aging — the dirt underneath keeps contributing moisture while the sheet fails in patches.",
    "We explain reinforced material choices in homeowner language and prep the soil surface so the barrier seats cleanly around piers. Scheduling overlap with Murrieta, Wildomar, Menifee, or Winchester does not replace your crawl’s own photo set.",
  ],
  serviceSummary:
    "Temecula jobs often emphasize seam strategy along busy pier lines and marriage areas where moisture collects unnoticed.",
  whyChooseHeading: "Why Temecula Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home crawlspace experience",
      description:
        "We are used to working gently around ducts, blocking, and modest clearances common in community lots.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description:
        "You see what we saw — soil dampness, debris, and existing plastic condition — before install day.",
    },
    {
      icon: Handshake,
      title: "Honest moisture recommendations",
      description:
        "If fans or vents should pair with a barrier, we outline why instead of silent upsells.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California mobile home expertise",
      description: "Seasonal moisture and heat behavior get tied to your actual crawl footprint.",
    },
  ],
  nearbySectionHeading: "Ground Vapor Barrier Near Temecula",
  nearbySectionLead:
    "Temecula vapor barrier crews frequently align with Murrieta, Wildomar, Menifee, and Winchester routing for practical timing.",
  nearbyCities: [
    { label: "Murrieta", href: gvbPath("murrieta-ca") },
    { label: "Wildomar", href: gvbPath("wildomar-ca") },
    { label: "Menifee", href: gvbPath("menifee-ca") },
    { label: "Winchester", href: gvbPath("winchester-ca") },
  ],
  faqSectionHeading: "Temecula Ground Vapor Barrier FAQs",
  faqs: [
    {
      question: "What does a ground vapor barrier do?",
      answer:
        "It limits evaporation from soil into crawlspace air, which reduces the moisture load pressing against floors, insulation, and metal components beneath a manufactured home.",
    },
    {
      question: "How do I know if my Temecula crawlspace needs a vapor barrier?",
      answer:
        "Musty air after humid weeks, cool damp soil on inspection, torn plastic, or insulation that smells earthy are strong signals. We verify before recommending reinforced liner scope.",
    },
    {
      question: "Can a vapor barrier help with musty odors?",
      answer:
        "Yes when the crawl is driving ground-sourced humidity indoors. We still check whether other contributors deserve mention so fixes stay durable.",
    },
    {
      question: "Do you inspect the crawlspace first in Temecula?",
      answer:
        "Yes — access height, debris volume, and pier layout all affect prep time and seam planning.",
    },
    {
      question: "Do you batch Temecula with Murrieta, Wildomar, Menifee, and Winchester?",
      answer:
        "Often — mention gate codes or tight side-yard paths when booking so we can stack regional stops efficiently when possible.",
    },
  ],
  finalCtaHeadline: "Schedule Ground Vapor Barrier Service in Temecula, CA",
  finalCtaSupporting:
    "Want calmer under-home humidity? Call All Around Mobile Home Services for Temecula manufactured homes.",
});

export const groundVaporBarrierMenifeeCa = createGroundVaporBarrierCityPage({
  cityName: "Menifee",
  state: "CA",
  citySlug: "menifee-ca",
  headline: "Ground Vapor Barrier in Menifee, CA",
  metaTitle: "Ground Vapor Barrier in Menifee, CA | All Around Mobile Home Services",
  metaDescription:
    "Menifee manufactured home vapor barrier installation: dirt crawlspace moisture control, reinforced material, pier wrapping, and seam sealing from All Around Mobile Home Services.",
  heroSupporting:
    "Menifee blends mature manufactured home communities with newer infill. Many dirt crawls still breathe ground moisture through thin plastic — we prep, seal, and reinforce for long-term under-home protection in real Inland Empire conditions.",
  heroCaption: "Crawlspace liner installation tailored to Menifee manufactured homes.",
  localIntroHeading: "Ground Vapor Barrier & Crawlspace Protection Near Menifee",
  localIntroParagraphs: [
    "Uniform lots can hide slow moisture buildup until musty air shows up in closets near marriage lines or after rainy weeks. Irrigation along one side of the home often keeps soil damp there year-round — classic asymmetry older mobile homes were not detailed for.",
    "We tie vapor work to what we measure and smell below. Regional routing through Murrieta, Perris, Sun City, or Lake Elsinore helps timing, but your crawl inspection drives material and seam scope.",
  ],
  serviceSummary:
    "Menifee assessments frequently call out perimeter damp from sprinklers — we factor that into prep and edge sealing conversations.",
  whyChooseHeading: "Why Menifee Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home crawlspace experience",
      description:
        "Community parks and single-lot manufactured homes are both familiar moisture puzzles.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description: "Clear documentation means HOA or family discussions stay grounded in facts.",
    },
    {
      icon: Handshake,
      title: "Honest moisture recommendations",
      description:
        "If cleanup hours matter as much as plastic, we outline both — not a blind roll-out quote.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California mobile home expertise",
      description:
        "Heat-soaked summers and wet winters both shape how soil behaves under your skirting.",
    },
  ],
  nearbySectionHeading: "Ground Vapor Barrier Near Menifee",
  nearbySectionLead:
    "Menifee vapor barrier work often moves on the same loops as Murrieta, Perris, Sun City, and Lake Elsinore when access is confirmed.",
  nearbyCities: [
    { label: "Murrieta", href: gvbPath("murrieta-ca") },
    { label: "Perris", href: gvbPath("perris-ca") },
    { label: "Sun City", href: gvbPath("sun-city-ca") },
    { label: "Lake Elsinore", href: gvbPath("lake-elsinore-ca") },
  ],
  faqSectionHeading: "Menifee Ground Vapor Barrier FAQs",
  faqs: [
    {
      question: "What does a ground vapor barrier do?",
      answer:
        "It creates a moisture brake between soil and crawlspace air — helping insulation stay drier, reducing condensation on cool surfaces, and often improving musty conditions tied to ground damp.",
    },
    {
      question: "How do I know if my Menifee crawlspace needs a vapor barrier?",
      answer:
        "Look for chronic mustiness, damp soil when vents are opened, or old plastic balled in corners. We confirm moisture sources with a crawl walkthrough.",
    },
    {
      question: "Can a vapor barrier help with musty odors?",
      answer:
        "Frequently, when odors ride soil evaporation. We still flag duct or drainage contributors if we see evidence during inspection.",
    },
    {
      question: "Do you inspect the crawlspace first?",
      answer:
        "Always — we plan debris removal, soil smoothing, and pier wraps from what we actually see under your home.",
    },
    {
      question:
        "Do you coordinate Menifee visits with Murrieta, Perris, Sun City, and Lake Elsinore?",
      answer:
        "Regularly — call with park rules or side access so we can align realistic regional scheduling.",
    },
  ],
  finalCtaHeadline: "Schedule Ground Vapor Barrier Service in Menifee, CA",
  finalCtaSupporting:
    "Damp crawl and tired indoor air? Book All Around Mobile Home Services in Menifee.",
});

export const groundVaporBarrierWildomarCa = createGroundVaporBarrierCityPage({
  cityName: "Wildomar",
  state: "CA",
  citySlug: "wildomar-ca",
  headline: "Ground Vapor Barrier in Wildomar, CA",
  metaTitle: "Ground Vapor Barrier in Wildomar, CA | All Around Mobile Home Services",
  metaDescription:
    "Wildomar manufactured home vapor barriers: dirt crawl moisture control, crawlspace cleanup, reinforced liner, and seam sealing from All Around Mobile Home Services.",
  heroSupporting:
    "Wildomar’s inland winds and seasonal rain still feed ground moisture into dirt crawlspaces. We install vapor barriers after honest prep — reinforced sheets, sealed seams, and pier detail that survives maintenance visits.",
  heroCaption: "Moisture protection beneath Wildomar manufactured homes.",
  localIntroHeading: "Ground Vapor Barrier & Crawlspace Protection Near Wildomar",
  localIntroParagraphs: [
    "Rural-leaning parcels may see longer grass and less foot traffic under the home — until a repair crew packs soil into torn plastic. Older manufactured homes often run undersized vapor coverage that ripped around pad edges decades ago.",
    "We photograph soil and legacy plastic before proposing scope. Wildomar ties to Murrieta, Temecula, Lake Elsinore, and Menifee for calendar efficiency, but moisture control starts with your crawl’s own conditions.",
  ],
  serviceSummary:
    "Wind-dried surface soil can still hide damp pockets near dripline — we walk the full footprint before sealing.",
  whyChooseHeading: "Why Wildomar Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home crawlspace experience",
      description:
        "We handle modest crawls, debris, and pier clusters without rushing past moisture clues.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description:
        "You get a clear picture of soil moisture and plastic failure before install commitments.",
    },
    {
      icon: Handshake,
      title: "Honest moisture recommendations",
      description:
        "If ventilation should follow barrier work, we explain the pairing in plain language.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California mobile home expertise",
      description:
        "Inland Empire heat and storm swings are part of how we size expectations for odor relief.",
    },
  ],
  nearbySectionHeading: "Ground Vapor Barrier Near Wildomar",
  nearbySectionLead:
    "Wildomar vapor barrier jobs often batch with Murrieta, Temecula, Lake Elsinore, and Menifee when driveways and crawl hatches cooperate.",
  nearbyCities: [
    { label: "Murrieta", href: gvbPath("murrieta-ca") },
    { label: "Temecula", href: gvbPath("temecula-ca") },
    { label: "Lake Elsinore", href: gvbPath("lake-elsinore-ca") },
    { label: "Menifee", href: gvbPath("menifee-ca") },
  ],
  faqSectionHeading: "Wildomar Ground Vapor Barrier FAQs",
  faqs: [
    {
      question: "What does a ground vapor barrier do?",
      answer:
        "It reduces how much soil moisture becomes crawlspace humidity — protecting flooring systems and insulation from slow wetting under manufactured homes.",
    },
    {
      question: "How do I know if my Wildomar crawlspace needs a vapor barrier?",
      answer:
        "Persistent earthy smells, damp knees during inspections, or plastic shredded at pier bases are common tells. We verify moisture behavior on site.",
    },
    {
      question: "Can a vapor barrier help with musty odors?",
      answer:
        "Yes when ground evaporation is the main driver. We still note other odor sources if we see them during crawl review.",
    },
    {
      question: "Do you inspect the crawlspace first?",
      answer:
        "Yes — for debris depth, sharp spoil, and where seams will need the most care around piers.",
    },
    {
      question: "Do you schedule Wildomar with Murrieta, Temecula, Lake Elsinore, and Menifee?",
      answer:
        "Often — mention pets, gates, and side clearance when booking for smoother regional routing.",
    },
  ],
  finalCtaHeadline: "Schedule Ground Vapor Barrier Service in Wildomar, CA",
  finalCtaSupporting:
    "Musty crawl after storms? Book All Around Mobile Home Services for Wildomar vapor barrier evaluation.",
});

export const groundVaporBarrierLakeElsinoreCa = createGroundVaporBarrierCityPage({
  cityName: "Lake Elsinore",
  state: "CA",
  citySlug: "lake-elsinore-ca",
  headline: "Ground Vapor Barrier in Lake Elsinore, CA",
  metaTitle: "Ground Vapor Barrier in Lake Elsinore, CA | All Around Mobile Home Services",
  metaDescription:
    "Lake Elsinore manufactured home vapor barriers: hillside crawl moisture control, reinforced ground liner, prep and sealing from All Around Mobile Home Services.",
  heroSupporting:
    "Lake proximity and graded lots can keep one side of a manufactured home crawlspace wetter than the other. Vapor barriers, thoughtful prep, and tight seams help slow moisture migration that would otherwise feed musty air and damp insulation.",
  heroCaption: "Crawlspace vapor control for Lake Elsinore manufactured homes.",
  localIntroHeading: "Ground Vapor Barrier & Crawlspace Protection Near Lake Elsinore",
  localIntroParagraphs: [
    "View lots may concentrate runoff toward the downslope skirting while heat pulls moisture through the rest of the week. Older mobile homes with uneven plastic often show belly stains long before owners connect them to soil evaporation.",
    "We document asymmetry during inspection — where to overlap seams heavier and when pier wraps matter. Crews serving Wildomar, Murrieta, Canyon Lake, or Perris share regional rhythm, but your slope story stays local.",
  ],
  serviceSummary:
    "Lake Elsinore work frequently pairs barrier installs with frank talk about perimeter drainage habits and crawl ventilation.",
  whyChooseHeading: "Why Lake Elsinore Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home crawlspace experience",
      description:
        "Graded lots and eccentric damp patterns are common under manufactured homes here.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description:
        "Photos capture soil tone, debris, and existing plastic failure before we quote.",
    },
    {
      icon: Handshake,
      title: "Honest moisture recommendations",
      description: "If a barrier alone will not fix the odor, we say what else we are seeing.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California mobile home expertise",
      description:
        "Seasonal lake-area humidity vs inland heat — we relate both to your crawl evidence.",
    },
  ],
  nearbySectionHeading: "Ground Vapor Barrier Near Lake Elsinore",
  nearbySectionLead:
    "Lake Elsinore installs often route with Wildomar, Murrieta, Canyon Lake, and Perris when hillside access is lined up.",
  nearbyCities: [
    { label: "Wildomar", href: gvbPath("wildomar-ca") },
    { label: "Murrieta", href: gvbPath("murrieta-ca") },
    { label: "Canyon Lake", href: gvbPath("canyon-lake-ca") },
    { label: "Perris", href: gvbPath("perris-ca") },
  ],
  faqSectionHeading: "Lake Elsinore Ground Vapor Barrier FAQs",
  faqs: [
    {
      question: "What does a ground vapor barrier do?",
      answer:
        "It slows moisture leaving soil and entering crawlspace air, which helps protect subfloor edges, insulation, and indoor air quality in manufactured homes.",
    },
    {
      question: "How do I know if my Lake Elsinore crawlspace needs a vapor barrier?",
      answer:
        "Mustiness after wet weather, damp soil along the low side, or plastic torn where runoff collects are common clues. We confirm with inspection.",
    },
    {
      question: "Can a vapor barrier help with musty odors?",
      answer:
        "Often, when odors track evaporation from damp soil. We still separate drainage issues if runoff is obvious beneath the home.",
    },
    {
      question: "Do you inspect the crawlspace first?",
      answer: "Always — slope, debris, and pier density guide prep hours and seam strategy.",
    },
    {
      question: "Do you align Lake Elsinore work with Wildomar, Murrieta, Canyon Lake, and Perris?",
      answer:
        "Yes — share gate or steep driveway notes when booking so crews can plan regional stops safely.",
    },
  ],
  finalCtaHeadline: "Schedule Ground Vapor Barrier Service in Lake Elsinore, CA",
  finalCtaSupporting:
    "Damp downslope crawl? Book All Around Mobile Home Services for Lake Elsinore vapor barrier service.",
});

export const groundVaporBarrierHemetCa = createGroundVaporBarrierCityPage({
  cityName: "Hemet",
  state: "CA",
  citySlug: "hemet-ca",
  headline: "Ground Vapor Barrier in Hemet, CA",
  metaTitle: "Ground Vapor Barrier in Hemet, CA | All Around Mobile Home Services",
  metaDescription:
    "Hemet manufactured home vapor barriers: San Jacinto Valley crawl moisture control, reinforced liner, cleanup and sealing from All Around Mobile Home Services.",
  heroSupporting:
    "Valley heat pulls moisture cycles through dirt crawls all year — cool nights, hot days, and irrigation keep soil from acting like a dry attic. We install ground vapor barriers with cleanup and seams that respect older manufactured home layouts.",
  heroCaption: "Under-home vapor barrier assessments in Hemet.",
  localIntroHeading: "Ground Vapor Barrier & Crawlspace Protection Near Hemet",
  localIntroParagraphs: [
    "Mature trees and long watering seasons can park damp soil against skirting while the center crawl looks dusty — asymmetric moisture is normal in valley manufactured homes. Thin plastic from prior decades often fails right where piers penetrate.",
    "We walk the full footprint, note organic debris, and plan pier wraps where continuous coverage matters. Neighbors comparing notes with Menifee, Sun City, Winchester, or Perris still get recommendations built from their own crawl photos.",
  ],
  serviceSummary:
    "Hemet projects often budget real prep time — valley crawls can hold surprising debris and compressed soil pockets.",
  whyChooseHeading: "Why Hemet Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home crawlspace experience",
      description:
        "Valley parks and larger-lot manufactured homes both get thorough moisture documentation.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description:
        "Insulation smell, soil sheen, and torn plastic get noted before material promises.",
    },
    {
      icon: Handshake,
      title: "Honest moisture recommendations",
      description:
        "If airflow or humidity control should follow the liner, we spell out the pairing.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California mobile home expertise",
      description:
        "Desert-leaning dryness still wrestles with irrigated perimeter damp — we speak to both.",
    },
  ],
  nearbySectionHeading: "Ground Vapor Barrier Near Hemet",
  nearbySectionLead:
    "Hemet vapor barrier crews frequently coordinate Menifee, Sun City, Winchester, and Perris valley routing.",
  nearbyCities: [
    { label: "Menifee", href: gvbPath("menifee-ca") },
    { label: "Sun City", href: gvbPath("sun-city-ca") },
    { label: "Winchester", href: gvbPath("winchester-ca") },
    { label: "Perris", href: gvbPath("perris-ca") },
  ],
  faqSectionHeading: "Hemet Ground Vapor Barrier FAQs",
  faqs: [
    {
      question: "What does a ground vapor barrier do?",
      answer:
        "It cuts the crawlspace’s moisture supply from below by slowing soil evaporation — helping floors, insulation, and indoor air stay closer to dry-side norms.",
    },
    {
      question: "How do I know if my Hemet crawlspace needs a vapor barrier?",
      answer:
        "Persistent musty notes indoors, damp soil during inspections, or insulation that clings to moisture are signals. We verify on site before scoping reinforced liner work.",
    },
    {
      question: "Can a vapor barrier help with musty odors?",
      answer:
        "Yes when odors come from ground moisture. If duct leakage contributes, we mention it so relief lasts.",
    },
    {
      question: "Do you inspect the crawlspace first?",
      answer:
        "Always — valley heat means we still need eyes on soil, not assumptions from the street.",
    },
    {
      question: "Do you link Hemet appointments with Menifee, Sun City, Winchester, and Perris?",
      answer:
        "Yes — share crawl hatch access and pet details so regional scheduling stays practical.",
    },
  ],
  finalCtaHeadline: "Schedule Ground Vapor Barrier Service in Hemet, CA",
  finalCtaSupporting:
    "Valley crawl feeling humid? Call All Around Mobile Home Services for Hemet vapor barrier evaluation.",
});

export const groundVaporBarrierSunCityCa = createGroundVaporBarrierCityPage({
  cityName: "Sun City",
  state: "CA",
  citySlug: "sun-city-ca",
  headline: "Ground Vapor Barrier in Sun City, CA",
  metaTitle: "Ground Vapor Barrier in Sun City, CA | All Around Mobile Home Services",
  metaDescription:
    "Sun City manufactured home vapor barriers: calm crawlspace inspections, reinforced ground moisture control, and careful prep from All Around Mobile Home Services.",
  heroSupporting:
    "Sun City residents deserve clear, patient explanations about under-home moisture. We inspect dirt crawls thoroughly, recommend vapor barriers when soil evidence supports them, and seal seams with manufactured-home pier layouts in mind.",
  heroCaption: "Vapor barrier planning for Sun City manufactured homes.",
  localIntroHeading: "Ground Vapor Barrier & Crawlspace Protection Near Sun City",
  localIntroParagraphs: [
    "Quiet, gradual moisture can follow irrigation lines or shaded sides of the home while the rest of the crawl looks fine from a quick peek. Older manufactured homes may run thin plastic that failed discreetly along marriage-line edges.",
    "We document conditions with photos suited for families coordinating remotely. Scheduling overlap with Menifee, Hemet, Perris, or Murrieta helps timing — your moisture story is still anchored in your own soil and liner notes.",
  ],
  serviceSummary:
    "Active-adult communities appreciate phased, well-explained prep — we align effort to what the crawl actually needs.",
  whyChooseHeading: "Why Sun City Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home crawlspace experience",
      description:
        "We respect HOA paperwork, parking, and modest crawl heights common in mature neighborhoods.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description:
        "Inspection notes keep everyone aligned when adult children help with decisions.",
    },
    {
      icon: Handshake,
      title: "Honest moisture recommendations",
      description: "If odors need more than plastic, we say so without scare tactics.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California mobile home expertise",
      description:
        "Heat, seasonal moisture, and belly insulation behavior are explained accessibly.",
    },
  ],
  nearbySectionHeading: "Ground Vapor Barrier Near Sun City",
  nearbySectionLead:
    "Sun City vapor barrier visits often align with Menifee, Hemet, Perris, and Murrieta routing for appointment flexibility.",
  nearbyCities: [
    { label: "Menifee", href: gvbPath("menifee-ca") },
    { label: "Hemet", href: gvbPath("hemet-ca") },
    { label: "Perris", href: gvbPath("perris-ca") },
    { label: "Murrieta", href: gvbPath("murrieta-ca") },
  ],
  faqSectionHeading: "Sun City Ground Vapor Barrier FAQs",
  faqs: [
    {
      question: "What does a ground vapor barrier do?",
      answer:
        "It reduces ground-sourced humidity beneath manufactured homes by slowing evaporation into crawlspace air — helping with insulation, odors, and long-term under-home protection.",
    },
    {
      question: "How do I know if my Sun City crawlspace needs a vapor barrier?",
      answer:
        "Watch for musty air indoors, damp soil when checking vents, or plastic balled against piers. We confirm with a professional crawl inspection.",
    },
    {
      question: "Can a vapor barrier help with musty odors?",
      answer:
        "Frequently when odors ride soil moisture. We still check for other contributors during the walkthrough.",
    },
    {
      question: "Do you inspect the crawlspace first?",
      answer: "Yes — access paths, debris, and pier layout are all part of an accurate plan.",
    },
    {
      question: "Do you batch Sun City with Menifee, Hemet, Perris, and Murrieta?",
      answer: "Often — call with HOA parking rules or gate info so regional stops stay efficient.",
    },
  ],
  finalCtaHeadline: "Schedule Ground Vapor Barrier Service in Sun City, CA",
  finalCtaSupporting:
    "Want a careful crawl read without pressure? Book All Around Mobile Home Services in Sun City.",
});

export const groundVaporBarrierPerrisCa = createGroundVaporBarrierCityPage({
  cityName: "Perris",
  state: "CA",
  citySlug: "perris-ca",
  headline: "Ground Vapor Barrier in Perris, CA",
  metaTitle: "Ground Vapor Barrier in Perris, CA | All Around Mobile Home Services",
  metaDescription:
    "Perris manufactured home vapor barriers: I-215 corridor crawl moisture control, reinforced liner, cleanup, and seam sealing from All Around Mobile Home Services.",
  heroSupporting:
    "High-desert dryness still meets storm runoff and long irrigation lines in Perris — soil under manufactured homes can swing from dust to sponge fast. Vapor barriers, cleanup, and careful seams stabilize under-home humidity between those cycles.",
  heroCaption: "Ground moisture protection for Perris manufactured home crawlspaces.",
  localIntroHeading: "Ground Vapor Barrier & Crawlspace Protection Near Perris",
  localIntroParagraphs: [
    "Rapid growth left many homes on dirt crawls with minimal ground coverage. Older plastic fatigues in wind and sun at access points, then foot traffic during repairs finishes the job. Ground moisture keeps migrating through the gaps.",
    "We inspect before we quote reinforced material. When Menifee, Lake Elsinore, Sun City, or Hemet crews share the week, scheduling gets easier — your vapor scope still comes from your crawl evidence alone.",
  ],
  serviceSummary:
    "Perris evaluations often spotlight storm-tested perimeter soil and gravel pads that hold damp longer than they look.",
  whyChooseHeading: "Why Perris Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home crawlspace experience",
      description:
        "Corridor communities and rural edges both get moisture documentation suited to real soil behavior.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description: "You see soil and legacy plastic condition before liner work is scheduled.",
    },
    {
      icon: Handshake,
      title: "Honest moisture recommendations",
      description:
        "If drainage language belongs in the plan, we include it — not hide behind plastic only.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California mobile home expertise",
      description: "We relate desert swings and wet winters to what your crawl is actually doing.",
    },
  ],
  nearbySectionHeading: "Ground Vapor Barrier Near Perris",
  nearbySectionLead:
    "Perris vapor barrier installs often coordinate with Menifee, Lake Elsinore, Sun City, and Hemet along valley loops.",
  nearbyCities: [
    { label: "Menifee", href: gvbPath("menifee-ca") },
    { label: "Lake Elsinore", href: gvbPath("lake-elsinore-ca") },
    { label: "Sun City", href: gvbPath("sun-city-ca") },
    { label: "Hemet", href: gvbPath("hemet-ca") },
  ],
  faqSectionHeading: "Perris Ground Vapor Barrier FAQs",
  faqs: [
    {
      question: "What does a ground vapor barrier do?",
      answer:
        "It limits moisture rising from soil into crawlspace air — supporting drier insulation, calmer odors, and better long-term protection under manufactured homes.",
    },
    {
      question: "How do I know if my Perris crawlspace needs a vapor barrier?",
      answer:
        "Musty odors after rain, damp gravel or soil lines, or plastic shredded at piers are common signals. We verify sources during inspection.",
    },
    {
      question: "Can a vapor barrier help with musty odors?",
      answer:
        "Yes when ground evaporation is feeding them. We flag other contributors if we see duct or debris issues.",
    },
    {
      question: "Do you inspect the crawlspace first?",
      answer:
        "Always — especially after wet cycles that rewrite how dry the crawl feels at the surface.",
    },
    {
      question: "Do you schedule Perris with Menifee, Lake Elsinore, Sun City, and Hemet?",
      answer: "Regularly — share your address and side-yard access for cleaner regional routing.",
    },
  ],
  finalCtaHeadline: "Schedule Ground Vapor Barrier Service in Perris, CA",
  finalCtaSupporting:
    "Moisture swings after storms? Book All Around Mobile Home Services for Perris vapor barrier evaluation.",
});

export const groundVaporBarrierCanyonLakeCa = createGroundVaporBarrierCityPage({
  cityName: "Canyon Lake",
  state: "CA",
  citySlug: "canyon-lake-ca",
  headline: "Ground Vapor Barrier in Canyon Lake, CA",
  metaTitle: "Ground Vapor Barrier in Canyon Lake, CA | All Around Mobile Home Services",
  metaDescription:
    "Canyon Lake manufactured home vapor barriers: gated-community crawl moisture control, reinforced liner, prep and pier detailing from All Around Mobile Home Services.",
  heroSupporting:
    "Lake-area humidity and sloped lots can keep manufactured home crawlspaces damp even when the weather app says dry. Ground vapor barriers with careful prep and sealed seams slow moisture migration that fuels musty air and wet insulation.",
  heroCaption: "Vapor barrier installation planning for Canyon Lake manufactured homes.",
  localIntroHeading: "Ground Vapor Barrier & Crawlspace Protection Near Canyon Lake",
  localIntroParagraphs: [
    "Steep approaches and tight side yards can mean crawls get checked less often — until musty air or soft floor feel prompts a look. Shoreline microclimates may keep soil damp longer than drier benches nearby.",
    "We document moisture asymmetry and debris before quoting reinforced coverage. Lake Elsinore, Menifee, Wildomar, and Perris routing can share a week when gate rules are clear early.",
  ],
  serviceSummary:
    "Hillside homes here often need deliberate seam paths — we plan overlaps before crawl day, not mid-install surprises.",
  whyChooseHeading: "Why Canyon Lake Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home crawlspace experience",
      description:
        "Tight crawls, offset hatches, and view-lot moisture patterns are familiar work.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description: "Gate codes and access constraints get factored into honest prep estimates.",
    },
    {
      icon: Handshake,
      title: "Honest moisture recommendations",
      description:
        "If humidity control should follow the barrier, we explain the crawl science simply.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California mobile home expertise",
      description:
        "Seasonal visitors and lake humidity show up in how we read soil and plastic failure.",
    },
  ],
  nearbySectionHeading: "Ground Vapor Barrier Near Canyon Lake",
  nearbySectionLead:
    "Canyon Lake vapor barrier work often rides with Lake Elsinore, Menifee, Wildomar, and Perris when HOA access is confirmed.",
  nearbyCities: [
    { label: "Lake Elsinore", href: gvbPath("lake-elsinore-ca") },
    { label: "Menifee", href: gvbPath("menifee-ca") },
    { label: "Wildomar", href: gvbPath("wildomar-ca") },
    { label: "Perris", href: gvbPath("perris-ca") },
  ],
  faqSectionHeading: "Canyon Lake Ground Vapor Barrier FAQs",
  faqs: [
    {
      question: "What does a ground vapor barrier do?",
      answer:
        "It slows soil moisture from becoming crawlspace humidity — helping manufactured home floors, insulation, and air quality over the long run.",
    },
    {
      question: "How do I know if my Canyon Lake crawlspace needs a vapor barrier?",
      answer:
        "Persistent mustiness, damp soil near the low side, or failed plastic at pier penetrations are typical triggers. We confirm on inspection.",
    },
    {
      question: "Can a vapor barrier help with musty odors?",
      answer:
        "Often, when odors come from evaporating ground moisture. We still note other issues if ducts or debris contribute.",
    },
    {
      question: "Do you inspect the crawlspace first?",
      answer: "Yes — slope, tight clearances, and debris set realistic prep and seam plans.",
    },
    {
      question: "Do you coordinate Lake Elsinore, Menifee, Wildomar, and Perris for Canyon Lake?",
      answer: "Often — share visitor or gate steps when booking so crews are not delayed at entry.",
    },
  ],
  finalCtaHeadline: "Schedule Ground Vapor Barrier Service in Canyon Lake, CA",
  finalCtaSupporting:
    "Lake-adjacent crawl feeling damp? Book All Around Mobile Home Services in Canyon Lake.",
});

export const groundVaporBarrierWinchesterCa = createGroundVaporBarrierCityPage({
  cityName: "Winchester",
  state: "CA",
  citySlug: "winchester-ca",
  headline: "Ground Vapor Barrier in Winchester, CA",
  metaTitle: "Ground Vapor Barrier in Winchester, CA | All Around Mobile Home Services",
  metaDescription:
    "Winchester manufactured home vapor barriers: rural-lot crawl moisture control, reinforced ground liner, prep and sealing tied to Temecula, Hemet, Menifee, and Murrieta routing.",
  heroSupporting:
    "Larger parcels and long skirting runs can hide dirt crawls that rarely get aired out. Ground vapor barriers with real cleanup and reinforced seams help manufactured homes on Winchester lots slow moisture migration through heat and irrigation season alike.",
  heroCaption: "Crawlspace moisture control for Winchester manufactured homes.",
  localIntroHeading: "Ground Vapor Barrier & Crawlspace Protection Near Winchester",
  localIntroParagraphs: [
    "Rural spacing means foot traffic under the home may be lighter — until one repair compacts torn plastic into mud. Swales and tree lines still park damp soil along one perimeter while the rest looks dusty.",
    "We encourage documentation before symptoms spread indoors. Winchester shares practical ties with Temecula, Hemet, Menifee, and Murrieta — vapor work can align with routes you already recognize without treating large lots as one-off islands.",
  ],
  serviceSummary:
    "Spread-out lots may need staging for debris haul — we set prep expectations from the first crawl walk.",
  whyChooseHeading: "Why Winchester Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home crawlspace experience",
      description:
        "Rural manufactured homes, longer skirting, and corridor routing are familiar scheduling territory.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description:
        "Photos help households review moisture findings even when some family is out of town.",
    },
    {
      icon: Handshake,
      title: "Honest moisture recommendations",
      description: "If ventilation should pair with a barrier on your lot, we explain why plainly.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California mobile home expertise",
      description: "Inland heat and seasonal moisture both shape what soil does beneath your home.",
    },
  ],
  nearbySectionHeading: "Ground Vapor Barrier Near Winchester",
  nearbySectionLead:
    "Winchester vapor barrier appointments often bundle with Temecula, Hemet, Menifee, and Murrieta along practical corridor routing.",
  nearbyCities: [
    { label: "Temecula", href: gvbPath("temecula-ca") },
    { label: "Hemet", href: gvbPath("hemet-ca") },
    { label: "Menifee", href: gvbPath("menifee-ca") },
    { label: "Murrieta", href: gvbPath("murrieta-ca") },
  ],
  faqSectionHeading: "Winchester Ground Vapor Barrier FAQs",
  faqs: [
    {
      question: "What does a ground vapor barrier do?",
      answer:
        "It reduces how much soil moisture becomes crawlspace humidity, helping protect insulation, subfloors, and indoor air in manufactured homes.",
    },
    {
      question: "How do I know if my Winchester crawlspace needs a vapor barrier?",
      answer:
        "Musty indoor notes, damp soil on inspection, or legacy plastic shredded at posts are common reasons. We verify with a crawl walkthrough.",
    },
    {
      question: "Can a vapor barrier help with musty odors?",
      answer:
        "Yes when odors are fed by ground evaporation. We mention other sources if we see them during inspection.",
    },
    {
      question: "Do you inspect the crawlspace first?",
      answer: "Always — rural lots still need measured prep and seam planning before install.",
    },
    {
      question:
        "Do you travel the 79 corridor with Temecula, Hemet, Menifee, and Murrieta for vapor barriers?",
      answer:
        "Yes — Winchester work commonly bundles with those cities. Share road access, gates, and pets when you book.",
    },
  ],
  finalCtaHeadline: "Schedule Ground Vapor Barrier Service in Winchester, CA",
  finalCtaSupporting:
    "Large lot with a musty crawl? Book All Around Mobile Home Services for Winchester vapor barrier evaluation.",
});

/** All registered Ground Vapor Barrier city pages (extend when adding cities). */
export const groundVaporBarrierCityPages: CityServicePageConfig[] = [
  groundVaporBarrierMurrietaCa,
  groundVaporBarrierTemeculaCa,
  groundVaporBarrierMenifeeCa,
  groundVaporBarrierWildomarCa,
  groundVaporBarrierLakeElsinoreCa,
  groundVaporBarrierHemetCa,
  groundVaporBarrierSunCityCa,
  groundVaporBarrierPerrisCa,
  groundVaporBarrierCanyonLakeCa,
  groundVaporBarrierWinchesterCa,
];
