/**
 * Skirting Installation & Repair — city pages at `/services/mobile-home-skirting/:citySlug`.
 * Hub page route on this site: `/services/skirting` (see `services.skirting.tsx`).
 */
import {
  MapPin,
  ShieldCheck,
  HardHat,
  MapPinned,
  PanelRight,
  Wind,
  Droplets,
  Bug,
  DoorOpen,
  Handshake,
  Eye,
  MessagesSquare,
} from "lucide-react";
import type { CityServicePageConfig } from "@/data/cityServicePageTypes";
import imgSkirtingHero from "@/assets/skirting-hero-showcase.png";

const mhsPath = (citySlug: string) => `/services/mobile-home-skirting/${citySlug}` as const;

const MOBILE_HOME_SKIRTING_CORE: Pick<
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
  serviceName: "Skirting Installation & Repair",
  serviceSlug: "mobile-home-skirting",
  heroEyebrow: "Local mobile home service",
  primaryServicePageUrl: "/services/skirting",
  heroImageSrc: imgSkirtingHero,
  heroImageAlt:
    "Mobile home skirting installation with clean vinyl panels, vents, and trim along the home perimeter",
  commonIssuesHeading: "Signs Your Skirting May Need Attention",
  commonIssues: [
    {
      icon: PanelRight,
      text: "Cracked, warped, or missing panels that leave gaps along the perimeter.",
    },
    {
      icon: Wind,
      text: "Storm or wind damage — lifted corners, rattling trim, or panels pulling loose.",
    },
    {
      icon: Droplets,
      text: "Moisture odors, staining near access openings, or poor airflow at the crawlspace edge.",
    },
    {
      icon: Bug,
      text: "Evidence of pests, burrowing, or daylight visible where skirting should seal the base.",
    },
    {
      icon: DoorOpen,
      text: "Access doors that bind, sag, or no longer line up for safe crawlspace entry.",
    },
    {
      icon: PanelRight,
      text: "Brittle older vinyl or faded metal skirting that hurts curb appeal and cracks easily.",
    },
  ],
  whatWeDoHeading: "What Our Skirting Service Includes",
  whatWeDoIntro:
    "We treat skirting as both protection and presentation — secure panels, sensible vents, and access you can actually use.",
  whatWeDoItems: [
    "Perimeter review of existing skirting, vents, trim, and access panels",
    "Targeted skirting repairs for damaged sections, storm impacts, and loose track or ground contact",
    "Full skirting installation and replacement when patching is no longer cost-effective",
    "Ventilation planning so under-home airflow supports a drier, healthier crawlspace",
    "Access door and service opening adjustments for safer inspections and maintenance",
    "Material guidance when upgrading older skirting for durability, wind resistance, and appearance",
  ],
  whatWeDoNote:
    "We explain where repairs are enough, where replacement makes sense, and how venting ties into long-term moisture control — so you are not guessing from the curb alone.",
};

type MhsUnique = Omit<
  CityServicePageConfig,
  keyof typeof MOBILE_HOME_SKIRTING_CORE | "breadcrumbs" | "trustBarItems" | "futureCityHubUrl"
>;

export function createMobileHomeSkirtingCityPage(unique: MhsUnique): CityServicePageConfig {
  return {
    ...MOBILE_HOME_SKIRTING_CORE,
    ...unique,
    futureCityHubUrl: `/locations/${unique.citySlug}`,
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Skirting", href: "/services/skirting" },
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

export const mobileHomeSkirtingMurrietaCa = createMobileHomeSkirtingCityPage({
  cityName: "Murrieta",
  state: "CA",
  citySlug: "murrieta-ca",
  headline: "Skirting Installation & Repair in Murrieta, CA",
  metaTitle: "Skirting Installation & Repair in Murrieta, CA | All Around Mobile Home Services",
  metaDescription:
    "Murrieta mobile home skirting installation and repair: damaged panels, venting, access doors, and perimeter protection. All Around Mobile Home Services serves Murrieta and nearby communities.",
  heroSupporting:
    "Protect your crawlspace and sharpen curb appeal with skirting installs and repairs built for Murrieta’s wind, heat, and hillside lots — from small panel swaps to full perimeter refreshes.",
  heroCaption: "Clean skirting lines, vents, and access details for Murrieta manufactured homes.",
  localIntroHeading: "Skirting Installation & Repair Near Murrieta",
  localIntroParagraphs: [
    "Skirting does more than tidy the base of a manufactured home: it helps control how air moves at the perimeter, discourages pests, and keeps your under-home space from feeling like an afterthought when neighbors or buyers walk the lot.",
    "In Murrieta, seasonal heat and occasional wind bursts can stress older vinyl or loose trim. When panels crack or pull away, moisture and critters get an easier path in. We walk the full perimeter, document what failed, and talk through repairs versus replacement before cutting new material.",
  ],
  serviceSummary:
    "Whether you need a few panels after a wind event or a full re-skirt with updated vents and access doors, we align the plan with how your home actually sits on the lot — not a one-size exterior package.",
  whyChooseHeading: "Why Murrieta Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Local manufactured home experience",
      description:
        "We work Murrieta properties regularly and understand how inland exposure treats skirting and ground contact.",
    },
    {
      icon: Handshake,
      title: "Honest recommendations",
      description:
        "If a tight repair solves the problem, we will say so. If perimeter age makes replacement smarter, you will see why before approving work.",
    },
    {
      icon: Eye,
      title: "Crawlspace-minded details",
      description:
        "Vents and access panels are planned for real inspections — not just aesthetics at the street.",
    },
    {
      icon: MessagesSquare,
      title: "Clear communication",
      description:
        "You will know what we are replacing, what we are reusing, and how scheduling lines up with weather windows.",
    },
  ],
  nearbySectionHeading: "Skirting Installation & Repair Near Murrieta",
  nearbySectionLead:
    "We route Murrieta skirting jobs alongside Temecula, Menifee, Wildomar, and Lake Elsinore when the calendar allows.",
  nearbyCities: [
    { label: "Temecula", href: mhsPath("temecula-ca") },
    { label: "Menifee", href: mhsPath("menifee-ca") },
    { label: "Wildomar", href: mhsPath("wildomar-ca") },
    { label: "Lake Elsinore", href: mhsPath("lake-elsinore-ca") },
  ],
  faqSectionHeading: "Murrieta Skirting FAQs",
  faqs: [
    {
      question: "How do I know if my Murrieta home needs skirting repair versus full replacement?",
      answer:
        "Isolated cracks or wind-loosened panels often repair cleanly. Widespread brittleness, multiple missing sections, or failed ground contact up and down the perimeter usually point to replacement. We show you the difference on a walk-around before quoting.",
    },
    {
      question: "Do you handle ventilation when you replace skirting?",
      answer:
        "Yes — vents are part of a healthy perimeter. We place them to support airflow goals for your crawlspace without punching unnecessary holes in new panels.",
    },
    {
      question: "Can skirting help with pests around the base of the home?",
      answer:
        "Tight, continuous skirting closes obvious entry points. It is not a magic barrier, but paired with sensible access doors it removes the easy gaps animals exploit.",
    },
    {
      question: "What about access panels for future crawlspace work?",
      answer:
        "We install or adjust service openings where they make sense for inspections, vapor work, or leveling follow-ups — sized for real use, not token flaps.",
    },
    {
      question: "Do you work near Murrieta in neighboring cities?",
      answer:
        "Yes — we regularly schedule skirting visits that tie to Temecula, Menifee, Wildomar, and Lake Elsinore routing. Call with your address if you are just outside city limits.",
    },
  ],
  finalCtaHeadline: "Schedule Skirting Installation & Repair in Murrieta, CA",
  finalCtaSupporting:
    "Tired of rattling panels or visible gaps at the base? Book a Murrieta perimeter review with All Around Mobile Home Services.",
});

