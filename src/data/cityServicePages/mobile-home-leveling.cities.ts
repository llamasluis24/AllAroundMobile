/**
 * Mobile Home Leveling — per-city configs + factory for fast scaling.
 * How to add pages: see `src/data/city-service-pages/README.md`.
 */
import {
  MapPin,
  ShieldCheck,
  HardHat,
  MapPinned,
  DoorClosed,
  Move,
  AlertTriangle,
  Home,
  Gauge,
  Layers,
  Handshake,
  Eye,
  MessagesSquare,
} from "lucide-react";
import type { CityServicePageConfig } from "@/data/cityServicePageTypes";
import heroLevelingPhoto from "@/assets/work-leveling.jpg";

const mhlPath = (citySlug: string) => `/services/mobile-home-leveling/${citySlug}` as const;

/** Fields shared by every Mobile Home Leveling city page (template + parity with original Murrieta page). */
const MOBILE_HOME_LEVELING_CORE: Pick<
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
  serviceName: "Mobile Home Leveling",
  serviceSlug: "mobile-home-leveling",
  heroEyebrow: "Local mobile home service",
  primaryServicePageUrl: "/services/mobile-home-leveling",
  heroImageSrc: heroLevelingPhoto,
  heroImageAlt:
    "Hydraulic leveling equipment and pier supports beneath a manufactured home during adjustment",
  commonIssuesHeading: "Signs Your Mobile Home May Need Leveling",
  commonIssues: [
    { icon: Move, text: "Uneven or sloping floors that feel worse along certain walls or halls." },
    {
      icon: DoorClosed,
      text: "Doors that stick, drag, or swing open on their own when they used to stay put.",
    },
    {
      icon: AlertTriangle,
      text: "New or widening cracks around interior trim, door corners, or ceiling joints.",
    },
    {
      icon: Home,
      text: "Gaps or uneven lines near skirting, steps, or where the home meets porches and tie-ins.",
    },
    {
      icon: Gauge,
      text: "Soft spots, rolling floor feel, or spots that flex more than the rest of the interior.",
    },
    { icon: Layers, text: "Visible tilt, compression, or movement at individual piers or blocks." },
  ],
  whatWeDoHeading: "What Our Leveling Service Includes",
  whatWeDoIntro:
    "Every visit is built around what we can verify beneath the home — not assumptions from inside the living space alone.",
  whatWeDoItems: [
    "Under-home inspection with clear photo documentation of key support lines",
    "Pier and pad review for settlement, damage, or uneven bearing",
    "Support system evaluation relative to chassis loads and marriage lines",
    "Re-leveling recommendations tied to what we measure — not a one-size quote",
    "Adjustment of uneven areas when supports are sound and corrections are appropriate",
    "Repair recommendations when blocks, caps, or pads need replacement before leveling",
  ],
  whatWeDoNote:
    "We explain what we find clearly so homeowners understand whether leveling, support repair, or further structural work is needed.",
};

type MhlUnique = Omit<
  CityServicePageConfig,
  keyof typeof MOBILE_HOME_LEVELING_CORE | "breadcrumbs" | "trustBarItems" | "futureCityHubUrl"
>;

/** Compose a full config from city-specific fields + shared MHL template. Exported for new cities / tooling. */
export function createMobileHomeLevelingCityPage(unique: MhlUnique): CityServicePageConfig {
  return {
    ...MOBILE_HOME_LEVELING_CORE,
    ...unique,
    futureCityHubUrl: `/locations/${unique.citySlug}`,
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Mobile Home Leveling", href: "/services/mobile-home-leveling" },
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

/** Original Murrieta page — same URL and copy as the first shipped city-service page. */
export const mobileHomeLevelingMurrietaCa = createMobileHomeLevelingCityPage({
  cityName: "Murrieta",
  state: "CA",
  citySlug: "murrieta-ca",
  headline: "Mobile Home Leveling in Murrieta, CA",
  metaTitle: "Mobile Home Leveling in Murrieta, CA | All Around Mobile Home Services",
  metaDescription:
    "Need mobile home leveling in Murrieta, CA? All Around Mobile Home Services provides manufactured home leveling, re-leveling, support inspections, and pier adjustment recommendations throughout the Murrieta area.",
  heroSupporting:
    "All Around Mobile Home Services provides professional mobile home leveling, re-leveling, pier adjustments, and support inspections for manufactured homes throughout Murrieta and nearby communities.",
  heroCaption: "Manufactured home leveling and support inspection for Murrieta-area homeowners.",
  localIntroHeading: "Manufactured Home Leveling Services Near Murrieta",
  localIntroParagraphs: [
    "Many Murrieta homeowners rely on manufactured and mobile homes for comfortable, affordable living — but the same hillsides, seasonal moisture changes, and inland heat cycles that shape our neighborhoods can also affect how soil and supports behave under a home. Over time, pads compress, pier stacks shift slightly, and small movements can show up indoors as uneven floors or doors that no longer sit square.",
    "Catching those changes early usually means simpler corrections and fewer follow-on issues with skirting, openings, and under-home plumbing. An honest leveling assessment helps you understand what is actually moving under the home — and whether re-leveling, pier work, or support repairs are appropriate before symptoms turn into larger structural or moisture problems.",
  ],
  serviceSummary:
    "Our mobile home leveling process starts under the home: we review how your chassis is bearing on piers and pads, document high and low areas, and discuss measured correction options when leveling is truly needed — not a generic lift quote from the curb.",
  whyChooseHeading: "Why Murrieta Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Local manufactured home experience",
      description:
        "We work on manufactured homes week in and week out across the Murrieta area and understand how inland soil and support systems behave.",
    },
    {
      icon: Handshake,
      title: "Honest recommendations",
      description:
        "If your home is stable or only needs minor shims, we will say so. If there is real movement, we show you what we measured and why it matters.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description:
        "We prioritize under-home access so decisions are based on piers, pads, and beams — not guesses from the doorway.",
    },
    {
      icon: MessagesSquare,
      title: "Clear scheduling and communication",
      description:
        "Straightforward appointment coordination and plain-language summaries so you know what to expect before work begins.",
    },
  ],
  nearbySectionHeading: "Mobile Home Leveling Near Murrieta",
  nearbySectionLead:
    "We book manufactured home leveling along the same routes that already serve Temecula, Menifee, Wildomar, and Lake Elsinore — fewer one-off scheduling gaps for Murrieta homeowners.",
  nearbyCities: [
    { label: "Temecula", href: mhlPath("temecula-ca") },
    { label: "Menifee", href: mhlPath("menifee-ca") },
    { label: "Wildomar", href: mhlPath("wildomar-ca") },
    { label: "Lake Elsinore", href: mhlPath("lake-elsinore-ca") },
  ],
  faqSectionHeading: "Mobile Home Leveling in Murrieta FAQs",
  faqs: [
    {
      question: "How do I know if my mobile home in Murrieta needs leveling?",
      answer:
        "Interior clues such as multiple sticking doors, sloping hallways, or trim cracks often line up with support movement. The crawlspace confirms whether the chassis has drifted and how much. We document what we see so you are not guessing from symptoms alone.",
    },
    {
      question: "How long does mobile home leveling usually take?",
      answer:
        "Many straightforward visits are completed in a single day once the plan is clear. Larger corrections, multiple low zones, or piers that need rebuilding can take longer — we outline timing after the inspection.",
    },
    {
      question: "Do you inspect the supports before leveling?",
      answer:
        "Yes. We review pads, pier stacks, caps, and beam contact before recommending lifts or shims, and we flag damaged components that need repair first.",
    },
    {
      question: "Can damaged piers or pads affect leveling?",
      answer:
        "Absolutely. Crushed blocks, cracked caps, or sinking pads transfer load unevenly. Sometimes replacing or rebuilding a support is necessary before the home can be leveled safely.",
    },
    {
      question: "Do you service areas near Murrieta?",
      answer:
        "Yes — we regularly support homeowners in Temecula, Menifee, Wildomar, and Lake Elsinore. Call if you are unsure whether your address is in range.",
    },
  ],
  finalCtaHeadline: "Schedule Mobile Home Leveling in Murrieta, CA",
  finalCtaSupporting:
    "If your home feels uneven or you are noticing signs of settling, schedule an inspection with All Around Mobile Home Services.",
});

