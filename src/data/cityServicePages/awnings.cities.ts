/**
 * Awnings — city pages at `/services/awnings/:citySlug`.
 * Hub: `/services/awnings` (see `services.awnings.tsx`).
 */
import {
  MapPin,
  ShieldCheck,
  HardHat,
  MapPinned,
  Wrench,
  Sun,
  CloudRain,
  AlertTriangle,
  Umbrella,
  Home,
  Handshake,
  Sparkles,
} from "lucide-react";
import type { CityServicePageConfig } from "@/data/cityServicePageTypes";
import heroAwningPhoto from "@/assets/awning-hero-new.png";

const awningPath = (citySlug: string) => `/services/awnings/${citySlug}` as const;

const AWNINGS_CORE: Pick<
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
  serviceName: "Awnings",
  serviceSlug: "awnings",
  heroEyebrow: "Local mobile home service",
  primaryServicePageUrl: "/services/awnings",
  heroImageSrc: heroAwningPhoto,
  heroImageAlt: "Patio awning providing shade for a manufactured home outdoor living space",
  commonIssuesHeading: "When Awnings Need Attention or an Upgrade",
  commonIssues: [
    {
      icon: Wrench,
      text: "Damaged or aging awnings — torn fabric, bent frames, faded panels, or hardware that no longer seats squarely on manufactured home structures.",
    },
    {
      icon: Sun,
      text: "Sun exposure and heat — patios and sliders that bake through long inland afternoons without effective shade.",
    },
    {
      icon: CloudRain,
      text: "Weather-related wear — wind flutter, seam fatigues after storm season, and fasteners that loosen over years of cycles.",
    },
    {
      icon: AlertTriangle,
      text: "Loose or unstable awning structures — posts that rock, rails pulling from trim, or attachment points that need honest structural review.",
    },
    {
      icon: Umbrella,
      text: "Poor shade coverage — stripes of hot concrete, glare on windows, or outdoor seating that is usable only after dark.",
    },
    {
      icon: Home,
      text: "Outdoor space deterioration — finishes and furniture fading faster than they should because sun and rain hit them full strength.",
    },
  ],
  whatWeDoHeading: "What Our Awning Service Includes",
  whatWeDoIntro:
    "Awnings on manufactured homes should look intentional — aligned with chassis lines, ready for Southern California wind and sun, and sized for how you actually use the patio or carport. We install and advise with outdoor comfort and curb appeal in mind, not a one-size kit dropped from the catalog.",
  whatWeDoItems: [
    "Mobile home awning installation suited to manufactured rooflines, clearances, and typical attachment scenarios",
    "Patio and carport awnings scaled for shade where you want it — seating, sliders, and drive approaches included in the conversation",
    "Awning replacement when fabric or frame life is done — honest talk about repair limits versus fresh systems",
    "Structural awning observations — attachment integrity, post stability, and when engineering habits from site-built homes do not translate",
    "Weather protection improvements — hardware, slope, tension, and details that help fabric survive wind events",
    "Shade and outdoor comfort enhancements — reducing heat on slabs, cutting glare, and making outdoor living practical on hot days",
    "Manufactured-home-compatible awning systems and mounting approaches we trust for long-term service",
    "Repair recommendations for aging awnings — what is worth fixing, what is cosmetic-only, and what belongs on a replacement timeline",
  ],
  whatWeDoNote:
    "You get practical guidance: shade coverage you can feel, hardware that matches real wind exposure, and curb appeal that still respects your budget. We keep recommendations proportional — improvement-oriented without sales pressure.",
};

type AwningsUnique = Omit<
  CityServicePageConfig,
  keyof typeof AWNINGS_CORE | "breadcrumbs" | "trustBarItems" | "futureCityHubUrl"
>;