export const mobileHomeSkirtingTemeculaCa = createMobileHomeSkirtingCityPage({
  cityName: "Temecula",
  state: "CA",
  citySlug: "temecula-ca",
  headline: "Skirting Installation & Repair in Temecula, CA",
  metaTitle: "Skirting Installation & Repair in Temecula, CA | All Around Mobile Home Services",
  metaDescription:
    "Temecula manufactured home skirting: installs, repairs, venting, and access panels from All Around Mobile Home Services — wind-smart perimeter work across mesa and valley homes.",
  heroSupporting:
    "Temecula’s afternoon winds and sun-baked lots can fatigue skirting fasteners faster than homeowners expect. We focus on clean installs, storm-smart trim, and vents that still breathe when the Santa Anas push through.",
  heroCaption: "Perimeter skirting work for Temecula manufactured homes.",
  localIntroHeading: "Skirting Installation & Repair Near Temecula",
  localIntroParagraphs: [
    "Wine-country benches and newer infill streets both share the same practical need: skirting that stays put, looks intentional from the street, and does not fight your landscaper’s irrigation line along the home.",
    "When panels cup, crack, or pull away, crawlspace moisture patterns can shift and critters notice. Our Temecula visits pair a curb-side review with what your access door reveals — so fixes match real conditions, not guesswork.",
  ],
  serviceSummary:
    "From patching wind-lifted corners to full perimeter replacement with updated access, we prioritize details that survive grading, heat, and seasonal gusts.",
  whyChooseHeading: "Why Temecula Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Wind- and sun-aware installs",
      description:
        "We account for Temecula exposure when we set trim, ground contact, and vent spacing — fewer call-backs after the next blow.",
    },
    {
      icon: Handshake,
      title: "Straightforward scopes",
      description:
        "You will see what is cosmetic versus structural at the perimeter before approving material orders.",
    },
    {
      icon: Eye,
      title: "Access that makes sense",
      description:
        "Inspections and future under-home service are easier when access panels land in usable spots.",
    },
    {
      icon: MessagesSquare,
      title: "Scheduling you can plan around",
      description:
        "We communicate arrival windows and prep needs — helpful on tighter side yards and winery-adjacent lots.",
    },
  ],
  nearbySectionHeading: "Skirting Installation & Repair Near Temecula",
  nearbySectionLead:
    "We batch Temecula skirting work with Murrieta, Wildomar, Menifee, and Winchester routing when it keeps your project moving.",
  nearbyCities: [
    { label: "Murrieta", href: mhsPath("murrieta-ca") },
    { label: "Wildomar", href: mhsPath("wildomar-ca") },
    { label: "Menifee", href: mhsPath("menifee-ca") },
    { label: "Winchester", href: mhsPath("winchester-ca") },
  ],
  faqSectionHeading: "Temecula Skirting FAQs",
  faqs: [
    {
      question: "Can wind really ruin skirting that looked fine last season?",
      answer:
        "Yes — heat cycling softens some plastics while gusts test fasteners. If corners lift or tracks pull, we address the root attachment issue, not just snap a panel back in place.",
    },
    {
      question: "Do you replace skirting after leveling work?",
      answer:
        "Often. Chassis adjustments can change reveal lines at the base. We remeasure the perimeter so new or reset skirting follows the home cleanly.",
    },
    {
      question: "Will new skirting help curb appeal for a sale?",
      answer:
        "Fresh, even panels and tidy vents read as cared-for maintenance — buyers notice dragging trim and sun-bleached gaps first.",
    },
    {
      question: "How do you handle irrigation spray against the home?",
      answer:
        "We call out chronic wet lines at the ground contact and may suggest trim or grading tweaks with your landscaper so panels are not soaking every night.",
    },
    {
      question: "Do you route skirting visits outside Temecula proper?",
      answer:
        "Yes — we align many jobs with Murrieta, Wildomar, Menifee, and Winchester stops. Share your cross streets and we will confirm timing.",
    },
  ],
  finalCtaHeadline: "Schedule Skirting Installation & Repair in Temecula, CA",
  finalCtaSupporting:
    "Panels lifting in the breeze? Start with a Temecula perimeter check from All Around Mobile Home Services.",
});