export const mobileHomeLevelingTemeculaCa = createMobileHomeLevelingCityPage({
  cityName: "Temecula",
  state: "CA",
  citySlug: "temecula-ca",
  headline: "Mobile Home Leveling in Temecula, CA",
  metaTitle: "Mobile Home Leveling in Temecula, CA | All Around Mobile Home Services",
  metaDescription:
    "Professional mobile home leveling in Temecula, CA: under-home inspections, pier and pad review, and measured re-leveling recommendations from All Around Mobile Home Services across Temecula and nearby communities.",
  heroSupporting:
    "Temecula manufactured homes see real foot traffic, seasonal heat, and hillside cuts that can stress support lines differently block to block. We provide crawlspace-first leveling assessments for homeowners who want clarity — not a quick curb-side guess.",
  heroCaption: "Leveling and pier inspection work for Temecula-area manufactured homes.",
  localIntroHeading: "Manufactured Home Leveling Services Near Temecula",
  localIntroParagraphs: [
    "From the wine-country benches to newer infill pockets off Temecula Parkway, lot grading and irrigation patterns can quietly move soil moisture around your piers. In manufactured housing, those small under-home shifts often arrive inside as sloping hallways, rubbing doors, or trim cracks that seem to “show up overnight.”",
    "Addressing leveling early in Temecula usually keeps corrections simpler — before skirting binds, marriage-line trim opens up, or plumbing runs see repeated stress. We document what changed under the chassis and talk through whether shimming, pier repair, or a measured re-level plan is the right next step for your specific home, even when friends or family in Murrieta, Wildomar, Menifee, or Winchester are comparing floor notes from their last visit.",
  ],
  serviceSummary:
    "We treat leveling as an engineering-minded crawlspace job: map supports, correlate interior symptoms to pier lines, and recommend adjustments only where measurements justify them — especially on sloped lots common around Temecula.",
  whyChooseHeading: "Why Temecula Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Local manufactured home experience",
      description:
        "We routinely work in Temecula and the surrounding mesa neighborhoods and understand how sun-baked soils and grading can influence pier stability.",
    },
    {
      icon: Handshake,
      title: "Honest recommendations",
      description:
        "You'll get a straight answer on whether movement is minor, seasonal, or something that truly needs correction — with photos you can keep.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description:
        "We inspect bearing points directly so Temecula homeowners are not deciding on a major lift based on a hunch from the kitchen floor alone.",
    },
    {
      icon: MessagesSquare,
      title: "Clear scheduling and communication",
      description:
        "Expect plain-language scheduling and a concise recap of what we measured, what it means, and what we recommend next.",
    },
  ],
  nearbySectionHeading: "Mobile Home Leveling Near Temecula",
  nearbySectionLead:
    "We route leveling for manufactured homes around Murrieta, Wildomar, Menifee, and Winchester as part of the same week's work when scheduling allows.",
  nearbyCities: [
    { label: "Murrieta", href: mhlPath("murrieta-ca") },
    { label: "Wildomar", href: mhlPath("wildomar-ca") },
    { label: "Menifee", href: mhlPath("menifee-ca") },
    { label: "Winchester", href: mhlPath("winchester-ca") },
  ],
  faqSectionHeading: "Mobile Home Leveling in Temecula FAQs",
  faqs: [
    {
      question: "How do I know if my mobile home in Temecula needs leveling?",
      answer:
        "Track interior symptoms — sticking doors, cabinet separation, rolling floors — then confirm with an under-home visit. In Temecula, hillside lots and long dry spells can exaggerate pier movement, so we always verify trends in the crawlspace.",
    },
    {
      question: "How long does mobile home leveling usually take?",
      answer:
        "Straightforward corrections are often completed in one visit once supports are documented. Multi-zone sag or pier rebuilds can extend the timeline; we set expectations after the inspection.",
    },
    {
      question: "Do you inspect the supports before leveling?",
      answer:
        "Yes. We review pier stacks, cap condition, and pad bearing before adjusting anything so we are not stacking shims on top of failed components.",
    },
    {
      question: "Can damaged piers or pads affect leveling?",
      answer:
        "They can make leveling unsafe or short-lived. If a pad is cracked or a stack is leaning, we recommend repairs first, then re-check heights.",
    },
    {
      question: "Do you service neighborhoods outside Temecula proper?",
      answer:
        "Yes — we often align Temecula visits with Murrieta, Wildomar, Menifee, and Winchester routing. Call with your address and we'll confirm coverage.",
    },
  ],
  finalCtaHeadline: "Schedule Mobile Home Leveling in Temecula, CA",
  finalCtaSupporting:
    "If your floors are telling a new story or doors are fighting the jamb, start with an inspection from All Around Mobile Home Services.",
});