export function createAwningsCityPage(unique: AwningsUnique): CityServicePageConfig {
  return {
    ...AWNINGS_CORE,
    ...unique,
    futureCityHubUrl: `/locations/${unique.citySlug}`,
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Awnings", href: "/services/awnings" },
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

export const awningsMurrietaCa = createAwningsCityPage({
  cityName: "Murrieta",
  state: "CA",
  citySlug: "murrieta-ca",
  headline: "Awnings in Murrieta, CA",
  metaTitle: "Awnings in Murrieta, CA | All Around Mobile Home Services",
  metaDescription:
    "Murrieta manufactured home awning installation and repair: patio shade, carport covers, weather-smart systems from All Around Mobile Home Services.",
  heroSupporting:
    "Murrieta afternoons put real heat on patios and sliders. We install manufactured-home awnings with shade coverage and wind smarts in mind — plus honest repair guidance when an older frame still has life.",
  heroCaption: "Shade and awning work tailored for Murrieta manufactured homes.",
  localIntroHeading: "Mobile Home Awnings Near Murrieta",
  localIntroParagraphs: [
    "Hillside lots and long summer sun make outdoor living uncomfortable fast without thoughtful shade. Manufactured homes benefit from awnings sized for real use — not just a narrow strip that misses the seating area.",
    "Curb appeal improves when fabric, frame, and trim read intentional. When crews also route near Temecula, Menifee, Wildomar, or Lake Elsinore, your Murrieta shading plan still reflects this lot’s orientation and wind exposure.",
  ],
  serviceSummary:
    "We factor afternoon sun angles and typical inland gusts into awning conversations — practical protection, not brochure fantasy.",
  whyChooseHeading: "Why Murrieta Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: Wrench,
      title: "Manufactured home awning experience",
      description:
        "We work manufactured rooflines, fascia, and typical mounting scenarios common in Murrieta communities.",
    },
    {
      icon: Umbrella,
      title: "Outdoor protection expertise",
      description:
        "Shade and rain shedding get planned together for patios and carports you actually use.",
    },
    {
      icon: Handshake,
      title: "Honest recommendations",
      description: "Repair versus replace language stays clear — no upsell drama.",
    },
    {
      icon: Sun,
      title: "Southern California climate experience",
      description: "Heat, UV, and seasonal wind inform how we talk about fabric and hardware.",
    },
    {
      icon: Sparkles,
      title: "Practical curb appeal improvements",
      description:
        "Outdoor upgrades should look finished from the street and feel better on the patio.",
    },
  ],
  nearbySectionHeading: "Awnings Near Murrieta",
  nearbySectionLead:
    "Murrieta awning visits often coordinate with Temecula, Menifee, Wildomar, and Lake Elsinore scheduling when calendars align.",
  nearbyCities: [
    { label: "Temecula", href: awningPath("temecula-ca") },
    { label: "Menifee", href: awningPath("menifee-ca") },
    { label: "Wildomar", href: awningPath("wildomar-ca") },
    { label: "Lake Elsinore", href: awningPath("lake-elsinore-ca") },
  ],
  faqSectionHeading: "Murrieta Awnings FAQs",
  faqs: [
    {
      question: "What types of awnings do you install in Murrieta?",
      answer:
        "Manufactured-home-friendly patio and carport-style shading systems — framed solutions sized for outdoor living, sliders, and drive approaches. We discuss options that match your home’s lines and how you use the space.",
    },
    {
      question: "Do you repair existing mobile home awnings?",
      answer:
        "Often yes when frames are sound and fabric or hardware can be renewed economically. If structure or attachment is tired, we will say when replacement protects you longer term.",
    },
    {
      question: "Can awnings help reduce heat exposure?",
      answer:
        "Yes — thoughtful shade cuts radiant heat on slabs and walls, trims glare on windows, and makes patios usable through hot afternoons.",
    },
    {
      question: "Do you install patio and carport awnings?",
      answer:
        "Yes — both are common requests on manufactured homes where outdoor comfort and vehicle protection matter.",
    },
    {
      question: "Do you service nearby areas around Murrieta for awnings?",
      answer:
        "Yes — we regularly work with Temecula, Menifee, Wildomar, and Lake Elsinore routing. Share your address and photos of the current setup when you call.",
    },
  ],
  finalCtaHeadline: "Schedule Awning Service in Murrieta, CA",
  finalCtaSupporting:
    "Ready for cooler patios and smarter shade? Call All Around Mobile Home Services in Murrieta.",
});

export const awningsTemeculaCa = createAwningsCityPage({
  cityName: "Temecula",
  state: "CA",
  citySlug: "temecula-ca",
  headline: "Awnings in Temecula, CA",
  metaTitle: "Awnings in Temecula, CA | All Around Mobile Home Services",
  metaDescription:
    "Temecula manufactured home awnings: patio shade, carport protection, installation and repair from All Around Mobile Home Services.",
  heroSupporting:
    "Temecula living leans outdoors — until midday sun turns the patio into a no-go zone. We install and service manufactured-home awnings with shade coverage, weather protection, and clean curb appeal in balance.",
  heroCaption: "Temecula patio and carport awning solutions.",
  localIntroHeading: "Mobile Home Awnings Near Temecula",
  localIntroParagraphs: [
    "Wine-country afternoons still deliver serious UV — fabric and frame choices should survive inland heat without looking tired in year two. Manufactured homes deserve mounting detail that respects fascia and clearance.",
    "Improvement-oriented planning beats a rushed kit install. Murrieta, Wildomar, Menifee, or Winchester may share our week — your Temecula shading layout still maps to this orientation only.",
  ],
  serviceSummary:
    "We talk wind habits and afternoon glare honestly so shade lands where you will feel it — not just where it was easy to mount.",
  whyChooseHeading: "Why Temecula Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: Wrench,
      title: "Manufactured home awning experience",
      description: "Community lots and custom parcels both get layout-aware awning guidance.",
    },
    {
      icon: Umbrella,
      title: "Outdoor protection expertise",
      description: "Rain shedding and sun relief are designed together for year-round patios.",
    },
    {
      icon: Handshake,
      title: "Honest recommendations",
      description: "You hear repair limits and replacement wins clearly — no foggy pitches.",
    },
    {
      icon: Sun,
      title: "Southern California climate experience",
      description: "UV and seasonal wind inform fabric and tensioning conversations.",
    },
    {
      icon: Sparkles,
      title: "Practical curb appeal improvements",
      description: "Awnings should frame your home — not fight its lines.",
    },
  ],
  nearbySectionHeading: "Awnings Near Temecula",
  nearbySectionLead:
    "Temecula awning work frequently aligns with Murrieta, Wildomar, Menifee, and Winchester routing.",
  nearbyCities: [
    { label: "Murrieta", href: awningPath("murrieta-ca") },
    { label: "Wildomar", href: awningPath("wildomar-ca") },
    { label: "Menifee", href: awningPath("menifee-ca") },
    { label: "Winchester", href: awningPath("winchester-ca") },
  ],
  faqSectionHeading: "Temecula Awnings FAQs",
  faqs: [
    {
      question: "What types of awnings do you install?",
      answer:
        "Manufactured-home-appropriate patio and carport shading — systems chosen for coverage, wind exposure, and clean attachment at the home.",
    },
    {
      question: "Do you repair existing mobile home awnings?",
      answer:
        "Yes when components are serviceable — fabric swaps, hardware refreshes, and localized fixes are common. We advise replace when structure or safety says so.",
    },
    {
      question: "Can awnings help reduce heat exposure?",
      answer:
        "Absolutely — shading windows and slabs cuts radiant load and makes outdoor seating comfortable earlier in the day.",
    },
    {
      question: "Do you install patio and carport awnings?",
      answer: "Yes — both are part of typical manufactured home outdoor upgrades here.",
    },
    {
      question: "Do you coordinate Temecula with Murrieta, Wildomar, Menifee, and Winchester?",
      answer:
        "Often — note side-yard access and weekend preferences when booking for practical regional timing.",
    },
  ],
  finalCtaHeadline: "Schedule Awning Service in Temecula, CA",
  finalCtaSupporting:
    "Want shade that matches how you live outside? Contact All Around Mobile Home Services in Temecula.",
});