export const mobileHomeSkirtingMenifeeCa = createMobileHomeSkirtingCityPage({
  cityName: "Menifee",
  state: "CA",
  citySlug: "menifee-ca",
  headline: "Skirting Installation & Repair in Menifee, CA",
  metaTitle: "Skirting Installation & Repair in Menifee, CA | All Around Mobile Home Services",
  metaDescription:
    "Menifee mobile home skirting installation and repairs: vinyl and metal options, vents, access doors, and perimeter fixes from All Around Mobile Home Services.",
  heroSupporting:
    "Menifee combines legacy parks and newer streets — skirting conditions vary block by block. We quote from a full perimeter walk, not a drive-by guess, and keep vents and access practical for real under-home service.",
  heroCaption: "Skirting repairs and installs for Menifee manufactured homes.",
  localIntroHeading: "Skirting Installation & Repair Near Menifee",
  localIntroParagraphs: [
    "Newer landscaping and tighter lot envelopes often mean sprinklers hug the base of the home. Skirting that is even slightly open invites moisture stains, weeds at the track, and the kind of small pest paths that grow over a summer.",
    "Older neighborhoods sometimes run brittle vinyl that cracks when you try to snug a panel back after a mower bump. We show you where patching ends and where fresh material buys peace of mind — especially before wind season.",
  ],
  serviceSummary:
    "Expect clear perimeter photos, honest panel counts, and a vent plan that matches how your crawlspace actually breathes — not a stock kit dropped at the curb.",
  whyChooseHeading: "Why Menifee Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Local experience",
      description:
        "We understand the mix of park homes and infill in Menifee — different expectations, same crawlspace realities.",
    },
    {
      icon: Handshake,
      title: "No mystery line items",
      description:
        "Linear feet, access openings, and vent counts are spelled out before work starts.",
    },
    {
      icon: Eye,
      title: "Moisture-smart details",
      description: "We watch ground contact and splash patterns that chew up bottom tracks early.",
    },
    {
      icon: MessagesSquare,
      title: "Neighborly scheduling",
      description:
        "Side yards and RV pads get respect — we confirm access paths before crews arrive.",
    },
  ],
  nearbySectionHeading: "Skirting Installation & Repair Near Menifee",
  nearbySectionLead:
    "Menifee skirting crews often pair stops with Murrieta, Perris, Sun City, and Lake Elsinore on the same routing week.",
  nearbyCities: [
    { label: "Murrieta", href: mhsPath("murrieta-ca") },
    { label: "Perris", href: mhsPath("perris-ca") },
    { label: "Sun City", href: mhsPath("sun-city-ca") },
    { label: "Lake Elsinore", href: mhsPath("lake-elsinore-ca") },
  ],
  faqSectionHeading: "Menifee Skirting FAQs",
  faqs: [
    {
      question: "Is it worth patching skirting on an older Menifee home?",
      answer:
        "If the track is sound and damage is localized, yes. If panels shatter when you touch them or ground contact is failing in long runs, replacement usually costs less than chasing patches.",
    },
    {
      question: "Do you add access doors where there were none?",
      answer:
        "When inspections or future repairs need a realistic entry, we cut service openings that meet practical spacing — not random holes.",
    },
    {
      question: "Can skirting help with weeds and debris under the home?",
      answer:
        "A continuous perimeter limits what blows or grows into the crawlspace edge — pairing skirting with simple grading helps even more.",
    },
    {
      question: "What materials do you recommend for inland sun?",
      answer:
        "We discuss vinyl versus metal versus composite based on exposure, budget, and how crisp you want the street view — no one-size answer.",
    },
    {
      question: "Do you serve Sun City and Menifee edges toward Perris or Lake Elsinore?",
      answer:
        "Yes — we book skirting along the same corridors as Murrieta, Perris, Sun City, and Lake Elsinore. Send the address and we will confirm.",
    },
  ],
  finalCtaHeadline: "Schedule Skirting Installation & Repair in Menifee, CA",
  finalCtaSupporting:
    "Gaps at the base or rattling trim? All Around Mobile Home Services can review your Menifee perimeter.",
});

