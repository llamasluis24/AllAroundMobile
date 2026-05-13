/**
 * Pads & Supports — city pages at `/services/pads-and-supports/:citySlug`.
 * Hub: `/services/pads-support` (see `services.pads-support.tsx`).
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
  Ruler,
  AlertTriangle,
  Handshake,
  Eye,
  MessagesSquare,
} from "lucide-react";
import type { CityServicePageConfig } from "@/data/cityServicePageTypes";
import heroPadsPhoto from "@/assets/pads-user-01.png";

const pasPath = (citySlug: string) => `/services/pads-and-supports/${citySlug}` as const;

const PADS_AND_SUPPORTS_CORE: Pick<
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
  serviceName: "Pads & Supports",
  serviceSlug: "pads-and-supports",
  heroEyebrow: "Local mobile home service",
  primaryServicePageUrl: "/services/pads-support",
  heroImageSrc: heroPadsPhoto,
  heroImageAlt: "Concrete pads and support components beneath a manufactured home crawlspace",
  commonIssuesHeading: "When Pads & Supports Deserve a Professional Look",
  commonIssues: [
    {
      icon: BrickWall,
      text: "Cracked, spalled, or deteriorated pads — cupped concrete, crumbled edges, or uneven bearing where stacks meet the pad.",
    },
    {
      icon: Ruler,
      text: "Uneven support spacing — long gaps between piers, soft spans, or runs that do not match load paths along the chassis.",
    },
    {
      icon: Move,
      text: "Sagging support areas — low spots that track a line indoors even when exterior skirting still looks straight.",
    },
    {
      icon: Layers,
      text: "Sinking or shifting supports — leaning stacks, separated shims, or posts that no longer load the beam evenly.",
    },
    {
      icon: AlertTriangle,
      text: "Crawlspace instability — loose blocking, rocking caps, moisture-softened wood at bearing, or bracing that no longer ties the grid together.",
    },
    {
      icon: Gauge,
      text: "Long-term settling symptoms — doors that drift each season, trim that opens in clusters, or floors that worsen slowly over years.",
    },
  ],
  whatWeDoHeading: "What Our Pads & Supports Service Includes",
  whatWeDoIntro:
    "Manufactured homes rely on a disciplined support grid — pads distribute load to soil, piers carry the chassis, and spacing has to match how the home actually bears weight. We inspect and explain what is sound, what is tired, and what belongs in a phased plan.",
  whatWeDoItems: [
    "Under-home inspections with clear photos of pads, pier stacks, caps, shims, and obvious movement patterns",
    "Support system evaluations that tie interior symptoms to specific bearing points and spacing",
    "Pad replacement recommendations when concrete or composite pads cup, crack, sink, or lose positive bearing",
    "Support spacing corrections when soft spans or overloaded lines need redistribution before other trades work",
    "Structural stabilization recommendations when stacks need rebuild, sister posts, or engineered bearing adjustments",
    "Crawlspace structural review to separate cosmetic floor issues from progressive support failure",
    "Long-term support planning — what to address now, what to monitor, and how soil and moisture may affect your grid",
  ],
  whatWeDoNote:
    "You get technical clarity in plain language: load paths, pad condition, and spacing — not a rushed parts list. If supports are serviceable with minor work, we document why.",
};

type PadsAndSupportsUnique = Omit<
  CityServicePageConfig,
  keyof typeof PADS_AND_SUPPORTS_CORE | "breadcrumbs" | "trustBarItems" | "futureCityHubUrl"
>;

export function createPadsAndSupportsCityPage(
  unique: PadsAndSupportsUnique,
): CityServicePageConfig {
  return {
    ...PADS_AND_SUPPORTS_CORE,
    ...unique,
    futureCityHubUrl: `/locations/${unique.citySlug}`,
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Pads & Supports", href: "/services/pads-support" },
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

export const padsAndSupportsMurrietaCa = createPadsAndSupportsCityPage({
  cityName: "Murrieta",
  state: "CA",
  citySlug: "murrieta-ca",
  headline: "Pads & Supports in Murrieta, CA",
  metaTitle: "Pads & Supports in Murrieta, CA | All Around Mobile Home Services",
  metaDescription:
    "Murrieta manufactured home pads and supports: pad replacement planning, pier spacing checks, crawlspace evaluations, and honest structural guidance from All Around Mobile Home Services.",
  heroSupporting:
    "Murrieta’s mix of hillside cuts, fill pads, and irrigation-heavy landscaping loads manufactured home support systems unevenly over time. We measure and photograph pads and pier lines so recommendations reflect your actual crawlspace — not a generic template.",
  heroCaption: "Pad and support assessments for Murrieta manufactured homes.",
  localIntroHeading: "Mobile Home Pads & Supports Near Murrieta",
  localIntroParagraphs: [
    "Older manufactured homes here often sit on pad schedules that made sense decades ago but now show cupped concrete, soft perimeter moisture, or spacing that lets one span work harder than the rest. Southern California soil movement and seasonal drying can shift bearing slowly until doors and floors tell the story indoors.",
    "We treat support work as structural homework: document pad edges, cap crush, shim stacks, and beam contact before talking replacement or spacing corrections. That crawlspace-first discipline matters whether your lot faces Temecula, Menifee, Wildomar, or Lake Elsinore weather patterns too.",
  ],
  serviceSummary:
    "Murrieta visits prioritize honest load paths — especially on graded lots where one pier line may carry more than the drawings implied.",
  whyChooseHeading: "Why Murrieta Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home structural experience",
      description:
        "Pads, piers, and spacing for inland valleys are familiar territory — we speak chassis and bearing without jargon fog.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description:
        "Photos and measurements come from under the home where supports actually meet pads and beams.",
    },
    {
      icon: Handshake,
      title: "Honest support recommendations",
      description:
        "If shims and minor corrections are enough, we say so. When pads or stacks are failed, we show the evidence.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California mobile home expertise",
      description:
        "We explain how heat cycles and moisture gradients affect aging supports on real Murrieta lots.",
    },
  ],
  nearbySectionHeading: "Pads & Supports Near Murrieta",
  nearbySectionLead:
    "We often batch Murrieta pad and support inspections with Temecula, Menifee, Wildomar, and Lake Elsinore routing when calendars align.",
  nearbyCities: [
    { label: "Temecula", href: pasPath("temecula-ca") },
    { label: "Menifee", href: pasPath("menifee-ca") },
    { label: "Wildomar", href: pasPath("wildomar-ca") },
    { label: "Lake Elsinore", href: pasPath("lake-elsinore-ca") },
  ],
  faqSectionHeading: "Murrieta Pads & Supports FAQs",
  faqs: [
    {
      question: "What do mobile home support pads do in a manufactured home system?",
      answer:
        "Pads spread chassis loads to the soil and give pier stacks a stable footing. When pads cup, crack, or tilt, spacing and bearing suffer — often before you see obvious exterior tilt.",
    },
    {
      question: "How do I know if supports need replacement at my Murrieta home?",
      answer:
        "Progressive interior symptoms plus crawlspace evidence: crushed caps, separated shims, spongy spans along one line, or pads with spalled edges. We document what is worn versus cosmetic.",
    },
    {
      question: "Can damaged pads affect leveling?",
      answer:
        "Yes — soft or uneven pads telegraph as low pier lines. New shims on failed pads rarely hold; we address bearing at the pad and stack when needed.",
    },
    {
      question: "Do you inspect crawlspace support systems?",
      answer:
        "Always. We review pad condition, pier spacing relative to chassis loads, wood at grade, and signs of shifting components.",
    },
    {
      question: "Do you service nearby areas around Murrieta for pads and supports?",
      answer:
        "Yes — we regularly coordinate with Temecula, Menifee, Wildomar, and Lake Elsinore appointments. Share your address and access details when you call.",
    },
  ],
  finalCtaHeadline: "Schedule Pads & Supports Service in Murrieta, CA",
  finalCtaSupporting:
    "Worried about aging pads or sagging spans? Book a Murrieta crawlspace support evaluation with All Around Mobile Home Services.",
});

export const padsAndSupportsTemeculaCa = createPadsAndSupportsCityPage({
  cityName: "Temecula",
  state: "CA",
  citySlug: "temecula-ca",
  headline: "Pads & Supports in Temecula, CA",
  metaTitle: "Pads & Supports in Temecula, CA | All Around Mobile Home Services",
  metaDescription:
    "Temecula manufactured home pads and supports: crawlspace inspections, pad and pier evaluations, spacing guidance, and stabilization planning from All Around Mobile Home Services.",
  heroSupporting:
    "Wine-country microclimates and warm inland cycles still stress manufactured home pads and wood posts. We focus on measurable crawlspace conditions — spacing, pad edges, and stack alignment — before recommending replacements or corrections.",
  heroCaption: "Support pad and pier documentation for Temecula manufactured homes.",
  localIntroHeading: "Mobile Home Pads & Supports Near Temecula",
  localIntroParagraphs: [
    "Temecula manufactured homes on older community lots may run tight crawl heights with decades of shim history buried in dust. Aging supports do not always fail loudly; sometimes sag shows up as trim that will not stay sealed or a hallway that feels lower every summer.",
    "We connect those symptoms to specific pier runs and pad conditions. When scheduling lines up with Murrieta, Wildomar, Menifee, or Winchester work, we still treat your crawlspace as its own file — neighbor stories inform context, not your repair scope.",
  ],
  serviceSummary:
    "Temecula homeowners get spacing talk in plain numbers: where spans feel soft and which pads are still delivering true bearing.",
  whyChooseHeading: "Why Temecula Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home structural experience",
      description:
        "We routinely evaluate pad and pier systems common in inland Southern California communities.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description:
        "Bearings, caps, and pad contact are verified beneath the chassis before any plan is finalized.",
    },
    {
      icon: Handshake,
      title: "Honest support recommendations",
      description:
        "You hear what can be shimmed safely, what needs pad work, and what is stable enough to monitor.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California mobile home expertise",
      description:
        "Marriage lines, factory beam paths, and outrigger loading are part of how we read support spacing.",
    },
  ],
  nearbySectionHeading: "Pads & Supports Near Temecula",
  nearbySectionLead:
    "Temecula pad visits frequently coordinate with Murrieta, Wildomar, Menifee, and Winchester routing for sensible crew timing.",
  nearbyCities: [
    { label: "Murrieta", href: pasPath("murrieta-ca") },
    { label: "Wildomar", href: pasPath("wildomar-ca") },
    { label: "Menifee", href: pasPath("menifee-ca") },
    { label: "Winchester", href: pasPath("winchester-ca") },
  ],
  faqSectionHeading: "Temecula Pads & Supports FAQs",
  faqs: [
    {
      question: "What role do support pads play under a manufactured home?",
      answer:
        "They transfer loads from pier stacks to the ground and keep posts or blocks seated squarely. Failed pads often show as uneven stacks long before you assume the home ‘just settled.’",
    },
    {
      question: "How do I know if my Temecula supports need replacement?",
      answer:
        "Look for clustered interior issues plus crawlspace proof: rotated caps, rocked posts, or pads with cracked faces. We separate progressive failure from minor maintenance.",
    },
    {
      question: "Can damaged pads affect leveling?",
      answer:
        "Very much — lifts on bad pads do not hold. We recommend pad remediation or replacement when bearing is the root issue.",
    },
    {
      question: "Do you inspect crawlspace support systems in Temecula?",
      answer:
        "Yes — including low-clearance crawls where spacing mistakes hide until someone measures beam-to-pad relationships.",
    },
    {
      question: "Do you batch Temecula work with Murrieta, Wildomar, Menifee, and Winchester?",
      answer:
        "Often — mention gate or parking limits when booking so we can align those stops cleanly on the same week when possible.",
    },
  ],
  finalCtaHeadline: "Schedule Pads & Supports Service in Temecula, CA",
  finalCtaSupporting:
    "Need a technical read on pads and pier spacing? Call All Around Mobile Home Services for Temecula manufactured homes.",
});

export const padsAndSupportsMenifeeCa = createPadsAndSupportsCityPage({
  cityName: "Menifee",
  state: "CA",
  citySlug: "menifee-ca",
  headline: "Pads & Supports in Menifee, CA",
  metaTitle: "Pads & Supports in Menifee, CA | All Around Mobile Home Services",
  metaDescription:
    "Menifee manufactured home pads and supports: replacement planning, spacing corrections, crawlspace reviews, and long-term stability guidance from All Around Mobile Home Services.",
  heroSupporting:
    "Menifee blends mature manufactured home parks with newer infill. Whether your supports are decades old or mid-life, we evaluate pads and spacing against how your chassis actually loads — especially after wet winters test perimeter drainage.",
  heroCaption: "Pad condition checks beneath Menifee manufactured homes.",
  localIntroHeading: "Mobile Home Pads & Supports Near Menifee",
  localIntroParagraphs: [
    "Uniform street grids can hide slow support drift until a marriage line feels soft or a bathroom door sticks every humid week. Manufactured homes on older pads may show edge crumble or slight cupping while outboard piers still look ‘fine’ at a glance.",
    "We document spacing, pad footprints, and stack condition so you can plan replacements without guesswork. Crews already running Murrieta, Perris, Sun City, or Lake Elsinore help keep regional timing practical — your crawlspace notes still stand on their own.",
  ],
  serviceSummary:
    "Menifee lots often need frank talk about irrigation-driven moisture against one face of the home and what that stands for under pads.",
  whyChooseHeading: "Why Menifee Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home structural experience",
      description:
        "Pads, pier replacements, and spacing corrections are core work — not an afterthought add-on.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description:
        "We photograph bearing points so you see why a pad or stack is on the replacement list.",
    },
    {
      icon: Handshake,
      title: "Honest support recommendations",
      description:
        "Phased plans are spelled out when budgets need breathing room — urgency matches real instability.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California mobile home expertise",
      description:
        "We explain inland soil behavior in homeowner terms tied to your actual pad edges and posts.",
    },
  ],
  nearbySectionHeading: "Pads & Supports Near Menifee",
  nearbySectionLead:
    "Menifee pad and support routes often include Murrieta, Perris, Sun City, and Lake Elsinore on the same scheduling loops.",
  nearbyCities: [
    { label: "Murrieta", href: pasPath("murrieta-ca") },
    { label: "Perris", href: pasPath("perris-ca") },
    { label: "Sun City", href: pasPath("sun-city-ca") },
    { label: "Lake Elsinore", href: pasPath("lake-elsinore-ca") },
  ],
  faqSectionHeading: "Menifee Pads & Supports FAQs",
  faqs: [
    {
      question: "What do mobile home support pads actually support?",
      answer:
        "The pier system above them — blocks, posts, caps, and shims — which in turn carry beams and marriage-line loads. Weak pads make the whole stack unreliable.",
    },
    {
      question: "How do I know if my Menifee supports need replacing?",
      answer:
        "Combine how the home feels with crawlspace facts: tilted stacks, hollow-sounding pads, or spacing gaps that let spans flex. We translate symptoms into bearing evidence.",
    },
    {
      question: "Can damaged pads affect leveling later?",
      answer:
        "Yes — leveling on failed pads masks the problem. We fix bearing at pads and stacks when that is the root cause.",
    },
    {
      question: "Do you inspect crawlspace support systems in Menifee?",
      answer:
        "Yes — wood at grade, cap condition, and pier-to-pad alignment are standard parts of our notes.",
    },
    {
      question:
        "Do you coordinate Menifee visits with Murrieta, Perris, Sun City, and Lake Elsinore?",
      answer:
        "Regularly — call with park or HOA access details so we can fit your home into the week’s realistic routing.",
    },
  ],
  finalCtaHeadline: "Schedule Pads & Supports Service in Menifee, CA",
  finalCtaSupporting:
    "Aging pads or shifting stacks? Book a Menifee crawlspace support review with All Around Mobile Home Services.",
});

export const padsAndSupportsWildomarCa = createPadsAndSupportsCityPage({
  cityName: "Wildomar",
  state: "CA",
  citySlug: "wildomar-ca",
  headline: "Pads & Supports in Wildomar, CA",
  metaTitle: "Pads & Supports in Wildomar, CA | All Around Mobile Home Services",
  metaDescription:
    "Wildomar manufactured home pads and supports: pier and pad inspections, spacing analysis, stabilization advice, and crawlspace documentation from All Around Mobile Home Services.",
  heroSupporting:
    "Wildomar’s inland lots still see real soil moisture swings. Manufactured home supports can settle unevenly under caps and pads while homeowners chase interior adjustments. We start under the home and build plans from what the grid shows.",
  heroCaption: "Under-home pad and support evaluation in Wildomar.",
  localIntroHeading: "Mobile Home Pads & Supports Near Wildomar",
  localIntroParagraphs: [
    "Rural-leaning parcels here sometimes mean longer gravel perimeters and pad rows that dry unevenly after storms. Aging manufactured home supports may look acceptable from the street while one pier line has been slowly crushing toward the marriage seam.",
    "We emphasize spacing discipline — soft spans are not ‘character,’ they are load paths asking for correction. Routing conversations still reference Murrieta, Temecula, Lake Elsinore, and Menifee ties, but your pad photos drive the scope.",
  ],
  serviceSummary:
    "Wildomar jobs often highlight perimeter pad edges and caps — places where moisture and wind load meet first.",
  whyChooseHeading: "Why Wildomar Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home structural experience",
      description:
        "We evaluate manufactured support grids where rural sitework meets community expectations.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description: "Measurements and images tie indoor symptoms to specific pads and stacks.",
    },
    {
      icon: Handshake,
      title: "Honest support recommendations",
      description:
        "You will know what is cosmetic flex versus support failure that will keep moving.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California mobile home expertise",
      description:
        "We explain how shifting components behave on real Inland Empire lots — plainly.",
    },
  ],
  nearbySectionHeading: "Pads & Supports Near Wildomar",
  nearbySectionLead:
    "Wildomar pad work often aligns with Murrieta, Temecula, Lake Elsinore, and Menifee crew movements when access is confirmed early.",
  nearbyCities: [
    { label: "Murrieta", href: pasPath("murrieta-ca") },
    { label: "Temecula", href: pasPath("temecula-ca") },
    { label: "Lake Elsinore", href: pasPath("lake-elsinore-ca") },
    { label: "Menifee", href: pasPath("menifee-ca") },
  ],
  faqSectionHeading: "Wildomar Pads & Supports FAQs",
  faqs: [
    {
      question: "Why are pads important under mobile home piers?",
      answer:
        "They keep loads spread and stacks plumb. Cupped or cracked pads change how weight reaches soil — and how piers load the beams above.",
    },
    {
      question: "How do I tell if my Wildomar supports are worn out?",
      answer:
        "Interior sag clusters, squeaks along one line, and crawlspace proof of crush or tilt. We show you which pads or stacks correlate.",
    },
    {
      question: "Can damaged pads mess up leveling work?",
      answer:
        "They can undo it quickly. Stabilizing pads and posts before leveling is often the durable sequence.",
    },
    {
      question: "Do you inspect full crawlspace support systems?",
      answer:
        "Yes — pier spacing, pad condition, and signs of sinking or shifting components beneath the chassis.",
    },
    {
      question: "Do you schedule Wildomar with Murrieta, Temecula, Lake Elsinore, and Menifee?",
      answer:
        "Yes — mention side-yard clearance or dogs when you book so we can line up those stops efficiently.",
    },
  ],
  finalCtaHeadline: "Schedule Pads & Supports Service in Wildomar, CA",
  finalCtaSupporting:
    "Need pad and spacing clarity? All Around Mobile Home Services provides Wildomar crawlspace inspections.",
});

export const padsAndSupportsLakeElsinoreCa = createPadsAndSupportsCityPage({
  cityName: "Lake Elsinore",
  state: "CA",
  citySlug: "lake-elsinore-ca",
  headline: "Pads & Supports in Lake Elsinore, CA",
  metaTitle: "Pads & Supports in Lake Elsinore, CA | All Around Mobile Home Services",
  metaDescription:
    "Lake Elsinore manufactured home pads and supports: hillside lot evaluations, pad replacement guidance, pier spacing checks, and crawlspace stability notes from All Around Mobile Home Services.",
  heroSupporting:
    "Lake Elsinore topography loads manufactured home support systems unevenly — one pier line can work harder while pads on the downslope face more moisture. We read those patterns from crawlspace evidence, not curb guesses.",
  heroCaption: "Pad and pier assessments for Lake Elsinore manufactured homes.",
  localIntroHeading: "Mobile Home Pads & Supports Near Lake Elsinore",
  localIntroParagraphs: [
    "View lots and hillside cuts concentrate bearing on fewer pads if spacing was optimistic decades ago. Southern California storms can soften one side of the footprint fast — you feel it as rolling floors or trim that opens after rain.",
    "We separate drainage-influenced pad failure from simple aging materials with documentation you can keep. Scheduling overlap with Wildomar, Murrieta, Canyon Lake, or Perris helps regionally, but your stabilization story starts with your own pier photos.",
  ],
  serviceSummary:
    "Lake Elsinore assessments often include honest talk about eccentric loading and which pads are still worth shimming.",
  whyChooseHeading: "Why Lake Elsinore Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home structural experience",
      description:
        "Hillside manufactured homes and tricky crawl access are familiar inspection environments.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description: "We record pad edges, stack plumb, and spacing in relation to chassis beams.",
    },
    {
      icon: Handshake,
      title: "Honest support recommendations",
      description:
        "If one line is urgent and others can wait, we sequence the plan clearly — no mystery scopes.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California mobile home expertise",
      description:
        "Soil movement and moisture gradients get explained against what we see on your pads.",
    },
  ],
  nearbySectionHeading: "Pads & Supports Near Lake Elsinore",
  nearbySectionLead:
    "Lake Elsinore pad routes frequently bundle with Wildomar, Murrieta, Canyon Lake, and Perris when driveways and gates cooperate.",
  nearbyCities: [
    { label: "Wildomar", href: pasPath("wildomar-ca") },
    { label: "Murrieta", href: pasPath("murrieta-ca") },
    { label: "Canyon Lake", href: pasPath("canyon-lake-ca") },
    { label: "Perris", href: pasPath("perris-ca") },
  ],
  faqSectionHeading: "Lake Elsinore Pads & Supports FAQs",
  faqs: [
    {
      question: "What do manufactured home pads do under piers?",
      answer:
        "They spread pier loads and resist punch-through into soil. When pads crack or tilt, spacing and stack loads change in ways interior finishes exaggerate.",
    },
    {
      question: "How do I know if supports need replacement at Lake Elsinore?",
      answer:
        "Watch for slope-aiming sag, sticky doors after wet weeks, and crawlspace signs like spalled pads or rocked caps. We confirm with measurements.",
    },
    {
      question: "Can damaged pads affect leveling plans?",
      answer:
        "Yes — leveling without solid pads is temporary. We recommend pad work when bearing loss starts at the footing.",
    },
    {
      question: "Do you inspect crawlspace support structures?",
      answer:
        "Yes — including marriage-line areas where eccentric loading shows up first on graded lots.",
    },
    {
      question:
        "Do you align Lake Elsinore visits with Wildomar, Murrieta, Canyon Lake, and Perris?",
      answer:
        "Often — share hillside access notes when you book so crews can schedule practical same-week routing.",
    },
  ],
  finalCtaHeadline: "Schedule Pads & Supports Service in Lake Elsinore, CA",
  finalCtaSupporting:
    "Worried about downslope pad moisture or uneven spacing? Book All Around Mobile Home Services in Lake Elsinore.",
});

export const padsAndSupportsHemetCa = createPadsAndSupportsCityPage({
  cityName: "Hemet",
  state: "CA",
  citySlug: "hemet-ca",
  headline: "Pads & Supports in Hemet, CA",
  metaTitle: "Pads & Supports in Hemet, CA | All Around Mobile Home Services",
  metaDescription:
    "Hemet manufactured home pads and supports: valley heat aging, pad replacement options, pier evaluations, and crawlspace spacing reviews from All Around Mobile Home Services.",
  heroSupporting:
    "San Jacinto Valley heat ages caps, wood posts, and pad perimeters faster than many owners budget for. We evaluate manufactured home supports with an eye toward long-term stability — which stacks are serviceable, which pads are done, and where spacing needs correction.",
  heroCaption: "Manufactured home support inspections in the Hemet valley.",
  localIntroHeading: "Mobile Home Pads & Supports Near Hemet",
  localIntroParagraphs: [
    "Mature trees and irrigation can keep one side of a manufactured home damp while the other side cooks — classic conditions for uneven pad settlement and soft interior spans. Older blocking schedules may still ‘look’ acceptable until someone documents crush and shim separation.",
    "We still build every Hemet recommendation from under-home evidence: pad surface condition, pier spacing relative to beams, and moisture at wood touching grade. Neighbors comparing notes with Menifee, Sun City, Winchester, or Perris does not replace your crawlspace file.",
  ],
  serviceSummary:
    "Valley work commonly balances wood-post fatigue with concrete pad edge loss — we sequence replacements so bearing returns evenly.",
  whyChooseHeading: "Why Hemet Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home structural experience",
      description:
        "Inland valley manufactured homes and their pad rows are familiar inspection territory.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description: "Support judgments come from what we measure beneath the chassis — heat or not.",
    },
    {
      icon: Handshake,
      title: "Honest support recommendations",
      description:
        "If monitoring is safe short-term, we say so and show what would change our urgency call.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California mobile home expertise",
      description:
        "We connect soil moisture swings to real pad and stack behavior in plain language.",
    },
  ],
  nearbySectionHeading: "Pads & Supports Near Hemet",
  nearbySectionLead:
    "Hemet pad crews often batch Menifee, Sun City, Winchester, and Perris for valley-wide scheduling efficiency.",
  nearbyCities: [
    { label: "Menifee", href: pasPath("menifee-ca") },
    { label: "Sun City", href: pasPath("sun-city-ca") },
    { label: "Winchester", href: pasPath("winchester-ca") },
    { label: "Perris", href: pasPath("perris-ca") },
  ],
  faqSectionHeading: "Hemet Pads & Supports FAQs",
  faqs: [
    {
      question: "What are mobile home pads responsible for structurally?",
      answer:
        "They support pier stacks and spread loads into the ground. Deteriorated pads change how beams load and can create soft spans indoors.",
    },
    {
      question: "How do I know if my Hemet supports need replacement?",
      answer:
        "Progressive sag, squeaks along a line, and crawlspace proof of crushed caps or failing pad edges. We document urgency with photos.",
    },
    {
      question: "Can damaged pads interfere with leveling?",
      answer:
        "Very often — new shims cannot fix a punching pad. Pad remediation or replacement may come first.",
    },
    {
      question: "Do you inspect crawlspace support systems in Hemet?",
      answer:
        "Yes — including wood posts at grade and concrete pads baked through many valley summers.",
    },
    {
      question: "Do you link Hemet appointments with Menifee, Sun City, Winchester, and Perris?",
      answer:
        "Yes — mention park or parcel gate rules when booking so we can line up valley routing without surprises.",
    },
  ],
  finalCtaHeadline: "Schedule Pads & Supports Service in Hemet, CA",
  finalCtaSupporting:
    "Heat-worn supports or soft spans? Book a Hemet pad and pier review with All Around Mobile Home Services.",
});

export const padsAndSupportsSunCityCa = createPadsAndSupportsCityPage({
  cityName: "Sun City",
  state: "CA",
  citySlug: "sun-city-ca",
  headline: "Pads & Supports in Sun City, CA",
  metaTitle: "Pads & Supports in Sun City, CA | All Around Mobile Home Services",
  metaDescription:
    "Sun City manufactured home pads and supports: careful crawlspace evaluations, pad replacement planning, spacing corrections, and trust-focused structural guidance from All Around Mobile Home Services.",
  heroSupporting:
    "Sun City homeowners deserve patient, well-explained support evaluations. We inspect pads and pier spacing thoroughly, document what is aging versus failed, and recommend work only when crawlspace evidence supports it.",
  heroCaption: "Pad and support assessments tailored for Sun City manufactured homes.",
  localIntroHeading: "Mobile Home Pads & Supports Near Sun City",
  localIntroParagraphs: [
    "Uniform lots can hide slow support creep until a hall feels lower year over year. Manufactured homes on older pads may still present neatly above grade while caps compress under marriage-line loads in the crawlspace.",
    "Families coordinating with relatives in Menifee, Hemet, Perris, or Murrieta still get recommendations anchored in their own pier grid — not a neighbor’s rumor mill.",
  ],
  serviceSummary:
    "Expect clear staging language: urgent bearing risks versus measured spacing tweaks you can schedule calmly.",
  whyChooseHeading: "Why Sun City Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home structural experience",
      description:
        "Active-adult communities and modest crawl heights are common — we plan access respectfully.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description:
        "Pad and stack photos keep households aligned when adult children help with decisions remotely.",
    },
    {
      icon: Handshake,
      title: "Honest support recommendations",
      description:
        "If supports are serviceable with modest corrections, we document why — no alarm framing.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California mobile home expertise",
      description:
        "We speak manufactured-home spacing and pad replacement in accessible, professional terms.",
    },
  ],
  nearbySectionHeading: "Pads & Supports Near Sun City",
  nearbySectionLead:
    "Sun City visits often align with Menifee, Hemet, Perris, and Murrieta routing for appointment flexibility.",
  nearbyCities: [
    { label: "Menifee", href: pasPath("menifee-ca") },
    { label: "Hemet", href: pasPath("hemet-ca") },
    { label: "Perris", href: pasPath("perris-ca") },
    { label: "Murrieta", href: pasPath("murrieta-ca") },
  ],
  faqSectionHeading: "Sun City Pads & Supports FAQs",
  faqs: [
    {
      question: "What do support pads do under a mobile home?",
      answer:
        "They give pier stacks a stable footprint and transfer chassis loads into the soil. Failed pads often appear as uneven pier stacks before you notice exterior tilt.",
    },
    {
      question: "How do I know if Sun City supports need replacing?",
      answer:
        "Track gradual interior changes clustered along one direction — soft floors, trim cracks, sticky doors — then verify crush, tilt, and pad condition below.",
    },
    {
      question: "Can damaged pads affect leveling?",
      answer:
        "Yes — poor pad bearing makes shims a temporary bridge. We address pads when they are the weak link.",
    },
    {
      question: "Do you inspect crawlspace pad and pier systems?",
      answer: "Yes — with attention to mature-community crawl access and careful documentation.",
    },
    {
      question: "Do you batch Sun City with Menifee, Hemet, Perris, and Murrieta?",
      answer:
        "Often — call with HOA or parking notes so we can coordinate those stops without wasting gate time.",
    },
  ],
  finalCtaHeadline: "Schedule Pads & Supports Service in Sun City, CA",
  finalCtaSupporting:
    "Want a thorough, low-pressure crawlspace read? Book All Around Mobile Home Services in Sun City.",
});

export const padsAndSupportsPerrisCa = createPadsAndSupportsCityPage({
  cityName: "Perris",
  state: "CA",
  citySlug: "perris-ca",
  headline: "Pads & Supports in Perris, CA",
  metaTitle: "Pads & Supports in Perris, CA | All Around Mobile Home Services",
  metaDescription:
    "Perris manufactured home pads and supports: I-215 corridor inspections, pad replacement guidance, pier spacing, and crawlspace documentation from All Around Mobile Home Services.",
  heroSupporting:
    "Perris blends high-desert dryness with storm drainage off surrounding hills. Manufactured home pads and pier lines respond to those swings — especially on lots with long gravel perimeters or rail-adjacent vibration. We document bearing before suggesting replacements.",
  heroCaption: "Pad and pier diagnostics for Perris manufactured homes.",
  localIntroHeading: "Mobile Home Pads & Supports Near Perris",
  localIntroParagraphs: [
    "Rapid growth around the I-215 corridor means many homes still ride on earlier-generation pad footprints that assumed gentler moisture profiles. When soils stiffen and soften across seasons, interior finishes exaggerate the story before owners look beneath the chassis.",
    "We correlate symptoms with pad edges, stack plumb, and spacing along beam paths. When crews already run Menifee, Lake Elsinore, Sun City, or Hemet, we use that rhythm for practical scheduling — your pad evidence still drives the scope.",
  ],
  serviceSummary:
    "Perris evaluations emphasize storm-tested pad perimeters and whether spacing still matches how the home loads today.",
  whyChooseHeading: "Why Perris Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home structural experience",
      description:
        "Corridor routing experience keeps pad visits from feeling like one-off experiments.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description:
        "Bearing proof is gathered under the home — photos you can review with family or park managers.",
    },
    {
      icon: Handshake,
      title: "Honest support recommendations",
      description:
        "If runoff skews one pad row, we say so — not bury it in a generic pier package.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California mobile home expertise",
      description:
        "Spacing, stabilization, and long-term planning stay in clear, homeowner-friendly language.",
    },
  ],
  nearbySectionHeading: "Pads & Supports Near Perris",
  nearbySectionLead:
    "Perris pad inspections often coordinate with Menifee, Lake Elsinore, Sun City, and Hemet along practical valley loops.",
  nearbyCities: [
    { label: "Menifee", href: pasPath("menifee-ca") },
    { label: "Lake Elsinore", href: pasPath("lake-elsinore-ca") },
    { label: "Sun City", href: pasPath("sun-city-ca") },
    { label: "Hemet", href: pasPath("hemet-ca") },
  ],
  faqSectionHeading: "Perris Pads & Supports FAQs",
  faqs: [
    {
      question: "Why are pads critical under manufactured home piers?",
      answer:
        "They prevent localized soil failure under heavy point loads. Damaged pads change spacing behavior and stress beams unevenly.",
    },
    {
      question: "How do I know if Perris supports need replacement?",
      answer:
        "Interior clusters worsening after rain cycles plus crawlspace crush, tilt, or hollow-sounding pads. We map symptoms to specific stacks.",
    },
    {
      question: "Can damaged pads affect leveling?",
      answer:
        "Yes — lifts on bad pads relax quickly. We replace or rebuild footing when pads are the failure mode.",
    },
    {
      question: "Do you inspect crawlspace support systems in Perris?",
      answer:
        "Always — including post-storm conditions that test gravel pad edges common in the area.",
    },
    {
      question: "Do you schedule Perris with Menifee, Lake Elsinore, Sun City, and Hemet?",
      answer:
        "Regularly — share your street address and side-yard clearance when booking to fit regional routing cleanly.",
    },
  ],
  finalCtaHeadline: "Schedule Pads & Supports Service in Perris, CA",
  finalCtaSupporting:
    "New sag after wet weather? Book a Perris pad and support crawlspace check with All Around Mobile Home Services.",
});

export const padsAndSupportsCanyonLakeCa = createPadsAndSupportsCityPage({
  cityName: "Canyon Lake",
  state: "CA",
  citySlug: "canyon-lake-ca",
  headline: "Pads & Supports in Canyon Lake, CA",
  metaTitle: "Pads & Supports in Canyon Lake, CA | All Around Mobile Home Services",
  metaDescription:
    "Canyon Lake manufactured home pads and supports: gated-community pier checks, hillside pad evaluations, spacing guidance, and crawlspace stability notes from All Around Mobile Home Services.",
  heroSupporting:
    "Steep drives, lake-adjacent humidity, and tight side yards mean Canyon Lake manufactured homes can hide pad and spacing problems until floors roll or doors misalign. We plan honest crawl access and document supports before talking replacement.",
  heroCaption: "Pad and support evaluations on Canyon Lake’s sloped manufactured home lots.",
  localIntroHeading: "Mobile Home Pads & Supports Near Canyon Lake",
  localIntroParagraphs: [
    "View lots load one pier line harder than another; you may feel a low aimed downslope before obvious pad tilt shows outside. Seasonal visitors and shoreline moisture can soften soils differently block to block.",
    "Structural planning should lean on measured crawlspace data — not quick interior fixes. We batch under-home time with Lake Elsinore, Menifee, Wildomar, and Perris routing when gates and grades allow fewer repeat mobilizations.",
  ],
  serviceSummary:
    "Hillside homes here often need frank eccentric-loading notes — important before marriage-line stress widens interior damage.",
  whyChooseHeading: "Why Canyon Lake Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home structural experience",
      description:
        "Aggressive grades and offset crawl access are familiar on manufactured homes here.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description: "We photograph the pad rows and stacks that track your interior slope.",
    },
    {
      icon: Handshake,
      title: "Honest support recommendations",
      description:
        "If tight clearance limits what we can adjust in one visit, you hear that up front.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California mobile home expertise",
      description:
        "Pad replacement and spacing language stays clear for homeowners coordinating remotely.",
    },
  ],
  nearbySectionHeading: "Pads & Supports Near Canyon Lake",
  nearbySectionLead:
    "Canyon Lake pad visits often ride with Lake Elsinore, Menifee, Wildomar, and Perris when gate rules are confirmed early.",
  nearbyCities: [
    { label: "Lake Elsinore", href: pasPath("lake-elsinore-ca") },
    { label: "Menifee", href: pasPath("menifee-ca") },
    { label: "Wildomar", href: pasPath("wildomar-ca") },
    { label: "Perris", href: pasPath("perris-ca") },
  ],
  faqSectionHeading: "Canyon Lake Pads & Supports FAQs",
  faqs: [
    {
      question: "What function do pads serve under mobile home supports?",
      answer:
        "They spread pier loads and keep stacks seated squarely. On slopes, pad integrity matters even more because eccentric loading concentrates stress.",
    },
    {
      question: "How do I know if Canyon Lake supports need replacement?",
      answer:
        "Downslope-aiming sag, doors that worsen after wet weeks, and crawlspace proof of cracked or tilted pads. We measure to confirm.",
    },
    {
      question: "Can bad pads ruin leveling results?",
      answer:
        "Yes — corrections need sound footings. We replace or rebuild pads when bearing starts there.",
    },
    {
      question: "Do you inspect crawlspace support systems at Canyon Lake?",
      answer:
        "Yes — including tight clearances where pad deterioration hides until someone documents it.",
    },
    {
      question:
        "Do you coordinate Lake Elsinore, Menifee, Wildomar, and Perris routing for Canyon Lake?",
      answer:
        "Often — share gate codes or visitor policies when booking so crews are not delayed at entry.",
    },
  ],
  finalCtaHeadline: "Schedule Pads & Supports Service in Canyon Lake, CA",
  finalCtaSupporting:
    "Sloped lot with new floor movement? Book All Around Mobile Home Services for a Canyon Lake crawlspace review.",
});

export const padsAndSupportsWinchesterCa = createPadsAndSupportsCityPage({
  cityName: "Winchester",
  state: "CA",
  citySlug: "winchester-ca",
  headline: "Pads & Supports in Winchester, CA",
  metaTitle: "Pads & Supports in Winchester, CA | All Around Mobile Home Services",
  metaDescription:
    "Winchester manufactured home pads and supports: rural-lot pad rows, pier spacing checks, replacement planning, and scheduling tied to Temecula, Hemet, Menifee, and Murrieta runs.",
  heroSupporting:
    "Winchester parcels are often larger, with long pad perimeters and swales that keep corners damp longer. Manufactured home supports may age quietly while owners assume spongy floors are normal — we read pads and spacing from crawlspace evidence.",
  heroCaption: "Rural-lot pad and support inspections for Winchester manufactured homes.",
  localIntroHeading: "Mobile Home Pads & Supports Near Winchester",
  localIntroParagraphs: [
    "Horse-country spacing means pier lines may go longer between casual inspections than in tight parks. Wind, grading, and uneven moisture still move pads and stacks — just on a timeline owners do not compare block-to-block.",
    "We encourage documenting recurring misalignment instead of repeated cosmetic patches. Winchester sits on practical ties to Temecula, Hemet, Menifee, and Murrieta — structural visits can align with routes you already know instead of treating large lots as isolated jobs.",
  ],
  serviceSummary:
    "Equipment reach and firm staging ground matter on bigger lots — we note haul paths when pad replacement gets heavy.",
  whyChooseHeading: "Why Winchester Homeowners Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home structural experience",
      description:
        "Rural manufactured home grids, long perimeter pads, and valley-to-corridor routing are familiar work.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description:
        "Photos help households off-site review which pads or stacks need attention now.",
    },
    {
      icon: Handshake,
      title: "Honest support recommendations",
      description:
        "Phased pad work is explained when it is structurally safe — urgency follows the crawlspace.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California mobile home expertise",
      description: "Support spacing and stabilization stay clear without sales pressure.",
    },
  ],
  nearbySectionHeading: "Pads & Supports Near Winchester",
  nearbySectionLead:
    "Winchester shares practical scheduling ties with Temecula, Hemet, Menifee, and Murrieta for pad and pier work.",
  nearbyCities: [
    { label: "Temecula", href: pasPath("temecula-ca") },
    { label: "Hemet", href: pasPath("hemet-ca") },
    { label: "Menifee", href: pasPath("menifee-ca") },
    { label: "Murrieta", href: pasPath("murrieta-ca") },
  ],
  faqSectionHeading: "Winchester Pads & Supports FAQs",
  faqs: [
    {
      question: "What do mobile home pads accomplish structurally?",
      answer:
        "They stabilize pier stacks and distribute load into native soil or prepared fill. When pads fail, spacing and beam stress change in ways shims cannot fix long term.",
    },
    {
      question: "How do I know if Winchester supports need replacing?",
      answer:
        "On large lots, check patterns across rooms — lineal sag often maps to pier drift. We confirm with pad and stack measurements beneath the home.",
    },
    {
      question: "Can damaged pads undermine leveling?",
      answer:
        "Yes — especially on long gravel perimeters where pads cup unevenly. Pad remediation may precede any lift plan.",
    },
    {
      question: "Do you inspect crawlspace support systems in Winchester?",
      answer:
        "Always — wide lots still concentrate load on specific pier runs; we find weak pads before recommending work.",
    },
    {
      question:
        "Do you travel the 79 corridor with Temecula, Hemet, Menifee, and Murrieta for pad work?",
      answer:
        "Yes — Winchester jobs commonly bundle with those cities. Call with gate locks, dogs, and road access details before we arrive.",
    },
  ],
  finalCtaHeadline: "Schedule Pads & Supports Service in Winchester, CA",
  finalCtaSupporting:
    "Spread-out lot with shifting interior symptoms? Book All Around Mobile Home Services for a Winchester pad review.",
});

/** All registered Pads & Supports city pages (extend when adding cities). */
export const padsAndSupportsCityPages: CityServicePageConfig[] = [
  padsAndSupportsMurrietaCa,
  padsAndSupportsTemeculaCa,
  padsAndSupportsMenifeeCa,
  padsAndSupportsWildomarCa,
  padsAndSupportsLakeElsinoreCa,
  padsAndSupportsHemetCa,
  padsAndSupportsSunCityCa,
  padsAndSupportsPerrisCa,
  padsAndSupportsCanyonLakeCa,
  padsAndSupportsWinchesterCa,
];