export const awningsMenifeeCa = createAwningsCityPage({
  cityName: "Menifee",
  state: "CA",
  citySlug: "menifee-ca",
  headline: "Awnings in Menifee, CA",
  metaTitle: "Awnings in Menifee, CA | All Around Mobile Home Services",
  metaDescription:
    "Menifee manufactured home awnings: patio shade, carport covers, repairs, and installs from All Around Mobile Home Services.",
  heroSupporting:
    "Menifee parks and private lots both roast through summer — awnings should cool patios, protect sliders from glare, and tidy up curb appeal. We install manufactured-home shading with homeowner-friendly explanations at every step.",
  heroCaption: "Awning installation for Menifee manufactured homes.",
  localIntroHeading: "Mobile Home Awnings Near Menifee",
  localIntroParagraphs: [
    "Mature landscaping can channel wind oddly against one corner while the rest of the lot feels still — awning hardware should respect that reality. Outdoor living upgrades look best when shade meets seating and vehicles intentionally, not accidentally.",
    "We keep tone practical and visually minded. Murrieta, Perris, Sun City, or Lake Elsinore may share crew calendars — your Menifee coverage map stays specific to this home.",
  ],
  serviceSummary:
    "Park rules sometimes matter for projections — we factor community guidelines into planning language when you share them.",
  whyChooseHeading: "Why Menifee Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: Wrench,
      title: "Manufactured home awning experience",
      description: "Dense communities and open lots both get layout-conscious installs.",
    },
    {
      icon: Umbrella,
      title: "Outdoor protection expertise",
      description: "Shade and weather shedding balanced for patios you use daily.",
    },
    {
      icon: Handshake,
      title: "Honest recommendations",
      description: "Repair paths get compared fairly to replacement when age stacks up.",
    },
    {
      icon: Sun,
      title: "Southern California climate experience",
      description: "Inland sun and seasonal wind shape our hardware and fabric guidance.",
    },
    {
      icon: Sparkles,
      title: "Practical curb appeal improvements",
      description: "Finished details help manufactured homes look loved from the curb.",
    },
  ],
  nearbySectionHeading: "Awnings Near Menifee",
  nearbySectionLead:
    "Menifee awning visits often batch with Murrieta, Perris, Sun City, and Lake Elsinore along sensible loops.",
  nearbyCities: [
    { label: "Murrieta", href: awningPath("murrieta-ca") },
    { label: "Perris", href: awningPath("perris-ca") },
    { label: "Sun City", href: awningPath("sun-city-ca") },
    { label: "Lake Elsinore", href: awningPath("lake-elsinore-ca") },
  ],
  faqSectionHeading: "Menifee Awnings FAQs",
  faqs: [
    {
      question: "What types of awnings do you install in Menifee?",
      answer:
        "Patio and carport shading suited to manufactured homes — coverage planned for seating, sliders, and parking while respecting typical mounts.",
    },
    {
      question: "Do you repair existing mobile home awnings?",
      answer: "Yes — many frames outlive their first fabric; we discuss refresh options honestly.",
    },
    {
      question: "Can awnings help reduce heat exposure?",
      answer:
        "They shade slabs and walls, trim interior heat gain near glazed walls, and make outdoor time less punishing.",
    },
    {
      question: "Do you install patio and carport awnings?",
      answer: "Yes — both are frequent Menifee requests for shade and vehicle protection.",
    },
    {
      question: "Do you schedule Menifee with Murrieta, Perris, Sun City, and Lake Elsinore?",
      answer: "Regularly — mention HOA or park notes when booking for smoother coordination.",
    },
  ],
  finalCtaHeadline: "Schedule Awning Service in Menifee, CA",
  finalCtaSupporting:
    "Need shade that fits your lot? Book All Around Mobile Home Services in Menifee.",
});