export const mobileHomeSkirtingWildomarCa = createMobileHomeSkirtingCityPage({
  cityName: "Wildomar",
  state: "CA",
  citySlug: "wildomar-ca",
  headline: "Skirting Installation & Repair in Wildomar, CA",
  metaTitle: "Skirting Installation & Repair in Wildomar, CA | All Around Mobile Home Services",
  metaDescription:
    "Wildomar manufactured home skirting installs and repairs with sensible vents and access doors — perimeter protection from All Around Mobile Home Services.",
  heroSupporting:
    "Wildomar’s blend of open-space edges and suburban density means wind and drainage gradients show up at skirting first. We stabilize panels, refresh vents, and rebuild access that survives the next season.",
  heroCaption: "Perimeter skirting for Wildomar-area manufactured homes.",
  localIntroHeading: "Skirting Installation & Repair Near Wildomar",
  localIntroParagraphs: [
    "Long side yards and swale lines can keep one face of the home wetter than the other — skirting track rots or pulls there first while the street side still looks okay.",
    "When panels flap after storms, homeowners sometimes silence them with screws that fight thermal movement. We prefer repairs that let material expand and still stay sealed — important when summer heat returns fast after winter rain.",
  ],
  serviceSummary:
    "We correlate interior drafts or pest calls with actual gaps at the base, then repair or replace in runs that make sense for wind exposure on your lot.",
  whyChooseHeading: "Why Wildomar Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Corridor familiarity",
      description:
        "Wildomar sits on the same practical routes as Murrieta and Lake Elsinore — we know the soil and wind patterns that stress bases.",
    },
    {
      icon: Handshake,
      title: "Measured fixes",
      description:
        "We do not paper over failing track — if the ground line is the problem, we say so.",
    },
    {
      icon: Eye,
      title: "Vent discipline",
      description: "Enough airflow without turning the crawlspace into a dust tunnel matters here.",
    },
    {
      icon: MessagesSquare,
      title: "Plain scheduling",
      description: "Rural driveways and horse-property gates get confirmed up front.",
    },
  ],
  nearbySectionHeading: "Skirting Installation & Repair Near Wildomar",
  nearbySectionLead:
    "Wildomar projects often ride with Murrieta, Temecula, Lake Elsinore, and Menifee on the calendar.",
  nearbyCities: [
    { label: "Murrieta", href: mhsPath("murrieta-ca") },
    { label: "Temecula", href: mhsPath("temecula-ca") },
    { label: "Lake Elsinore", href: mhsPath("lake-elsinore-ca") },
    { label: "Menifee", href: mhsPath("menifee-ca") },
  ],
  faqSectionHeading: "Wildomar Skirting FAQs",
  faqs: [
    {
      question: "Why does my skirting look worse on just one side of the house?",
      answer:
        "Drainage, irrigation, or a prevailing wind lane often concentrates wear. We replace or repair in targeted runs instead of hiding the weak side behind cosmetic patches.",
    },
    {
      question: "Can you match existing skirting if only part is damaged?",
      answer:
        "Sometimes — profile and sun fade matter. If a match will read patchy, we discuss blending strategies or a phased full side.",
    },
    {
      question: "Do access doors really matter on a tight crawlspace?",
      answer:
        "Yes — future vapor, pier, or leveling work is safer and faster when inspectors can enter without dismantling half the perimeter.",
    },
    {
      question: "How do you handle homeowner-installed patches?",
      answer:
        "We remove ad-hoc screws or tape that trap moisture, then rebuild attachments the material manufacturer intended.",
    },
    {
      question: "Do you travel throughout Wildomar toward Temecula or Elsinore?",
      answer:
        "Yes — skirting routes commonly include Murrieta, Temecula, Lake Elsinore, and Menifee. Call with gate or easement notes.",
    },
  ],
  finalCtaHeadline: "Schedule Skirting Installation & Repair in Wildomar, CA",
  finalCtaSupporting:
    "Perimeter gaps after the last wind? Book Wildomar skirting help with All Around Mobile Home Services.",
});

export const mobileHomeSkirtingLakeElsinoreCa = createMobileHomeSkirtingCityPage({
  cityName: "Lake Elsinore",
  state: "CA",
  citySlug: "lake-elsinore-ca",
  headline: "Skirting Installation & Repair in Lake Elsinore, CA",
  metaTitle:
    "Skirting Installation & Repair in Lake Elsinore, CA | All Around Mobile Home Services",
  metaDescription:
    "Lake Elsinore mobile home skirting: wind-smart installs, moisture-aware vents, and access panels from All Around Mobile Home Services near the lake bowl and benches.",
  heroSupporting:
    "Lake-effect gusts and steep view lots load skirting differently on each face of the home. We install and repair with wind clips, tidy vents, and access that still lines up when seasonal moisture swings arrive.",
  heroCaption: "Skirting installation and repair for Lake Elsinore manufactured homes.",
  localIntroHeading: "Skirting Installation & Repair Near Lake Elsinore",
  localIntroParagraphs: [
    "Homes near the bowl can see more grit and steady breeze at the base — skirting that rattles or gapes is both noisy and an open invite for moisture paths that do not show up until a humid week.",
    "Bench lots add grade challenges: one end of the home may sit taller on piers while the ground line wanders. We measure reveal before ordering panels so the street view stays even, not stair-stepped.",
  ],
  serviceSummary:
    "We combine appearance goals with wind resistance — helpful when the next dusty blow tests every loose corner on the block.",
  whyChooseHeading: "Why Lake Elsinore Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Lake-adjacent experience",
      description:
        "We know how micro-breezes and hillside grades stress skirting differently than flat valley blocks.",
    },
    {
      icon: Handshake,
      title: "Honest material calls",
      description:
        "If only the windward side needs rebuild, we say so — not upsell a full wrap unnecessarily.",
    },
    {
      icon: Eye,
      title: "Moisture-aware venting",
      description: "Balanced vents matter when humidity spikes near the water.",
    },
    {
      icon: MessagesSquare,
      title: "Clear arrival planning",
      description: "Tight side streets and steep driveways get confirmed before crews load in.",
    },
  ],
  nearbySectionHeading: "Skirting Installation & Repair Near Lake Elsinore",
  nearbySectionLead:
    "Lake Elsinore skirting visits pair naturally with Wildomar, Murrieta, Canyon Lake, and Perris routing.",
  nearbyCities: [
    { label: "Wildomar", href: mhsPath("wildomar-ca") },
    { label: "Murrieta", href: mhsPath("murrieta-ca") },
    { label: "Canyon Lake", href: mhsPath("canyon-lake-ca") },
    { label: "Perris", href: mhsPath("perris-ca") },
  ],
  faqSectionHeading: "Lake Elsinore Skirting FAQs",
  faqs: [
    {
      question: "Should skirting vent differently near the lake?",
      answer:
        "We follow sensible venting for your crawlspace volume and access pattern — sometimes that means a different count than an inland flat lot, but never random extra holes.",
    },
    {
      question: "Can skirting reduce grit blowing under the home?",
      answer:
        "A sealed, well-vented perimeter cuts obvious gaps where wind drives dust and leaves into the crawlspace edge.",
    },
    {
      question: "What if panels faded unevenly?",
      answer:
        "We discuss whether spot replacement will look banded. Sometimes a fascia-style trim refresh reads cleaner than chasing mismatched vintages.",
    },
    {
      question: "Do storm seasons change your install schedule?",
      answer:
        "We watch wind windows for tall ladder work and explain if a phased repair makes sense until weather stabilizes.",
    },
    {
      question: "Do you schedule skirting work around the lake toward neighboring cities?",
      answer:
        "Yes — many installs line up with Wildomar, Murrieta, Canyon Lake, and Perris on the same routing week. Share access constraints early.",
    },
  ],
  finalCtaHeadline: "Schedule Skirting Installation & Repair in Lake Elsinore, CA",
  finalCtaSupporting:
    "Wind-beaten panels or uneven reveal lines? All Around Mobile Home Services can review your Lake Elsinore perimeter.",
});