export const mobileHomeLevelingMenifeeCa = createMobileHomeLevelingCityPage({
  cityName: "Menifee",
  state: "CA",
  citySlug: "menifee-ca",
  headline: "Mobile Home Leveling in Menifee, CA",
  metaTitle: "Mobile Home Leveling in Menifee, CA | All Around Mobile Home Services",
  metaDescription:
    "Menifee, CA mobile home leveling and support inspections from All Around Mobile Home Services — manufactured home re-leveling, pier evaluations, and clear recommendations tied to Sun City, Perris, Lake Elsinore, and Murrieta-adjacent Menifee neighborhoods.",
  heroSupporting:
    "Menifee's mix of older parks and newer infill means chassis supports can behave differently even on the same zip code. We focus on under-home evidence before recommending lifts for manufactured homes across the community.",
  heroCaption: "Manufactured home support inspections and leveling for Menifee homeowners.",
  localIntroHeading: "Manufactured Home Leveling Services Near Menifee",
  localIntroParagraphs: [
    "Menifee continues to grow, and that usually means new landscaping, irrigation, and hardscape work near homes built on tighter budgets for foundation prep. For manufactured housing, incremental loading and moisture changes can nudge individual pier lines out of plane faster than homeowners expect.",
    "Uneven floors are not always ‘just settling.’ When piers drift together, you can see doors migrate, vinyl gaps open, and skirting stress along one long wall. Our Menifee visits emphasize documentation — so you can decide on leveling or support repairs with a clear picture of what moved and why, even when your symptoms sound like stories you've heard from friends in Murrieta, Perris, Sun City, or Lake Elsinore.",
  ],
  serviceSummary:
    "Expect a crawlspace-centered process: beam and pier photos, height notes at problem lines, and recommendations that separate cosmetic quirks from real chassis tilt.",
  whyChooseHeading: "Why Menifee Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Local manufactured home experience",
      description:
        "We understand Menifee's blend of legacy parks and new developments, and how those environments load supports differently.",
    },
    {
      icon: Handshake,
      title: "Honest recommendations",
      description:
        "If the data shows stability, we won't sell a lift. If movement is real, we spell out which pier lines drive the symptoms.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description:
        "We inspect bearing contacts and shim packs directly — the only place leveling diagnosis is truly reliable.",
    },
    {
      icon: MessagesSquare,
      title: "Clear scheduling and communication",
      description:
        "You'll get practical scheduling options and a written-feeling verbal recap you can act on the same week.",
    },
  ],
  nearbySectionHeading: "Mobile Home Leveling Near Menifee",
  nearbySectionLead:
    "We coordinate leveling visits that tie Menifee together with Murrieta, Perris, Sun City, and Lake Elsinore when we're already routing through the area.",
  nearbyCities: [
    { label: "Murrieta", href: mhlPath("murrieta-ca") },
    { label: "Perris", href: mhlPath("perris-ca") },
    { label: "Sun City", href: mhlPath("sun-city-ca") },
    { label: "Lake Elsinore", href: mhlPath("lake-elsinore-ca") },
  ],
  faqSectionHeading: "Mobile Home Leveling in Menifee FAQs",
  faqs: [
    {
      question: "How do I know if my mobile home in Menifee needs leveling?",
      answer:
        "Pair interior symptoms with a crawlspace check. In Menifee, soil compaction from new construction nearby can accelerate pier movement — we confirm whether your chassis tilt matches what you're feeling inside.",
    },
    {
      question: "How long does mobile home leveling usually take?",
      answer:
        "Most contained corrections finish within a day. If we find multiple low zones or failed caps, we'll map a phased plan so you know how long the full correction should take.",
    },
    {
      question: "Do you inspect the supports before leveling?",
      answer:
        "Always. We won't adjust heights until we know pads, stacks, and marriage-line areas are safe to load.",
    },
    {
      question: "Can damaged piers or pads affect leveling?",
      answer:
        "Yes — especially on older Menifee homes where blocks have crushed or wood caps have split. We replace or rebuild those elements before final leveling where needed.",
    },
    {
      question: "Do you work near Sun City and the older park areas?",
      answer:
        "Yes — we regularly book leveling inspections for Sun City, Perris, Lake Elsinore, and Murrieta-adjacent Menifee addresses. Share your lot location and we'll confirm routing.",
    },
  ],
  finalCtaHeadline: "Schedule Mobile Home Leveling in Menifee, CA",
  finalCtaSupporting:
    "Worried about uneven floors or new gaps along skirting? Book an inspection with All Around Mobile Home Services.",
});