export const awningsWildomarCa = createAwningsCityPage({
  cityName: "Wildomar",
  state: "CA",
  citySlug: "wildomar-ca",
  headline: "Awnings in Wildomar, CA",
  metaTitle: "Awnings in Wildomar, CA | All Around Mobile Home Services",
  metaDescription:
    "Wildomar manufactured home awnings: wind-smart shade, patio and carport installs, repairs from All Around Mobile Home Services.",
  heroSupporting:
    "Wildomar wind and sun both test outdoor structures. We install manufactured-home awnings with tension, hardware, and coverage that respect real weather — plus repairs when frames deserve another season.",
  heroCaption: "Awning service for Wildomar manufactured homes.",
  localIntroHeading: "Mobile Home Awnings Near Wildomar",
  localIntroParagraphs: [
    "Open parcels see gusts that tighter communities block — awnings should be planned for flutter and load, not just pretty photos. Rural curb appeal still matters; clean lines on shade structures make manufactured homes look cared for.",
    "We stay professional and practical about limits. Murrieta, Temecula, Lake Elsinore, or Menifee may share routing — your Wildomar shade design stays local to wind exposure here.",
  ],
  serviceSummary:
    "Long gravel drives and offset patios get measured into coverage — not one template for every lot.",
  whyChooseHeading: "Why Wildomar Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: Wrench,
      title: "Manufactured home awning experience",
      description:
        "Wind-exposed lots get hardware conversations upfront — fewer surprises after the first Santa Ana week.",
    },
    {
      icon: Umbrella,
      title: "Outdoor protection expertise",
      description: "Shade and rain paths get thought through for patios and carports alike.",
    },
    {
      icon: Handshake,
      title: "Honest recommendations",
      description: "We say when a frame is too tired to trust another fabric cycle.",
    },
    {
      icon: Sun,
      title: "Southern California climate experience",
      description: "Inland wind and heat inform how we spec outdoor systems.",
    },
    {
      icon: Sparkles,
      title: "Practical curb appeal improvements",
      description: "A crisp awning quietly upgrades the whole elevation.",
    },
  ],
  nearbySectionHeading: "Awnings Near Wildomar",
  nearbySectionLead:
    "Wildomar awning jobs often align with Murrieta, Temecula, Lake Elsinore, and Menifee when access is straightforward.",
  nearbyCities: [
    { label: "Murrieta", href: awningPath("murrieta-ca") },
    { label: "Temecula", href: awningPath("temecula-ca") },
    { label: "Lake Elsinore", href: awningPath("lake-elsinore-ca") },
    { label: "Menifee", href: awningPath("menifee-ca") },
  ],
  faqSectionHeading: "Wildomar Awnings FAQs",
  faqs: [
    {
      question: "What types of awnings do you install in Wildomar?",
      answer:
        "Manufactured-home patio and carport awnings planned for inland sun and wind — coverage aligned to how you use outdoor space.",
    },
    {
      question: "Do you repair existing mobile home awnings?",
      answer:
        "Yes when structures are sound — we discuss fabric, hardware, and attachment refresh paths clearly.",
    },
    {
      question: "Can awnings help reduce heat exposure?",
      answer:
        "Yes — shading patios and glazing lowers radiant heat and makes outdoor living tolerable on peak days.",
    },
    {
      question: "Do you install patio and carport awnings?",
      answer: "Yes — both are common on manufactured homes in wind-sun combinations like Wildomar.",
    },
    {
      question: "Do you schedule Wildomar with Murrieta, Temecula, Lake Elsinore, and Menifee?",
      answer: "Often — note dogs, gates, and side clearance when booking for regional efficiency.",
    },
  ],
  finalCtaHeadline: "Schedule Awning Service in Wildomar, CA",
  finalCtaSupporting:
    "Want shade that survives real weather? Call All Around Mobile Home Services in Wildomar.",
});