export const mobileHomeSkirtingHemetCa = createMobileHomeSkirtingCityPage({
  cityName: "Hemet",
  state: "CA",
  citySlug: "hemet-ca",
  headline: "Skirting Installation & Repair in Hemet, CA",
  metaTitle: "Skirting Installation & Repair in Hemet, CA | All Around Mobile Home Services",
  metaDescription:
    "Hemet manufactured home skirting installation and repair: heat-aged panels, access doors, vents, and full replacements from All Around Mobile Home Services.",
  heroSupporting:
    "Valley heat ages skirting plastic and ground contact faster than many owners realize. We replace brittle runs, rebuild access that still works for crawlspace visits, and keep vents sensible for San Jacinto summers.",
  heroCaption: "Skirting work for Hemet-area manufactured homes.",
  localIntroHeading: "Skirting Installation & Repair Near Hemet",
  localIntroParagraphs: [
    "Older parks and mature trees mean irrigation and root moisture can hug one long wall while the opposite face bakes. Skirting failure often shows up asymmetrically — the street looks fine while the back track has pulled away.",
    "When homeowners wait until pests or odors prompt action, panel stock is sometimes too brittle to patch. We show where surgical repair ends and where fresh material is the calmer long-term choice.",
  ],
  serviceSummary:
    "We prioritize safe access doors and vent counts that match real crawlspace volume — especially on legacy installs that never planned for today’s inspection expectations.",
  whyChooseHeading: "Why Hemet Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Valley-savvy crews",
      description:
        "Heat-cycled skirting behaves differently — we plan attachments and expansion gaps accordingly.",
    },
    {
      icon: Handshake,
      title: "Patient explanations",
      description:
        "If your budget fits a phased repair now and a full side later, we map that honestly.",
    },
    {
      icon: Eye,
      title: "Access-first mindset",
      description:
        "Under-home work is part of manufactured home life; we size doors you will actually use.",
    },
    {
      icon: MessagesSquare,
      title: "Straightforward timing",
      description: "Park and tight-lot access gets confirmed before materials arrive.",
    },
  ],
  nearbySectionHeading: "Skirting Installation & Repair Near Hemet",
  nearbySectionLead:
    "Hemet routing often bundles Menifee, Sun City, Winchester, and Perris skirting stops on the same swing.",
  nearbyCities: [
    { label: "Menifee", href: mhsPath("menifee-ca") },
    { label: "Sun City", href: mhsPath("sun-city-ca") },
    { label: "Winchester", href: mhsPath("winchester-ca") },
    { label: "Perris", href: mhsPath("perris-ca") },
  ],
  faqSectionHeading: "Hemet Skirting FAQs",
  faqs: [
    {
      question: "Does extreme heat make skirting brittle?",
      answer:
        "Yes — years of UV and expansion cycles fatigue plastic and fasteners. We test whether panels still flex safely before promising another winter of reliability.",
    },
    {
      question: "Can you upgrade vents without replacing everything?",
      answer:
        "Often — if the perimeter is sound, we can add or relocate vent locations to better match airflow needs.",
    },
    {
      question: "What if my home sits close to irrigation heads?",
      answer:
        "We talk about splash lines and may suggest drip or emitter tweaks with your landscaper so new track is not soaking daily.",
    },
    {
      question: "Do you handle metal skirting in older parks?",
      answer:
        "Yes — dents, rust, and loose ground channel have specific fixes; sometimes metal is the right replacement when sun exposure is extreme.",
    },
    {
      question: "Do you travel from Hemet toward Menifee, Sun City, Winchester, or Perris?",
      answer:
        "Regularly — skirting crews line up valley stops across those cities. Call with your park or lot notes.",
    },
  ],
  finalCtaHeadline: "Schedule Skirting Installation & Repair in Hemet, CA",
  finalCtaSupporting:
    "Brittle panels or sagging access doors? Book a Hemet perimeter walk with All Around Mobile Home Services.",
});