export const mobileHomeLevelingWildomarCa = createMobileHomeLevelingCityPage({
  cityName: "Wildomar",
  state: "CA",
  citySlug: "wildomar-ca",
  headline: "Mobile Home Leveling in Wildomar, CA",
  metaTitle: "Mobile Home Leveling in Wildomar, CA | All Around Mobile Home Services",
  metaDescription:
    "Wildomar, CA manufactured home leveling with crawlspace inspections and pier adjustments from All Around Mobile Home Services — honest recommendations for homeowners who neighbor Murrieta, Temecula, Lake Elsinore, and Menifee.",
  heroSupporting:
    "Wildomar sits on the transition between steeper foothill soils and the inland valley floor — a recipe for uneven bearing if piers were spaced widely or pads sit on softer pockets. We inspect first, then discuss leveling only where it is warranted.",
  heroCaption: "Under-home leveling assessments for Wildomar manufactured homes.",
  localIntroHeading: "Manufactured Home Leveling Services Near Wildomar",
  localIntroParagraphs: [
    "Wildomar neighborhoods often blend rural parcel sizing with suburban density, which can mean drainage swales, long drive grades, and irrigation spray that keeps one side of a home wetter than the other. Manufactured homes react to that imbalance through pier settlement and slow chassis twist.",
    "Because many properties here back to open space, wind and seasonal heat cycles can dry soils quickly after winter rain — another reason small movements show up as seasonal door problems. We help Wildomar homeowners understand whether the pattern is cosmetic fatigue or a support line that truly needs re-leveling.",
  ],
  serviceSummary:
    "We combine interior walk-through notes with crawlspace height checks so Wildomar homeowners see how pier lines correlate to the rooms that feel off.",
  whyChooseHeading: "Why Wildomar Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Local manufactured home experience",
      description:
        "We work the I-15 corridor regularly and understand how Wildomar's mix of hillside cuts and soft pockets affects piers.",
    },
    {
      icon: Handshake,
      title: "Honest recommendations",
      description:
        "No blanket lifts — only adjustments tied to measurable deviation and component condition.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description:
        "Flashlight-first documentation beats guessing from a hallway that feels ‘a little off.’",
    },
    {
      icon: MessagesSquare,
      title: "Clear scheduling and communication",
      description:
        "You'll know when we're arriving, what access we need, and what we found before we pack up.",
    },
  ],
  nearbySectionHeading: "Mobile Home Leveling Near Wildomar",
  nearbySectionLead:
    "Wildomar sits between Murrieta, Temecula, Lake Elsinore, and Menifee — we plan leveling crews along those same connections.",
  nearbyCities: [
    { label: "Murrieta", href: mhlPath("murrieta-ca") },
    { label: "Temecula", href: mhlPath("temecula-ca") },
    { label: "Lake Elsinore", href: mhlPath("lake-elsinore-ca") },
    { label: "Menifee", href: mhlPath("menifee-ca") },
  ],
  faqSectionHeading: "Mobile Home Leveling in Wildomar FAQs",
  faqs: [
    {
      question: "How do I know if my mobile home in Wildomar needs leveling?",
      answer:
        "Look for clusters of symptoms — not one sticky door in isolation. Wildomar's soils can shift seasonally; we verify in the crawlspace whether pier heights track your interior story.",
    },
    {
      question: "How long does mobile home leveling usually take?",
      answer:
        "Many homes return to tolerance in a single day if supports are serviceable. Heavier pier rebuilds extend the schedule; we clarify after photos and measurements.",
    },
    {
      question: "Do you inspect the supports before leveling?",
      answer: "Yes — including caps, shims, and pad edges. We won't lift on crushed material.",
    },
    {
      question: "Can damaged piers or pads affect leveling?",
      answer:
        "Failed caps make leveling unsafe. We replace deteriorated pieces first when Wildomar soils have hammered the same pier line for years.",
    },
    {
      question: "Do you travel to properties near the lake hills?",
      answer:
        "Yes — we routinely schedule Wildomar work alongside Murrieta, Temecula, Lake Elsinore, and Menifee routing. Call with cross streets and we'll confirm timing.",
    },
  ],
  finalCtaHeadline: "Schedule Mobile Home Leveling in Wildomar, CA",
  finalCtaSupporting:
    "Hillside breeze and new symptoms indoors? Start with a Wildomar inspection from All Around Mobile Home Services.",
});

export const mobileHomeLevelingLakeElsinoreCa = createMobileHomeLevelingCityPage({
  cityName: "Lake Elsinore",
  state: "CA",
  citySlug: "lake-elsinore-ca",
  headline: "Mobile Home Leveling in Lake Elsinore, CA",
  metaTitle: "Mobile Home Leveling in Lake Elsinore, CA | All Around Mobile Home Services",
  metaDescription:
    "Lake Elsinore manufactured home leveling: pier inspections, pad checks, and re-leveling support from All Around Mobile Home Services for homes near the lake bowl and surrounding benches.",
  heroSupporting:
    "Lake Elsinore's wind, lake-effect moisture, and steep lots can stress skirting and chassis lines differently in winter versus summer. We document pier behavior so leveling plans make sense for your specific site.",
  heroCaption: "Support inspections and leveling for Lake Elsinore manufactured homes.",
  localIntroHeading: "Manufactured Home Leveling Services Near Lake Elsinore",
  localIntroParagraphs: [
    "Homes around the lake bowl often sit on grades that shed water quickly after storms, then bake hard for months. That wet/dry swing travels straight down pier lines — you'll feel it first as trim cracks or floors that seem to ‘walk’ toward the low corner of a room.",
    "Manufactured homes near canyon pockets or view lots may also see torsion: one end of the chassis loads hotter than the other. We focus on identifying which pier runs are low or over-compressed in Lake Elsinore so corrections stay targeted rather than oversized, and we line logistics with Wildomar, Murrieta, Canyon Lake, or Perris stops when that keeps your week sane.",
  ],
  serviceSummary:
    "Our Lake Elsinore process blends moisture-aware reasoning with hard measurements — helpful when seasonal soil swings exaggerate minor tilt.",
  whyChooseHeading: "Why Lake Elsinore Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Local manufactured home experience",
      description:
        "We know how lake-adjacent microclimates and bench lots load manufactured homes differently than flat inland sites.",
    },
    {
      icon: Handshake,
      title: "Honest recommendations",
      description:
        "You'll understand what is seasonal flex versus progressive settling before approving work.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description:
        "We photograph problem pier lines so you can see the same offsets we are measuring.",
    },
    {
      icon: MessagesSquare,
      title: "Clear scheduling and communication",
      description:
        "We keep communication direct — especially when wind days or lake-adjacent access is tight.",
    },
  ],
  nearbySectionHeading: "Mobile Home Leveling Near Lake Elsinore",
  nearbySectionLead:
    "We book visits around the lake bowl and line up routing with Wildomar, Murrieta, Canyon Lake, and Perris when it keeps crews efficient for homeowners.",
  nearbyCities: [
    { label: "Wildomar", href: mhlPath("wildomar-ca") },
    { label: "Murrieta", href: mhlPath("murrieta-ca") },
    { label: "Canyon Lake", href: mhlPath("canyon-lake-ca") },
    { label: "Perris", href: mhlPath("perris-ca") },
  ],
  faqSectionHeading: "Mobile Home Leveling in Lake Elsinore FAQs",
  faqs: [
    {
      question: "How do I know if my mobile home in Lake Elsinore needs leveling?",
      answer:
        "Correlate wind-driven drafts at skirting with interior slope. If multiple doors and a floor plane feel off together, we confirm pier heights under the home rather than blaming ‘just the lake breeze.’",
    },
    {
      question: "How long does mobile home leveling usually take?",
      answer:
        "Single-zone corrections often finish in a day. If your home sits on a steep offset lot with multiple sag lines, we may stage work — you'll know upfront.",
    },
    {
      question: "Do you inspect the supports before leveling?",
      answer:
        "Yes — Lake Elsinore soils can hide cracked pads; we find them before stacking new shims.",
    },
    {
      question: "Can damaged piers or pads affect leveling?",
      answer:
        "Worn caps and tilted stacks mean loads skip to the wrong bearing point. We rebuild those zones before a final plane correction.",
    },
    {
      question: "Do you serve Canyon Lake and the north bench neighborhoods?",
      answer:
        "Yes — many leveling calls tie Lake Elsinore together with Wildomar, Murrieta, Canyon Lake, and Perris. Tell us your access constraints and we'll plan accordingly.",
    },
  ],
  finalCtaHeadline: "Schedule Mobile Home Leveling in Lake Elsinore, CA",
  finalCtaSupporting:
    "Seasonal symptoms piling up? Schedule a crawlspace-backed inspection with All Around Mobile Home Services.",
});