export const awningsLakeElsinoreCa = createAwningsCityPage({
  cityName: "Lake Elsinore",
  state: "CA",
  citySlug: "lake-elsinore-ca",
  headline: "Awnings in Lake Elsinore, CA",
  metaTitle: "Awnings in Lake Elsinore, CA | All Around Mobile Home Services",
  metaDescription:
    "Lake Elsinore manufactured home awnings: lakeside shade, patio and carport installs, repairs from All Around Mobile Home Services.",
  heroSupporting:
    "Lake views deserve patios you can use — not decks that roast by noon. We install manufactured-home awnings with slope, coverage, and hardware suited to hillside breezes and sun angles.",
  heroCaption: "Shade solutions for Lake Elsinore manufactured homes.",
  localIntroHeading: "Mobile Home Awnings Near Lake Elsinore",
  localIntroParagraphs: [
    "Graded lots aim afternoon sun and push wind across slabs differently block to block. Outdoor improvements should respect that — shade panels sized wrong read awkward and feel worse than nothing at all.",
    "Curb appeal jumps when awnings finish the elevation cleanly. Wildomar, Murrieta, Canyon Lake, or Perris may share scheduling — Lake Elsinore shade math stays tied to this slope and view exposure.",
  ],
  serviceSummary:
    "We discuss mist, humidity, and afternoon glare near the water — outdoor fabric choices should survive the microclimate.",
  whyChooseHeading: "Why Lake Elsinore Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: Wrench,
      title: "Manufactured home awning experience",
      description: "Hillside manufactured homes get orientation-aware layouts.",
    },
    {
      icon: Umbrella,
      title: "Outdoor protection expertise",
      description:
        "Shade and light rain protection planned for patios you want to enjoy after work.",
    },
    {
      icon: Handshake,
      title: "Honest recommendations",
      description: "We separate cosmetic wear from attachment or frame concerns without hype.",
    },
    {
      icon: Sun,
      title: "Southern California climate experience",
      description: "Lake humidity plus inland sun informs durable outdoor detailing.",
    },
    {
      icon: Sparkles,
      title: "Practical curb appeal improvements",
      description: "Neat awnings polish manufactured home street presence fast.",
    },
  ],
  nearbySectionHeading: "Awnings Near Lake Elsinore",
  nearbySectionLead:
    "Lake Elsinore awning visits commonly coordinate with Wildomar, Murrieta, Canyon Lake, and Perris.",
  nearbyCities: [
    { label: "Wildomar", href: awningPath("wildomar-ca") },
    { label: "Murrieta", href: awningPath("murrieta-ca") },
    { label: "Canyon Lake", href: awningPath("canyon-lake-ca") },
    { label: "Perris", href: awningPath("perris-ca") },
  ],
  faqSectionHeading: "Lake Elsinore Awnings FAQs",
  faqs: [
    {
      question: "What types of awnings do you install near the lake?",
      answer:
        "Manufactured-home patio and carport shading systems — planned for sun angles, wind across slopes, and the outdoor living you want steps from the door.",
    },
    {
      question: "Do you repair existing mobile home awnings?",
      answer:
        "Yes when frames and attachments are trustworthy — we compare refresh cost to replacement honestly.",
    },
    {
      question: "Can awnings help reduce heat exposure?",
      answer:
        "Yes — shading slabs and glass cuts heat you feel outdoors and softens solar load near sliders.",
    },
    {
      question: "Do you install patio and carport awnings?",
      answer: "Yes — both are frequent requests for shade and vehicle protection on graded lots.",
    },
    {
      question: "Do you align Lake Elsinore with Wildomar, Murrieta, Canyon Lake, and Perris?",
      answer: "Yes — share steep driveway notes when booking for safer regional stops.",
    },
  ],
  finalCtaHeadline: "Schedule Awning Service in Lake Elsinore, CA",
  finalCtaSupporting:
    "Ready for view-friendly shade? Book All Around Mobile Home Services in Lake Elsinore.",
});

export const awningsHemetCa = createAwningsCityPage({
  cityName: "Hemet",
  state: "CA",
  citySlug: "hemet-ca",
  headline: "Awnings in Hemet, CA",
  metaTitle: "Awnings in Hemet, CA | All Around Mobile Home Services",
  metaDescription:
    "Hemet manufactured home awnings: valley heat shade, patio and carport installs, awning repair from All Around Mobile Home Services.",
  heroSupporting:
    "San Jacinto Valley heat makes shade non-negotiable for comfortable patios. We install manufactured-home awnings that trim glare, cool outdoor seating, and refresh curb appeal — with repair paths when your frame still has years left.",
  heroCaption: "Valley awning installation for Hemet manufactured homes.",
  localIntroHeading: "Mobile Home Awnings Near Hemet",
  localIntroParagraphs: [
    "Long, bright seasons fade fabric fast — aging awnings sag, flutter, or pull trim until someone addresses hardware honestly. Manufactured homes still benefit from outdoor protection that looks intentional and performs through summer.",
    "We keep recommendations practical for valley budgets. Menifee, Sun City, Winchester, or Perris may share the week — your Hemet shade layout reflects this exposure only.",
  ],
  serviceSummary:
    "Afternoon sun and dry wind patterns inform tension and slope talk — details that matter more than color chips alone.",
  whyChooseHeading: "Why Hemet Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: Wrench,
      title: "Manufactured home awning experience",
      description:
        "Valley parks and larger lots both get coverage that respects manufactured construction.",
    },
    {
      icon: Umbrella,
      title: "Outdoor protection expertise",
      description: "Shade and light weather protection help patios stay livable on peak days.",
    },
    {
      icon: Handshake,
      title: "Honest recommendations",
      description: "Repair versus replace stays transparent — especially on tired valley frames.",
    },
    {
      icon: Sun,
      title: "Southern California climate experience",
      description: "Heat-driven UV and wind cycles shape how we spec outdoor hardware.",
    },
    {
      icon: Sparkles,
      title: "Practical curb appeal improvements",
      description: "Crisper shade structures refresh elevations without remodel fantasy.",
    },
  ],
  nearbySectionHeading: "Awnings Near Hemet",
  nearbySectionLead:
    "Hemet awning work frequently coordinates with Menifee, Sun City, Winchester, and Perris valley routing.",
  nearbyCities: [
    { label: "Menifee", href: awningPath("menifee-ca") },
    { label: "Sun City", href: awningPath("sun-city-ca") },
    { label: "Winchester", href: awningPath("winchester-ca") },
    { label: "Perris", href: awningPath("perris-ca") },
  ],
  faqSectionHeading: "Hemet Awnings FAQs",
  faqs: [
    {
      question: "What types of awnings do you install in Hemet?",
      answer:
        "Patio and carport shading for manufactured homes — systems chosen for valley sun, wind, and how you use outdoor space daily.",
    },
    {
      question: "Do you repair existing mobile home awnings?",
      answer: "Often — fabric and hardware swaps can buy seasons when frames are solid.",
    },
    {
      question: "Can awnings help reduce heat exposure?",
      answer: "Absolutely — valley patios cool noticeably under well-placed shade.",
    },
    {
      question: "Do you install patio and carport awnings?",
      answer: "Yes — both help with heat, glare, and vehicle protection on manufactured homes.",
    },
    {
      question: "Do you link Hemet appointments with Menifee, Sun City, Winchester, and Perris?",
      answer: "Yes — share side access and pets when booking for valley-efficient timing.",
    },
  ],
  finalCtaHeadline: "Schedule Awning Service in Hemet, CA",
  finalCtaSupporting:
    "Beat valley heat on your patio? Call All Around Mobile Home Services in Hemet.",
});