export const mobileHomeSkirtingSunCityCa = createMobileHomeSkirtingCityPage({
  cityName: "Sun City",
  state: "CA",
  citySlug: "sun-city-ca",
  headline: "Skirting Installation & Repair in Sun City, CA",
  metaTitle: "Skirting Installation & Repair in Sun City, CA | All Around Mobile Home Services",
  metaDescription:
    "Sun City mobile home skirting: neat installs, vented perimeters, and discrete repairs for active-adult manufactured homes — All Around Mobile Home Services.",
  heroSupporting:
    "Sun City homes benefit from skirting that looks tidy from the sidewalk and still allows calm crawlspace access when maintenance is due — we keep recommendations practical and easy to understand.",
  heroCaption: "Skirting installation and repair tailored for Sun City manufactured homes.",
  localIntroHeading: "Skirting Installation & Repair Near Sun City",
  localIntroParagraphs: [
    "Uniform pads and predictable setbacks can hide slow skirting wear — until one storm peels a corner or a guest trips on a proud panel edge. Early fixes usually mean smaller scopes than waiting for pest or moisture cues.",
    "Many residents compare notes with family around Menifee, Hemet, Perris, or Murrieta — your crawlspace edge still needs its own measurements. We document gaps and vent spacing so decisions feel grounded, not rushed.",
  ],
  serviceSummary:
    "We favor clean fascia lines, sensible access doors, and vent counts that match modest crawl heights common in mature communities.",
  whyChooseHeading: "Why Sun City Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Community pacing",
      description: "We respect active-adult schedules and HOA or park paperwork when it applies.",
    },
    {
      icon: Handshake,
      title: "Conservative scopes",
      description: "Cosmetic trim work is not billed as a full re-skirt unless it truly is.",
    },
    {
      icon: Eye,
      title: "Low-drama inspections",
      description:
        "Clear photos and plain language — helpful when adult children help coordinate repairs.",
    },
    {
      icon: MessagesSquare,
      title: "Reliable arrival communication",
      description: "Gate codes and carport clearances are confirmed before trucks roll in.",
    },
  ],
  nearbySectionHeading: "Skirting Installation & Repair Near Sun City",
  nearbySectionLead:
    "Sun City work often lines up with Menifee, Hemet, Perris, and Murrieta routing so appointments stay predictable.",
  nearbyCities: [
    { label: "Menifee", href: mhsPath("menifee-ca") },
    { label: "Hemet", href: mhsPath("hemet-ca") },
    { label: "Perris", href: mhsPath("perris-ca") },
    { label: "Murrieta", href: mhsPath("murrieta-ca") },
  ],
  faqSectionHeading: "Sun City Skirting FAQs",
  faqs: [
    {
      question: "Can you keep skirting looking uniform across a long street-facing wall?",
      answer:
        "Yes — we pay attention to course lines, vent rhythm, and trim wraps so the base reads intentional, not patched together.",
    },
    {
      question: "What if I only need a small repair before selling?",
      answer:
        "We quote the minimum credible fix that still photographs well — then note anything a buyer’s inspector might flag.",
    },
    {
      question: "Do you handle access gates or park rules?",
      answer:
        "Share requirements up front. We keep paperwork tidy when communities ask for contractor documentation.",
    },
    {
      question: "Are vents noisy?",
      answer:
        "Properly installed vented skirting should not howl. If older vents whistle, we replace or rebalance placement.",
    },
    {
      question: "Do you coordinate Sun City skirting with nearby city routing?",
      answer:
        "Yes — many appointments align with Menifee, Hemet, Perris, and Murrieta in the same week, which can shorten wait times for materials runs.",
    },
  ],
  finalCtaHeadline: "Schedule Skirting Installation & Repair in Sun City, CA",
  finalCtaSupporting:
    "Want a cleaner perimeter without a stressful project? Call All Around Mobile Home Services in Sun City.",
});