export const mobileHomeLevelingHemetCa = createMobileHomeLevelingCityPage({
  cityName: "Hemet",
  state: "CA",
  citySlug: "hemet-ca",
  headline: "Mobile Home Leveling in Hemet, CA",
  metaTitle: "Mobile Home Leveling in Hemet, CA | All Around Mobile Home Services",
  metaDescription:
    "Hemet, CA mobile home leveling specialists at All Around Mobile Home Services — manufactured home inspections, aged pier reviews, and careful re-leveling plans for San Jacinto Valley neighborhoods.",
  heroSupporting:
    "Hemet's long, hot summers and established mobile home parks mean supports often age in plain sight — caps crack, shims compress, and interior symptoms creep in slowly. We help valley homeowners interpret what is normal wear versus a chassis that needs correction.",
  heroCaption: "Manufactured home leveling consultations for Hemet and the San Jacinto Valley.",
  localIntroHeading: "Manufactured Home Leveling Services Near Hemet",
  localIntroParagraphs: [
    "San Jacinto Valley soils can go from saturated winter profiles to rock-hard summer clays fast. That cycle works on pier pads year after year, especially on homes where original installations ran tight budgets on blocking density.",
    "Because many Hemet properties matured alongside mature landscaping, irrigation and tree roots can also influence moisture on one side of a home. We pair those site clues with under-home measurements so you are not guessing whether a soft hallway is simple age or a drifting beam line — the same valley swings people notice around Menifee, Sun City, Winchester, or Perris, just with your pier heights on the record.",
  ],
  serviceSummary:
    "Older valley homes get an especially careful look at cap condition and shim history — we want leveling to last once heat returns.",
  whyChooseHeading: "Why Hemet Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Local manufactured home experience",
      description:
        "We understand Hemet's inventory of legacy homes and how decades of inland heat treat pier materials.",
    },
    {
      icon: Handshake,
      title: "Honest recommendations",
      description:
        "If supports are tired but stable, we'll outline maintenance instead of pushing a lift.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description:
        "Valley humidity can hide wood cap issues — we inspect contacts closely before adjusting.",
    },
    {
      icon: MessagesSquare,
      title: "Clear scheduling and communication",
      description:
        "We communicate realistic timelines when multiple pier rebuilds are part of the fix.",
    },
  ],
  nearbySectionHeading: "Mobile Home Leveling Near Hemet",
  nearbySectionLead:
    "We route manufactured home work from Hemet toward Menifee, Sun City, Winchester, and Perris along the valley highways.",
  nearbyCities: [
    { label: "Menifee", href: mhlPath("menifee-ca") },
    { label: "Sun City", href: mhlPath("sun-city-ca") },
    { label: "Winchester", href: mhlPath("winchester-ca") },
    { label: "Perris", href: mhlPath("perris-ca") },
  ],
  faqSectionHeading: "Mobile Home Leveling in Hemet FAQs",
  faqs: [
    {
      question: "How do I know if my mobile home in Hemet needs leveling?",
      answer:
        "Watch for trim reopening after you've already adjusted doors once, or floors that feel worse every summer. Hemet homes often show progressive sag rather than sudden failure — the crawlspace tells the difference.",
    },
    {
      question: "How long does mobile home leveling usually take?",
      answer:
        "If piers only need shims, a day is common. Valley homes with brittle stacks may need rebuild days — we sequence that clearly.",
    },
    {
      question: "Do you inspect the supports before leveling?",
      answer: "Yes — we treat aged caps as suspect until proven sound.",
    },
    {
      question: "Can damaged piers or pads affect leveling?",
      answer:
        "Extremely common in older parks. We replace failed elements so new shims do not telescope the problem upward.",
    },
    {
      question: "Do you still travel to east valley neighborhoods?",
      answer:
        "Yes — we regularly schedule inspections that pair Hemet with Menifee, Sun City, Winchester, and Perris routing. Share park or APN info if access is tight.",
    },
  ],
  finalCtaHeadline: "Schedule Mobile Home Leveling in Hemet, CA",
  finalCtaSupporting:
    "Valley heat and slow-settling floors? Book an inspection with All Around Mobile Home Services.",
});