export const awningsSunCityCa = createAwningsCityPage({
  cityName: "Sun City",
  state: "CA",
  citySlug: "sun-city-ca",
  headline: "Awnings in Sun City, CA",
  metaTitle: "Awnings in Sun City, CA | All Around Mobile Home Services",
  metaDescription:
    "Sun City manufactured home awnings: comfortable patio shade, carport covers, repairs from All Around Mobile Home Services.",
  heroSupporting:
    "Sun City residents want outdoor comfort without fuss — shade that trims heat, protects sliders from glare, and neatens curb appeal. We install manufactured-home awnings with clear, homeowner-friendly guidance and repair options when frames still deserve service.",
  heroCaption: "Awning upgrades tailored for Sun City manufactured homes.",
  localIntroHeading: "Mobile Home Awnings Near Sun City",
  localIntroParagraphs: [
    "Active-adult communities still bake through August — thoughtful shade makes porches usable for morning coffee and evening visits. Outdoor improvements should respect modest yard footprints common to manufactured homes.",
    "We communicate calmly for households coordinating with family remotely. Menifee, Hemet, Perris, or Murrieta may share routing — your Sun City coverage plan stays unique to this home.",
  ],
  serviceSummary:
    "HOA parking and escort rules get confirmed early so install days feel predictable.",
  whyChooseHeading: "Why Sun City Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: Wrench,
      title: "Manufactured home awning experience",
      description: "Mature neighborhoods and typical fascias are familiar installation terrain.",
    },
    {
      icon: Umbrella,
      title: "Outdoor protection expertise",
      description: "Shade sized for real seating — not token strips that miss the mark.",
    },
    {
      icon: Handshake,
      title: "Honest recommendations",
      description: "Repair paths stay transparent when budgets need flexibility.",
    },
    {
      icon: Sun,
      title: "Southern California climate experience",
      description: "Inland sun behavior informs fabric and hardware conversations accessibly.",
    },
    {
      icon: Sparkles,
      title: "Practical curb appeal improvements",
      description: "Fresh awnings brighten manufactured elevations quickly.",
    },
  ],
  nearbySectionHeading: "Awnings Near Sun City",
  nearbySectionLead:
    "Sun City awning visits often align with Menifee, Hemet, Perris, and Murrieta scheduling.",
  nearbyCities: [
    { label: "Menifee", href: awningPath("menifee-ca") },
    { label: "Hemet", href: awningPath("hemet-ca") },
    { label: "Perris", href: awningPath("perris-ca") },
    { label: "Murrieta", href: awningPath("murrieta-ca") },
  ],
  faqSectionHeading: "Sun City Awnings FAQs",
  faqs: [
    {
      question: "What types of awnings do you install?",
      answer:
        "Manufactured-home patio and carport shading — planned for comfort, weather protection, and clean attachment details.",
    },
    {
      question: "Do you repair existing mobile home awnings?",
      answer: "Yes — we refresh fabric and hardware when frames and mounts are sound.",
    },
    {
      question: "Can awnings help reduce heat exposure?",
      answer: "Yes — shading outdoor slabs and windows cuts heat you feel immediately.",
    },
    {
      question: "Do you install patio and carport awnings?",
      answer: "Yes — both are common Sun City upgrades for shade and vehicle protection.",
    },
    {
      question: "Do you batch Sun City with Menifee, Hemet, Perris, and Murrieta?",
      answer: "Often — mention HOA parking when booking for smoother coordination.",
    },
  ],
  finalCtaHeadline: "Schedule Awning Service in Sun City, CA",
  finalCtaSupporting:
    "Want a cooler porch without pressure sales? Book All Around Mobile Home Services in Sun City.",
});