export const mobileHomeSkirtingPerrisCa = createMobileHomeSkirtingCityPage({
  cityName: "Perris",
  state: "CA",
  citySlug: "perris-ca",
  headline: "Skirting Installation & Repair in Perris, CA",
  metaTitle: "Skirting Installation & Repair in Perris, CA | All Around Mobile Home Services",
  metaDescription:
    "Perris manufactured home skirting installs and storm repairs with balanced vents and access doors — All Around Mobile Home Services along the 215 corridor.",
  heroSupporting:
    "Perris lots see hard dry spells punctuated by fast runoff off nearby benches. Skirting has to handle dust, wind, and splash at the ground line — we rebuild perimeters with those realities in mind.",
  heroCaption: "Skirting repairs and installs for Perris manufactured homes.",
  localIntroHeading: "Skirting Installation & Repair Near Perris",
  localIntroParagraphs: [
    "Gravel pads and long side yards can hide perimeter wear until panels start clattering at night or daylight peeks through at pet height. Catching track failure early keeps replacements from becoming emergency full wraps.",
    "When neighbors along Menifee, Lake Elsinore, Sun City, or Hemet mention similar symptoms, it is usually soil moisture — not mystery. We still verify your line lengths, vent count, and access before ordering stock.",
  ],
  serviceSummary:
    "We emphasize ground-channel integrity and storm-ready attachments so the next surprise shower is not the day panels lift again.",
  whyChooseHeading: "Why Perris Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "215-corridor familiarity",
      description:
        'Skirting jobs stack naturally with nearby valley communities — realistic ETAs instead of vague "sometime next month" promises.',
    },
    {
      icon: Handshake,
      title: "Transparent quantities",
      description: "Linear feet and accessory counts are part of the conversation before deposit.",
    },
    {
      icon: Eye,
      title: "Drainage-aware installs",
      description: "We look at how water leaves the lot, not just how panels look head-on.",
    },
    {
      icon: MessagesSquare,
      title: "Logistics up front",
      description: "Tight RV-side access or shared driveways get confirmed before materials ship.",
    },
  ],
  nearbySectionHeading: "Skirting Installation & Repair Near Perris",
  nearbySectionLead:
    "Perris skirting schedules often pair with Menifee, Lake Elsinore, Sun City, and Hemet to keep crews efficient.",
  nearbyCities: [
    { label: "Menifee", href: mhsPath("menifee-ca") },
    { label: "Lake Elsinore", href: mhsPath("lake-elsinore-ca") },
    { label: "Sun City", href: mhsPath("sun-city-ca") },
    { label: "Hemet", href: mhsPath("hemet-ca") },
  ],
  faqSectionHeading: "Perris Skirting FAQs",
  faqs: [
    {
      question: "Does Perris dust affect skirting fasteners?",
      answer:
        "Grit can accelerate wear at slide joints and ground channel. We clean bearing surfaces and use hardware suited to inland exposure.",
    },
    {
      question: "Can you mix repair panels after a hail or mower incident?",
      answer:
        "If profiles still match and fade is close, yes. Otherwise we discuss partial-face replacement so the patch does not read as a scar.",
    },
    {
      question: "What about skirting after re-leveling?",
      answer:
        "Plane changes alter reveal. We rehang or replace courses so the base plane follows the chassis cleanly.",
    },
    {
      question: "Do you add skirting vents during replacement?",
      answer: "Yes — vent layout is part of the quote, not an afterthought.",
    },
    {
      question: "How do you schedule skirting around Perris and neighboring cities?",
      answer:
        "We batch work with Menifee, Lake Elsinore, Sun City, and Hemet whenever routing allows. Call with your address for the next available window.",
    },
  ],
  finalCtaHeadline: "Schedule Skirting Installation & Repair in Perris, CA",
  finalCtaSupporting:
    "Storm-tossed panels or tired perimeter trim? All Around Mobile Home Services serves Perris manufactured homes.",
});

export const mobileHomeSkirtingCanyonLakeCa = createMobileHomeSkirtingCityPage({
  cityName: "Canyon Lake",
  state: "CA",
  citySlug: "canyon-lake-ca",
  headline: "Skirting Installation & Repair in Canyon Lake, CA",
  metaTitle: "Skirting Installation & Repair in Canyon Lake, CA | All Around Mobile Home Services",
  metaDescription:
    "Canyon Lake mobile home skirting on sloped lots: secure installs, vents, access doors, and repairs from All Around Mobile Home Services.",
  heroSupporting:
    "Steep approaches and HOA gate patterns mean Canyon Lake skirting has to look sharp and survive hillside winds. We plan lifts, vest access, and vent spacing so the perimeter performs — not just photographs well.",
  heroCaption: "Hillside skirting details for Canyon Lake manufactured homes.",
  localIntroHeading: "Skirting Installation & Repair Near Canyon Lake",
  localIntroParagraphs: [
    "Lots that chase a view often leave one side of the home taller on piers, which changes how skirting courses stack. Without a careful layout, you get uneven reveals or stressed corners that fail after the first hot week.",
    "Lake-area humidity can soften soils on shaded faces while the sunny side dries hard — skirting sees shear stress at corners. We align repairs with those patterns and sync logistics with Lake Elsinore, Menifee, Wildomar, and Perris when gates narrow your window.",
  ],
  serviceSummary:
    "We call out hillside wind lanes and driveway pinch points before promising a one-day wrap — honest timelines beat surprise reschedules at the HOA lane.",
  whyChooseHeading: "Why Canyon Lake Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Slope-lot experience",
      description:
        "Aggressive grades are normal here — our installs account for reveal and ground contact along the full perimeter.",
    },
    {
      icon: Handshake,
      title: "Gate-aware scheduling",
      description:
        "Visitor rules and narrow easements get handled in the plan, not improvised at arrival.",
    },
    {
      icon: Eye,
      title: "Wind-smart attachments",
      description: "Corners and long runs get detail that resists the canyon breeze cycle.",
    },
    {
      icon: MessagesSquare,
      title: "Clear crew communication",
      description: "You will know where ladders land and how long access paths need to stay clear.",
    },
  ],
  nearbySectionHeading: "Skirting Installation & Repair Near Canyon Lake",
  nearbySectionLead:
    "Canyon Lake jobs frequently ride with Lake Elsinore, Menifee, Wildomar, and Perris routing so HOA time slots stay practical.",
  nearbyCities: [
    { label: "Lake Elsinore", href: mhsPath("lake-elsinore-ca") },
    { label: "Menifee", href: mhsPath("menifee-ca") },
    { label: "Wildomar", href: mhsPath("wildomar-ca") },
    { label: "Perris", href: mhsPath("perris-ca") },
  ],
  faqSectionHeading: "Canyon Lake Skirting FAQs",
  faqs: [
    {
      question: "Is skirting harder on steep driveways?",
      answer:
        "Staging and ladder work take planning, but installs are routine with the right layout. We may split very long runs across two visits for safety.",
    },
    {
      question: "Can HOA color rules still look modern?",
      answer:
        "Yes — material palettes include neutral tones and clean trim profiles that satisfy most guidelines while updating curb appeal.",
    },
    {
      question: "Do lake winds justify heavier fasteners?",
      answer:
        "Often on exposed corners. We specify attachments matched to exposure instead of minimum code-of-thumb guesses.",
    },
    {
      question: "What if my access door is hard to reach on the low side?",
      answer:
        "We relocate or resize service openings where practical so future crawlspace visits are not gymnastics.",
    },
    {
      question: "Do you coordinate Canyon Lake skirting with nearby towns?",
      answer:
        "Yes — Lake Elsinore, Menifee, Wildomar, and Perris often share a routing week; mention gate constraints when you call.",
    },
  ],
  finalCtaHeadline: "Schedule Skirting Installation & Repair in Canyon Lake, CA",
  finalCtaSupporting:
    "Sloped lot with skirting gaps? All Around Mobile Home Services plans Canyon Lake perimeters carefully.",
});