export const mobileHomeLevelingSunCityCa = createMobileHomeLevelingCityPage({
  cityName: "Sun City",
  state: "CA",
  citySlug: "sun-city-ca",
  headline: "Mobile Home Leveling in Sun City, CA",
  metaTitle: "Mobile Home Leveling in Sun City, CA | All Around Mobile Home Services",
  metaDescription:
    "Sun City, CA manufactured home leveling with All Around Mobile Home Services — gentle, inspection-led re-leveling and pier reviews tailored to active-adult communities and legacy park homes.",
  heroSupporting:
    "Sun City's active-adult communities prize predictable, low-drama home maintenance. We approach leveling the same way: thorough under-home photos, conservative recommendations, and careful communication before any lift.",
  heroCaption: "Discreet, documented leveling assessments for Sun City manufactured homes.",
  localIntroHeading: "Manufactured Home Leveling Services Near Sun City",
  localIntroParagraphs: [
    "Manufactured homes in Sun City often sit on sites groomed decades ago with uniform pads — a good install when new, but inland soils still move. The result is a slow, honest sag pattern: bathroom doors that scrape first, or hall seams telegraphing twist toward the wet-wall side of the home.",
    "Because many residents split time away from home or host family nearby — sometimes between Menifee, Hemet, Perris, and Murrieta — small symptoms can go unnoticed until they cascade into skirting damage or trip hazards at steps. We focus on early, evidence-based corrections that respect Sun City pacing: clear options, no fear-based sales language.",
  ],
  serviceSummary:
    "Expect extra patience with access gates, carports, and narrow crawl hatches — we plan the inspection so you are not surprised by the process.",
  whyChooseHeading: "Why Sun City Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Local manufactured home experience",
      description:
        "We understand the layout rhythm of Sun City neighborhoods and how retirement-community homes age.",
    },
    {
      icon: Handshake,
      title: "Honest recommendations",
      description:
        "Conservative guidance matters here — we'll separate optional touch-ups from true leveling needs.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description:
        "We verify pier lines directly, even when access is tight, before quoting corrections.",
    },
    {
      icon: MessagesSquare,
      title: "Clear scheduling and communication",
      description:
        "We'll coordinate calmly around your availability — no rushed callbacks or vague arrival windows.",
    },
  ],
  nearbySectionHeading: "Mobile Home Leveling Near Sun City",
  nearbySectionLead:
    "Sun City sits within Menifee — we line up leveling visits with Menifee, Hemet, Perris, and Murrieta routing when that keeps appointments simple.",
  nearbyCities: [
    { label: "Menifee", href: mhlPath("menifee-ca") },
    { label: "Hemet", href: mhlPath("hemet-ca") },
    { label: "Perris", href: mhlPath("perris-ca") },
    { label: "Murrieta", href: mhlPath("murrieta-ca") },
  ],
  faqSectionHeading: "Mobile Home Leveling in Sun City FAQs",
  faqs: [
    {
      question: "How do I know if my mobile home in Sun City needs leveling?",
      answer:
        "Track slow changes: recurring door adjustments, uneven thresholds, or gaps that return after you ‘fixed’ them. Sun City homes often show polite, gradual movement — we verify depth in the crawlspace.",
    },
    {
      question: "How long does mobile home leveling usually take?",
      answer:
        "Straightforward shimming may take only part of a day. If multiple pier lines need rebuilds, we'll phase the workload so you can plan around errands or appointments.",
    },
    {
      question: "Do you inspect the supports before leveling?",
      answer: "Yes — especially older cap and block combinations common in mature communities.",
    },
    {
      question: "Can damaged piers or pads affect leveling?",
      answer: "Yes — brittle stacks make lifts temporary. We replace unsound material first.",
    },
    {
      question: "Do you work inside Sun City neighborhoods with HOA or park rules?",
      answer:
        "Often — share any access rules up front. We keep documentation organized if your community asks for contractor paperwork, and we coordinate Menifee, Hemet, Perris, and Murrieta routing when it lines up with your gate or parking setup.",
    },
  ],
  finalCtaHeadline: "Schedule Mobile Home Leveling in Sun City, CA",
  finalCtaSupporting:
    "Prefer a calm, well-explained inspection? Call All Around Mobile Home Services for Sun City manufactured homes.",
});