export const awningsPerrisCa = createAwningsCityPage({
  cityName: "Perris",
  state: "CA",
  citySlug: "perris-ca",
  headline: "Awnings in Perris, CA",
  metaTitle: "Awnings in Perris, CA | All Around Mobile Home Services",
  metaDescription:
    "Perris manufactured home awnings: desert-sun shade, patio and carport installs, awning repair from All Around Mobile Home Services.",
  heroSupporting:
    "Perris sunshine is serious business — patios and carports need shade that survives wind events and still looks sharp. We install manufactured-home awnings with practical hardware choices and repair counsel when replacement is not automatic.",
  heroCaption: "Awning service along the Perris corridor.",
  localIntroHeading: "Mobile Home Awnings Near Perris",
  localIntroParagraphs: [
    "Storm weeks can stress outdoor fabric and posts as fast as drought weeks bake them. Manufactured homes along the I-215 corridor benefit from improvement plans that respect real climate swings — not brochure promises.",
    "Outdoor living protection should feel usable year-round. Menifee, Lake Elsinore, Sun City, or Hemet may share crew timing — your Perris shade design references this lot only.",
  ],
  serviceSummary:
    "Gravel pads and open lots see wind differently than tight streets — we plan posts and slope accordingly.",
  whyChooseHeading: "Why Perris Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: Wrench,
      title: "Manufactured home awning experience",
      description: "Corridor communities get installs tuned for inland exposure.",
    },
    {
      icon: Umbrella,
      title: "Outdoor protection expertise",
      description: "Shade and rain shedding help patios stay inviting after weather swings.",
    },
    {
      icon: Handshake,
      title: "Honest recommendations",
      description: "We spell out when a tired frame should retire.",
    },
    {
      icon: Sun,
      title: "Southern California climate experience",
      description: "High desert sun plus wet weeks inform durable outdoor detailing.",
    },
    {
      icon: Sparkles,
      title: "Practical curb appeal improvements",
      description: "Clean awnings signal a cared-for manufactured home instantly.",
    },
  ],
  nearbySectionHeading: "Awnings Near Perris",
  nearbySectionLead:
    "Perris awning installs often coordinate with Menifee, Lake Elsinore, Sun City, and Hemet.",
  nearbyCities: [
    { label: "Menifee", href: awningPath("menifee-ca") },
    { label: "Lake Elsinore", href: awningPath("lake-elsinore-ca") },
    { label: "Sun City", href: awningPath("sun-city-ca") },
    { label: "Hemet", href: awningPath("hemet-ca") },
  ],
  faqSectionHeading: "Perris Awnings FAQs",
  faqs: [
    {
      question: "What types of awnings do you install in Perris?",
      answer:
        "Patio and carport shading suited to manufactured homes — coverage and hardware matched to sun, wind, and how you park or entertain.",
    },
    {
      question: "Do you repair existing mobile home awnings?",
      answer: "Yes — fabric refreshes and hardware fixes are common when attachment is healthy.",
    },
    {
      question: "Can awnings help reduce heat exposure?",
      answer: "Yes — shade transforms patios from unusable to comfortable on peak afternoons.",
    },
    {
      question: "Do you install patio and carport awnings?",
      answer: "Yes — both protect people and vehicles from harsh inland exposure.",
    },
    {
      question: "Do you schedule Perris with Menifee, Lake Elsinore, Sun City, and Hemet?",
      answer: "Regularly — share address access and weekend preferences when booking.",
    },
  ],
  finalCtaHeadline: "Schedule Awning Service in Perris, CA",
  finalCtaSupporting: "Need desert-smart shade? Call All Around Mobile Home Services in Perris.",
});

export const awningsCanyonLakeCa = createAwningsCityPage({
  cityName: "Canyon Lake",
  state: "CA",
  citySlug: "canyon-lake-ca",
  headline: "Awnings in Canyon Lake, CA",
  metaTitle: "Awnings in Canyon Lake, CA | All Around Mobile Home Services",
  metaDescription:
    "Canyon Lake manufactured home awnings: gated-community shade, patio and carport installs from All Around Mobile Home Services.",
  heroSupporting:
    "Lake living should include patios you actually use. We install manufactured-home awnings that balance shade, wind across slopes, and polished curb appeal — with repair guidance when existing frames merit refresh.",
  heroCaption: "Awnings planned for Canyon Lake manufactured homes.",
  localIntroHeading: "Mobile Home Awnings Near Canyon Lake",
  localIntroParagraphs: [
    "Steep approaches and tight side yards mean installs deserve scheduling discipline — shade should still land where seating and sliders need relief. Southern California sun off the water adds humidity nuance fabric choices should respect.",
    "Improvement-oriented homeowners deserve professional planning, not improvisation at the ladder. Lake Elsinore, Menifee, Wildomar, or Perris may share crew weeks — Canyon Lake layouts reference this view exposure alone.",
  ],
  serviceSummary: "Gate codes confirmed early keep install day smooth for you and neighbors.",
  whyChooseHeading: "Why Canyon Lake Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: Wrench,
      title: "Manufactured home awning experience",
      description: "Hillside manufactured homes and community access rules are familiar work.",
    },
    {
      icon: Umbrella,
      title: "Outdoor protection expertise",
      description: "Shade and light weather cover help decks feel finished year-round.",
    },
    {
      icon: Handshake,
      title: "Honest recommendations",
      description: "We flag attachment fatigue before new fabric masks a shaky frame.",
    },
    {
      icon: Sun,
      title: "Southern California climate experience",
      description: "Lake-adjacent humidity plus sun informs outdoor system durability talk.",
    },
    {
      icon: Sparkles,
      title: "Practical curb appeal improvements",
      description: "Crisp awnings elevate manufactured home street presence inside the gates.",
    },
  ],
  nearbySectionHeading: "Awnings Near Canyon Lake",
  nearbySectionLead:
    "Canyon Lake awning work often rides with Lake Elsinore, Menifee, Wildomar, and Perris when access is preset.",
  nearbyCities: [
    { label: "Lake Elsinore", href: awningPath("lake-elsinore-ca") },
    { label: "Menifee", href: awningPath("menifee-ca") },
    { label: "Wildomar", href: awningPath("wildomar-ca") },
    { label: "Perris", href: awningPath("perris-ca") },
  ],
  faqSectionHeading: "Canyon Lake Awnings FAQs",
  faqs: [
    {
      question: "What types of awnings do you install in Canyon Lake?",
      answer:
        "Manufactured-home patio and carport shading — coverage sized for outdoor living, vehicle protection, and wind exposure on sloped lots.",
    },
    {
      question: "Do you repair existing mobile home awnings?",
      answer:
        "Yes when structure and attachment warrant — we compare refresh cost to full replacement openly.",
    },
    {
      question: "Can awnings help reduce heat exposure?",
      answer:
        "Yes — lakeside afternoons still bake; shade makes patios pleasant and trims glare indoors.",
    },
    {
      question: "Do you install patio and carport awnings?",
      answer: "Yes — both are popular for shade and weather protection in the community.",
    },
    {
      question: "Do you coordinate Lake Elsinore, Menifee, Wildomar, and Perris for Canyon Lake?",
      answer: "Often — share visitor or gate policies early to avoid delays.",
    },
  ],
  finalCtaHeadline: "Schedule Awning Service in Canyon Lake, CA",
  finalCtaSupporting:
    "Ready for gate-friendly shade upgrades? Book All Around Mobile Home Services.",
});