export const mobileHomeSkirtingWinchesterCa = createMobileHomeSkirtingCityPage({
  cityName: "Winchester",
  state: "CA",
  citySlug: "winchester-ca",
  headline: "Skirting Installation & Repair in Winchester, CA",
  metaTitle: "Skirting Installation & Repair in Winchester, CA | All Around Mobile Home Services",
  metaDescription:
    "Winchester manufactured home skirting: rural-lot installs, wind repairs, vents, and access panels from All Around Mobile Home Services.",
  heroSupporting:
    "Rural parcels mean longer perimeters, horse-traffic dust, and wind that races across open land. We install skirting that stays neat at the road and holds up when the next dust front rolls through.",
  heroCaption: "Skirting installs and repairs for Winchester-area manufactured homes.",
  localIntroHeading: "Skirting Installation & Repair Near Winchester",
  localIntroParagraphs: [
    "Spread-out homes sometimes wait on skirting until a corner fails completely — then rodents or blowing trash under the home force a rush job. Earlier perimeter reviews usually mean repairable sections instead of full scrap-outs.",
    "Dirt drives and offset garages change where crews can stage equipment. We walk access before quoting and align trips with Temecula, Hemet, Menifee, or Murrieta when that shortens your wait for materials.",
  ],
  serviceSummary:
    "Expect practical advice on access paths, pet runs, and gate dogs — rural installs succeed when logistics match daily life on the lot.",
  whyChooseHeading: "Why Winchester Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Rural routing experience",
      description:
        "We book valley-to-corridor weeks that include Winchester alongside Temecula, Hemet, Menifee, and Murrieta.",
    },
    {
      icon: Handshake,
      title: "No city-pressure upsell",
      description:
        "If a repair solves the issue on a large perimeter, we outline that clearly before talking full replacement.",
    },
    {
      icon: Eye,
      title: "Wind exposure honesty",
      description: "Open land homes get corner detail that suburban templates sometimes skip.",
    },
    {
      icon: MessagesSquare,
      title: "Dirt-road logistics",
      description:
        "We confirm tow paths and turnaround so deliveries are not stuck at the mailbox.",
    },
  ],
  nearbySectionHeading: "Skirting Installation & Repair Near Winchester",
  nearbySectionLead:
    "Winchester skirting crews often bundle Temecula, Hemet, Menifee, and Murrieta stops to keep long drive times sensible.",
  nearbyCities: [
    { label: "Temecula", href: mhsPath("temecula-ca") },
    { label: "Hemet", href: mhsPath("hemet-ca") },
    { label: "Menifee", href: mhsPath("menifee-ca") },
    { label: "Murrieta", href: mhsPath("murrieta-ca") },
  ],
  faqSectionHeading: "Winchester Skirting FAQs",
  faqs: [
    {
      question: "Do long perimeters cost more in labor?",
      answer:
        "Linear feet and corner count drive time — we quote off measurements, not guesses from satellite photos alone.",
    },
    {
      question: "Can skirting handle dust from unpaved roads?",
      answer:
        "Tight panels and sensible vents reduce how much grit migrates under the edge. We also look at grading that keeps road dust from sandblasting the base daily.",
    },
    {
      question: "What about dogs that patrol the perimeter?",
      answer:
        "Let us know — we plan gate timing and panel staging so work stays safe for pets and crews.",
    },
    {
      question: "Does metal skirting make sense in open country?",
      answer:
        "Sometimes metal is ideal for impact resistance; other times insulated vinyl is the better balance. We recommend based on exposure and maintenance preferences.",
    },
    {
      question: "Do you route Winchester skirting with Temecula, Hemet, Menifee, or Murrieta?",
      answer:
        "Yes — those cities share practical weeks for manufactured home exterior work. Share your road conditions when you book.",
    },
  ],
  finalCtaHeadline: "Schedule Skirting Installation & Repair in Winchester, CA",
  finalCtaSupporting:
    "Open lot with rattling skirting? All Around Mobile Home Services can plan a Winchester perimeter fix.",
});

/** All Skirting city–service pages (mobile-home-skirting / *). */
export const mobileHomeSkirtingCityPages: CityServicePageConfig[] = [
  mobileHomeSkirtingMurrietaCa,
  mobileHomeSkirtingTemeculaCa,
  mobileHomeSkirtingMenifeeCa,
  mobileHomeSkirtingWildomarCa,
  mobileHomeSkirtingLakeElsinoreCa,
  mobileHomeSkirtingHemetCa,
  mobileHomeSkirtingSunCityCa,
  mobileHomeSkirtingPerrisCa,
  mobileHomeSkirtingCanyonLakeCa,
  mobileHomeSkirtingWinchesterCa,
];