export const mobileHomeLevelingPerrisCa = createMobileHomeLevelingCityPage({
  cityName: "Perris",
  state: "CA",
  citySlug: "perris-ca",
  headline: "Mobile Home Leveling in Perris, CA",
  metaTitle: "Mobile Home Leveling in Perris, CA | All Around Mobile Home Services",
  metaDescription:
    "Perris manufactured home leveling from All Around Mobile Home Services — crawlspace inspections, pier adjustments, and honest estimates for homes along the I-215 corridor and older valley pockets.",
  heroSupporting:
    "Perris blends high-desert dryness with bursts of storm drainage off surrounding hills. Manufactured homes here can see pier lines respond to those swings, especially on lots with long irrigation runs or gravel pads that shed water unevenly.",
  heroCaption: "Under-home leveling diagnostics for Perris manufactured homes.",
  localIntroHeading: "Manufactured Home Leveling Services Near Perris",
  localIntroParagraphs: [
    "The I-215 corridor pushed rapid growth around Perris, but many manufactured homes sit on earlier-generation pad and pier schedules that assumed gentler moisture profiles. When soils stiffen and soften across seasons, interior finishes exaggerate the story first — cracked texture, proud baseboards, or tub gaps that were not there five years ago.",
    "Rail-adjacent and hillside-view lots can add vibration and eccentric loading, another reason to correlate symptoms with actual pier measurements. Our Perris inspections aim to separate ‘house quirks’ from support drift so you invest in fixes that match the real under-home condition — and when crews are already moving through Menifee, Lake Elsinore, Sun City, or Hemet, we use that rhythm instead of inventing a special trip every time.",
  ],
  serviceSummary:
    "We emphasize pad edges and drainage context in Perris — helpful when storms rewrite soil stiffness in a weekend.",
  whyChooseHeading: "Why Perris Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Local manufactured home experience",
      description:
        "We book leveling inspections along the same Menifee, Lake Elsinore, Sun City, and Hemet routes homeowners already use for errands — fewer ‘maybe next month’ delays.",
    },
    {
      icon: Handshake,
      title: "Honest recommendations",
      description:
        "If storm runoff is influencing one corner, we'll say so — not hide behind a generic lift quote.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description: "Photos and notes from beneath the chassis keep everyone aligned on what moved.",
    },
    {
      icon: MessagesSquare,
      title: "Clear scheduling and communication",
      description:
        "Logistics for valley wind days and tight side-yard access get discussed before we arrive.",
    },
  ],
  nearbySectionHeading: "Mobile Home Leveling Near Perris",
  nearbySectionLead:
    "Perris sits on the same practical loop as Menifee, Lake Elsinore, Sun City, and Hemet — we batch manufactured home leveling along those ties whenever it helps homeowners.",
  nearbyCities: [
    { label: "Menifee", href: mhlPath("menifee-ca") },
    { label: "Lake Elsinore", href: mhlPath("lake-elsinore-ca") },
    { label: "Sun City", href: mhlPath("sun-city-ca") },
    { label: "Hemet", href: mhlPath("hemet-ca") },
  ],
  faqSectionHeading: "Mobile Home Leveling in Perris FAQs",
  faqs: [
    {
      question: "How do I know if my mobile home in Perris needs leveling?",
      answer:
        "Watch for diagonal cracking or trim that opens after spring rain then tightens — a clue soil is cycling. We document pier movement so you are not chasing paint-only fixes.",
    },
    {
      question: "How long does mobile home leveling usually take?",
      answer:
        "Most straightforward corrections fit in a day. Multi-line rebuilds get scheduled when caps are beyond shimming.",
    },
    {
      question: "Do you inspect the supports before leveling?",
      answer:
        "Always — especially after wet winters that test gravel pad perimeters common in Perris.",
    },
    {
      question: "Can damaged piers or pads affect leveling?",
      answer:
        "Yes — vibration-prone lots can accelerate cap crush. We replace as needed, then re-plane.",
    },
    {
      question: "How do you schedule leveling visits around Perris?",
      answer:
        "Call with your street address first — coverage shifts with the week's routes. We often batch Perris visits with Menifee, Lake Elsinore, Sun City, and Hemet stops when that keeps crews on schedule.",
    },
  ],
  finalCtaHeadline: "Schedule Mobile Home Leveling in Perris, CA",
  finalCtaSupporting:
    "Storm season showing new gaps? Get a Perris inspection booked with All Around Mobile Home Services.",
});

export const mobileHomeLevelingCanyonLakeCa = createMobileHomeLevelingCityPage({
  cityName: "Canyon Lake",
  state: "CA",
  citySlug: "canyon-lake-ca",
  headline: "Mobile Home Leveling in Canyon Lake, CA",
  metaTitle: "Mobile Home Leveling in Canyon Lake, CA | All Around Mobile Home Services",
  metaDescription:
    "Canyon Lake, CA manufactured home leveling from All Around Mobile Home Services — pier inspections on sloped lots, pad checks, and careful re-leveling for lake-adjacent manufactured homes.",
  heroSupporting:
    "Steep driveway grades, tight side yards, and lake-community access mean Canyon Lake homes hide pier problems until they're obvious indoors. We plan leveling visits around real crawlspace access and honest measurements — not guesses from the street.",
  heroCaption: "Measured leveling support for Canyon Lake manufactured homes on hillside lots.",
  localIntroHeading: "Manufactured Home Leveling Services Near Canyon Lake",
  localIntroParagraphs: [
    "Lots here often prioritize views and shoreline proximity — pier grids sometimes follow challenging topography. When one side of a home loads hotter than the other, you may feel it as a rolling floor toward the lake-facing wall long before skirting looks uneven.",
    "Seasonal tourism and higher humidity near the water can also soften soils differently than drier benches a few streets away. That microclimate mix means Canyon Lake leveling decisions should always reference actual pier heights, not just interior finish patches — we batch honest crawlspace time with Lake Elsinore, Menifee, Wildomar, and Perris routing when gate rules and driveways allow.",
  ],
  serviceSummary:
    "We call out eccentric loading early — important when hillside homes telegraph twist into expensive interior repairs if ignored.",
  whyChooseHeading: "Why Canyon Lake Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Local manufactured home experience",
      description:
        "We routinely handle manufactured homes with aggressive grades and offset crawl hatches.",
    },
    {
      icon: Handshake,
      title: "Honest recommendations",
      description:
        "If access limits what we can adjust safely in one visit, you'll hear that clearly — not mid-project.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description:
        "We document the pier lines that track your interior slope before touching shims.",
    },
    {
      icon: MessagesSquare,
      title: "Clear scheduling and communication",
      description:
        "Gated entries and narrow side clearances get confirmed when you book — fewer surprises on arrival day.",
    },
  ],
  nearbySectionHeading: "Mobile Home Leveling Near Canyon Lake",
  nearbySectionLead:
    "Canyon Lake appointments often ride the same week as Lake Elsinore, Menifee, Wildomar, and Perris — helpful when gate access needs a little extra coordination.",
  nearbyCities: [
    { label: "Lake Elsinore", href: mhlPath("lake-elsinore-ca") },
    { label: "Menifee", href: mhlPath("menifee-ca") },
    { label: "Wildomar", href: mhlPath("wildomar-ca") },
    { label: "Perris", href: mhlPath("perris-ca") },
  ],
  faqSectionHeading: "Mobile Home Leveling in Canyon Lake FAQs",
  faqs: [
    {
      question: "How do I know if my mobile home in Canyon Lake needs leveling?",
      answer:
        "View lots often show twist before obvious pier tilt outside. If your low spot aims consistently downslope toward the lake side, we verify chassis drift under the home rather than assuming it is only subfloor flex.",
    },
    {
      question: "How long does mobile home leveling usually take?",
      answer:
        "Tight access can add setup time, but corrections still often finish within a day once supports are sound. Complex rebuilds may need a return visit — we'll say so early.",
    },
    {
      question: "Do you inspect the supports before leveling?",
      answer:
        "Yes — hillside homes can hide cracked pads behind tight clearances; we still verify.",
    },
    {
      question: "Can damaged piers or pads affect leveling?",
      answer:
        "Slope lots concentrate load on fewer piers when stacks fail — replacement first, then plane correction.",
    },
    {
      question: "Do you work with HOA gate access in Canyon Lake?",
      answer:
        "Often — share gate codes or visitor rules when booking so we can line up Lake Elsinore, Menifee, Wildomar, and Perris routing without burning crew time at the gate.",
    },
  ],
  finalCtaHeadline: "Schedule Mobile Home Leveling in Canyon Lake, CA",
  finalCtaSupporting:
    "Sloped lot and shifting floors? All Around Mobile Home Services can inspect before problems widen.",
});