export const awningsWinchesterCa = createAwningsCityPage({
  cityName: "Winchester",
  state: "CA",
  citySlug: "winchester-ca",
  headline: "Awnings in Winchester, CA",
  metaTitle: "Awnings in Winchester, CA | All Around Mobile Home Services",
  metaDescription:
    "Winchester manufactured home awnings: rural-lot patio shade, carport covers, installs and repairs from All Around Mobile Home Services.",
  heroSupporting:
    "Spread-out Winchester lots still need serious shade — carports and patios bake under inland sun. We install manufactured-home awnings with wind-wise hardware, clean curb appeal, and repair paths when existing frames earn another season.",
  heroCaption: "Rural manufactured home awning service near Winchester.",
  localIntroHeading: "Mobile Home Awnings Near Winchester",
  localIntroParagraphs: [
    "Horse-country parcels often mean long skirting exposures and wide drive approaches — awnings should protect vehicles and outdoor seating without looking tacked on. Southern California climate still fades fabric fast; aging structures need honest evaluation.",
    "Outdoor improvements should feel practical for daily life, not just listing photos. Temecula, Hemet, Menifee, and Murrieta corridor routing may align — your Winchester shade layout maps to this orientation only.",
  ],
  serviceSummary: "Dogs, gates, and staging space get confirmed up front on larger parcels.",
  whyChooseHeading: "Why Winchester Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: Wrench,
      title: "Manufactured home awning experience",
      description: "Rural manufactured homes receive the same professional detailing as park lots.",
    },
    {
      icon: Umbrella,
      title: "Outdoor protection expertise",
      description: "Shade for patios and parking sized for how country lots actually live.",
    },
    {
      icon: Handshake,
      title: "Honest recommendations",
      description: "We tell you when a frame or mount is past trustworthy repair.",
    },
    {
      icon: Sun,
      title: "Southern California climate experience",
      description: "Inland heat and wind cycles shape durable outdoor attachments.",
    },
    {
      icon: Sparkles,
      title: "Practical curb appeal improvements",
      description: "Neat shade structures polish manufactured elevations on big lots too.",
    },
  ],
  nearbySectionHeading: "Awnings Near Winchester",
  nearbySectionLead:
    "Winchester awning appointments often bundle with Temecula, Hemet, Menifee, and Murrieta along practical routes.",
  nearbyCities: [
    { label: "Temecula", href: awningPath("temecula-ca") },
    { label: "Hemet", href: awningPath("hemet-ca") },
    { label: "Menifee", href: awningPath("menifee-ca") },
    { label: "Murrieta", href: awningPath("murrieta-ca") },
  ],
  faqSectionHeading: "Winchester Awnings FAQs",
  faqs: [
    {
      question: "What types of awnings do you install in Winchester?",
      answer:
        "Manufactured-home patio and carport shading systems — coverage for rural driveways, porches, and seating with wind-smart detailing.",
    },
    {
      question: "Do you repair existing mobile home awnings?",
      answer:
        "Yes when frames and attachments are sound — we refresh fabric and hardware when it is the smarter spend.",
    },
    {
      question: "Can awnings help reduce heat exposure?",
      answer:
        "Yes — wide-open lots feel hotter without shade; awnings make outdoor space livable again.",
    },
    {
      question: "Do you install patio and carport awnings?",
      answer:
        "Yes — both protect people and vehicles from sun and light weather on larger parcels.",
    },
    {
      question:
        "Do you travel the 79 corridor with Temecula, Hemet, Menifee, and Murrieta for awnings?",
      answer:
        "Yes — Winchester commonly bundles with those cities. Share road access, gates, and pets when booking.",
    },
  ],
  finalCtaHeadline: "Schedule Awning Service in Winchester, CA",
  finalCtaSupporting: "Big lot, big sun? Book All Around Mobile Home Services in Winchester.",
});

/** All registered Awnings city pages (extend when adding cities). */
export const awningsCityPages: CityServicePageConfig[] = [
  awningsMurrietaCa,
  awningsTemeculaCa,
  awningsMenifeeCa,
  awningsWildomarCa,
  awningsLakeElsinoreCa,
  awningsHemetCa,
  awningsSunCityCa,
  awningsPerrisCa,
  awningsCanyonLakeCa,
  awningsWinchesterCa,
];