export const mobileHomeLevelingWinchesterCa = createMobileHomeLevelingCityPage({
  cityName: "Winchester",
  state: "CA",
  citySlug: "winchester-ca",
  headline: "Mobile Home Leveling in Winchester, CA",
  metaTitle: "Mobile Home Leveling in Winchester, CA | All Around Mobile Home Services",
  metaDescription:
    "Winchester, CA mobile home leveling with All Around Mobile Home Services — rural-lot pier inspections, manufactured home re-leveling, and scheduling tied to Temecula, Hemet, Menifee, and Murrieta runs.",
  heroSupporting:
    "Winchester's rural parcels and horse-country lots often mean long pad runs, expansive grading, and manufactured homes that see different wind and drainage than tighter suburban lots. We translate those site realities into a leveling plan you can trust.",
  heroCaption: "Leveling and pier checks for Winchester-area manufactured homes on larger lots.",
  localIntroHeading: "Manufactured Home Leveling Services Near Winchester",
  localIntroParagraphs: [
    "When homes sit on larger parcels, owners sometimes assume a soft floor is ‘just how mobiles feel’ — but rural lots can mask progressive sag until skirting tears or steps pull away. Winchester properties may also rely on perimeter drainage swales that keep one corner wetter through spring, speeding pad settlement on that side.",
    "Because access can include longer hose bibs, detached garages, and offset parking pads, pier lines may be inspected less often than in tight communities. We encourage Winchester homeowners to treat recurring interior symptoms as a prompt for a documented crawlspace check rather than repeated cosmetic tweaks.",
  ],
  serviceSummary:
    "We note haul routes and crawl clearance on bigger lots — logistics matter when jacks need level, firm ground.",
  whyChooseHeading: "Why Winchester Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Local manufactured home experience",
      description:
        "We book valley-to-corridor routes through Winchester that already include Temecula, Hemet, Menifee, and Murrieta — familiar ground for manufactured-home support work.",
    },
    {
      icon: Handshake,
      title: "Honest recommendations",
      description:
        "Rural homes sometimes need staging for equipment — if so, you'll hear the plan before work starts.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description:
        "We photograph pier conditions so larger-lot homeowners can review findings remotely with family if needed.",
    },
    {
      icon: MessagesSquare,
      title: "Clear scheduling and communication",
      description:
        "Dirt-drive access, dogs, and gate locks get confirmed up front to protect your schedule.",
    },
  ],
  nearbySectionHeading: "Mobile Home Leveling Near Winchester",
  nearbySectionLead:
    "Winchester shares practical ties with Temecula, Hemet, Menifee, and Murrieta — we schedule leveling that respects those distances instead of treating your lot like an island.",
  nearbyCities: [
    { label: "Temecula", href: mhlPath("temecula-ca") },
    { label: "Hemet", href: mhlPath("hemet-ca") },
    { label: "Menifee", href: mhlPath("menifee-ca") },
    { label: "Murrieta", href: mhlPath("murrieta-ca") },
  ],
  faqSectionHeading: "Mobile Home Leveling in Winchester FAQs",
  faqs: [
    {
      question: "How do I know if my mobile home in Winchester needs leveling?",
      answer:
        "On large lots, verify symptoms in multiple rooms. If sag follows a straight line down the home, pier drift is likely — we measure to confirm rather than assuming it's flex only.",
    },
    {
      question: "How long does mobile home leveling usually take?",
      answer:
        "Rural access can add setup, but many jobs still complete in a day. If equipment staging needs half a day, we build that into the plan.",
    },
    {
      question: "Do you inspect the supports before leveling?",
      answer:
        "Yes — wide lots still concentrate load on specific pier runs; we find the lows before lifting.",
    },
    {
      question: "Can damaged piers or pads affect leveling?",
      answer:
        "Pads on long gravel perimeters can cup unevenly. We replace or rebuild when shims would bridge a failing bearing point.",
    },
    {
      question: "Do you travel Horsethief Canyon and the 79 corridor regularly?",
      answer:
        "Yes — Winchester jobs often bundle with Temecula, Hemet, Menifee, and Murrieta routing along the 79 and connecting highways. Call with your road access details.",
    },
  ],
  finalCtaHeadline: "Schedule Mobile Home Leveling in Winchester, CA",
  finalCtaSupporting:
    "Spread-out lot with new interior symptoms? Book All Around Mobile Home Services for a Winchester inspection.",
});

/** All registered Mobile Home Leveling city pages (extend when adding cities). */
export const mobileHomeLevelingCityPages: CityServicePageConfig[] = [
  mobileHomeLevelingMurrietaCa,
  mobileHomeLevelingTemeculaCa,
  mobileHomeLevelingMenifeeCa,
  mobileHomeLevelingWildomarCa,
  mobileHomeLevelingLakeElsinoreCa,
  mobileHomeLevelingHemetCa,
  mobileHomeLevelingSunCityCa,
  mobileHomeLevelingPerrisCa,
  mobileHomeLevelingCanyonLakeCa,
  mobileHomeLevelingWinchesterCa,
];
