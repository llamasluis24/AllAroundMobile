/**
 * Foundation Certifications — city pages at `/services/foundation-certifications/:citySlug`.
 * Hub: `/services/foundation-certifications` (see `services.foundation-certifications.tsx`).
 */
import {
  MapPin,
  ShieldCheck,
  HardHat,
  MapPinned,
  Layers,
  Ruler,
  Move,
  FileWarning,
  Clock,
  AlertTriangle,
  Eye,
  MessagesSquare,
  FileCheck,
  ClipboardList,
} from "lucide-react";
import type { CityServicePageConfig } from "@/data/cityServicePageTypes";
import heroCertPhoto from "@/assets/foundation-certification-hero.jpg";

const fcPath = (citySlug: string) => `/services/foundation-certifications/${citySlug}` as const;

const FOUNDATION_CERTIFICATIONS_CORE: Pick<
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
  serviceName: "Foundation Certifications",
  serviceSlug: "foundation-certifications",
  heroEyebrow: "Local mobile home service",
  primaryServicePageUrl: "/services/foundation-certifications",
  heroImageSrc: heroCertPhoto,
  heroImageAlt: "Foundation inspection and certification documentation for a manufactured home",
  commonIssuesHeading: "What Slows Down Certification & Financing",
  commonIssues: [
    {
      icon: Layers,
      text: "Missing or damaged supports — pier stacks, caps, or pads that do not match safe bearing for lender review.",
    },
    {
      icon: Ruler,
      text: "Improper blocking or pier spacing — runs that look ‘close enough’ until someone measures against program expectations.",
    },
    {
      icon: Move,
      text: "Shifting foundations — uneven chassis lines, new gaps, or crawlspace movement patterns that contradict prior paperwork.",
    },
    {
      icon: FileWarning,
      text: "Failed lender inspections — documentation returned for photos, repairs, or engineering that was not coordinated upfront.",
    },
    {
      icon: Clock,
      text: "Delayed escrow timelines — last-minute crawl visits when supports were never verified before contingencies tightened.",
    },
    {
      icon: AlertTriangle,
      text: "Visible crawlspace structural concerns — moisture at bearing, rotated caps, or marriage-line stress that must be resolved before sign-off.",
    },
  ],
  whatWeDoHeading: "What Our Foundation Certification Work Includes",
  whatWeDoIntro:
    "Foundation certifications tie manufactured home supports to lender and program expectations — HUD-related criteria, FHA/VA workflows, and escrow documentation all depend on accurate under-home facts. We inspect first, organize what lenders need, and coordinate engineering when the project requires it.",
  whatWeDoItems: [
    "Crawlspace inspections with clear photography of supports, pads, anchors, and visible structural conditions",
    "Foundation compliance reviews against what your transaction type typically expects — explained in plain language, not acronyms only",
    "Visible support evaluations so repair scope, if any, matches real bearing issues under the chassis",
    "Coordination with licensed engineers when design letters, calculations, or formal sign-off are required",
    "Documentation collection — pulling together site notes, prior reports, and lender forms you are juggling",
    "Site photos and reporting formatted to support certification packages and follow-up questions",
    "Support repair recommendations when fixes must precede certification — sequenced to protect your close date",
    "Certification preparation for lenders and escrow — timelines, realistic inspection windows, and what happens after the crawl visit",
  ],
  whatWeDoNote:
    "We stay documentation-oriented: you should know what the crawl showed, what the lender may ask next, and where engineering fits before you pay rush fees. No vague ‘we will figure it out’ — organized steps tailored to manufactured homes.",
};

type FoundationCertificationsUnique = Omit<
  CityServicePageConfig,
  keyof typeof FOUNDATION_CERTIFICATIONS_CORE | "breadcrumbs" | "trustBarItems" | "futureCityHubUrl"
>;

export function createFoundationCertificationsCityPage(
  unique: FoundationCertificationsUnique,
): CityServicePageConfig {
  return {
    ...FOUNDATION_CERTIFICATIONS_CORE,
    ...unique,
    futureCityHubUrl: `/locations/${unique.citySlug}`,
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Foundation Certifications", href: "/services/foundation-certifications" },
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

export const foundationCertificationsMurrietaCa = createFoundationCertificationsCityPage({
  cityName: "Murrieta",
  state: "CA",
  citySlug: "murrieta-ca",
  headline: "Foundation Certifications in Murrieta, CA",
  metaTitle: "Foundation Certifications in Murrieta, CA | All Around Mobile Home Services",
  metaDescription:
    "Murrieta manufactured home HUD foundation certifications, FHA/VA support, crawlspace inspections, and lender-ready documentation from All Around Mobile Home Services.",
  heroSupporting:
    "Murrieta transactions move fast — foundation certifications should not be the surprise item that pauses escrow. We inspect beneath manufactured homes, document supports clearly, and align repair conversations with what lenders and engineers need next.",
  heroCaption: "Foundation certification inspections for Murrieta manufactured homes.",
  localIntroHeading: "Mobile Home Foundation Certifications Near Murrieta",
  localIntroParagraphs: [
    "Older manufactured homes on graded lots may have supports that were ‘fine for years’ until a buyer’s lender asked for HUD-aligned proof. FHA and VA paths especially want under-home conditions translated into organized photos and narratives — not a quick visual from the driveway.",
    "We treat certification as a structured workflow: crawl findings, compliance notes, and realistic timelines if repairs sit between you and sign-off. When we also route near Temecula, Menifee, Wildomar, or Lake Elsinore, your file still stands on its own Murrieta evidence.",
  ],
  serviceSummary:
    "Murrieta jobs often involve hillside or fill pads — we correlate lender questions with measured crawl observations, not assumptions.",
  whyChooseHeading: "Why Murrieta Clients Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home structural experience",
      description:
        "Supports, anchors, and pads under Southern California manufactured homes are familiar inspection territory.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description:
        "Certification paperwork should trace back to what we photographed and measured below the chassis.",
    },
    {
      icon: ClipboardList,
      title: "Coordination-oriented workflow",
      description:
        "We organize lender forms, photo sets, and engineering handoffs so fewer items bounce back for ‘one more picture.’",
    },
    {
      icon: FileCheck,
      title: "Familiarity with lender and escrow timelines",
      description:
        "We speak realistically about inspection windows, repair sequencing, and when contingencies need breathing room.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description:
        "Inland heat, moisture gradients, and aging pier schedules are part of how we explain findings to financing teams.",
    },
  ],
  nearbySectionHeading: "Foundation Certifications Near Murrieta",
  nearbySectionLead:
    "Murrieta certification visits often coordinate with Temecula, Menifee, Wildomar, and Lake Elsinore routing when schedules allow.",
  nearbyCities: [
    { label: "Temecula", href: fcPath("temecula-ca") },
    { label: "Menifee", href: fcPath("menifee-ca") },
    { label: "Wildomar", href: fcPath("wildomar-ca") },
    { label: "Lake Elsinore", href: fcPath("lake-elsinore-ca") },
  ],
  faqSectionHeading: "Murrieta Foundation Certification FAQs",
  faqs: [
    {
      question: "What is a mobile home foundation certification?",
      answer:
        "It is documentation that ties your manufactured home’s foundation and supports to the standards your lender or loan program expects — usually with crawlspace inspection evidence and, when needed, engineering involvement.",
    },
    {
      question: "When is a foundation certification required?",
      answer:
        "Often during purchase, refinance, or certain insurance events — whenever the lender needs verified proof that supports, anchoring, and pads meet program requirements before funding.",
    },
    {
      question: "Do FHA or VA loans require certifications?",
      answer:
        "They commonly require compliant foundations documented to HUD-related expectations. Exact checklists vary by lender — we align our crawl documentation with what your loan team is asking for.",
    },
    {
      question: "Do you inspect underneath the home?",
      answer:
        "Yes — supports, pads, visible anchors, and structural observations are documented from the crawlspace, not guessed from the curb.",
    },
    {
      question: "Do you service nearby areas around Murrieta for foundation certifications?",
      answer:
        "Yes — we regularly work with Temecula, Menifee, Wildomar, and Lake Elsinore scheduling. Share your address and escrow deadlines when you call.",
    },
  ],
  finalCtaHeadline: "Schedule Foundation Certification Support in Murrieta, CA",
  finalCtaSupporting:
    "Financing clock running? Start with an organized Murrieta crawl inspection from All Around Mobile Home Services.",
});

export const foundationCertificationsTemeculaCa = createFoundationCertificationsCityPage({
  cityName: "Temecula",
  state: "CA",
  citySlug: "temecula-ca",
  headline: "Foundation Certifications in Temecula, CA",
  metaTitle: "Foundation Certifications in Temecula, CA | All Around Mobile Home Services",
  metaDescription:
    "Temecula manufactured home foundation certifications: HUD/FHA/VA documentation support, crawlspace inspections, and escrow-aware reporting from All Around Mobile Home Services.",
  heroSupporting:
    "Temecula buyers and sellers both need certification work that respects financing timelines. We inspect manufactured home foundations thoroughly, package observations for lender questions, and flag repair sequencing before underwriting surprises stack up.",
  heroCaption: "Lender-ready foundation documentation for Temecula manufactured homes.",
  localIntroHeading: "Mobile Home Foundation Certifications Near Temecula",
  localIntroParagraphs: [
    "Wine-country transactions still move through FHA and VA requirements when manufactured homes are involved — escrow officers see repeated requests for pier photos, anchor detail, and narrative on blocking. Older units may need honest repair talk before any engineer letter makes sense.",
    "We keep the process structured: what the crawl showed, what might fail a reviewer, and what to fix in what order. Regional ties to Murrieta, Wildomar, Menifee, or Winchester help calendars — your certification file still reflects your Temecula crawl only.",
  ],
  serviceSummary:
    "Temecula certifications often hinge on clear marriage-line and pier documentation — we anticipate reviewer follow-ups.",
  whyChooseHeading: "Why Temecula Clients Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home structural experience",
      description:
        "Community lots and custom parcels both get inspection depth suited to manufactured chassis loads.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description:
        "Certification narratives start under the home — not from assumptions in the listing photos.",
    },
    {
      icon: ClipboardList,
      title: "Coordination-oriented workflow",
      description:
        "We align photo sets and notes with what loan teams and engineers typically need next.",
    },
    {
      icon: FileCheck,
      title: "Familiarity with lender and escrow timelines",
      description:
        "Deadlines and contingency language get discussed up front — fewer Friday-afternoon scrambles.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description:
        "Local soil and settlement patterns inform how we explain supports to out-of-area reviewers.",
    },
  ],
  nearbySectionHeading: "Foundation Certifications Near Temecula",
  nearbySectionLead:
    "Temecula certification inspections frequently align with Murrieta, Wildomar, Menifee, and Winchester routing.",
  nearbyCities: [
    { label: "Murrieta", href: fcPath("murrieta-ca") },
    { label: "Wildomar", href: fcPath("wildomar-ca") },
    { label: "Menifee", href: fcPath("menifee-ca") },
    { label: "Winchester", href: fcPath("winchester-ca") },
  ],
  faqSectionHeading: "Temecula Foundation Certification FAQs",
  faqs: [
    {
      question: "What is a mobile home foundation certification?",
      answer:
        "A structured package showing your manufactured home’s foundation meets the criteria your lender or program requires — usually built from crawl inspection evidence and coordinated engineering when mandated.",
    },
    {
      question: "When is a foundation certification required?",
      answer:
        "Typically when financing or escrow demands verified foundation compliance before close — common on purchases and refinances involving manufactured homes.",
    },
    {
      question: "Do FHA or VA loans require certifications?",
      answer:
        "They usually require documented compliant foundations per HUD-related guidance. We tailor crawl documentation to the forms and questions your lender provides.",
    },
    {
      question: "Do you inspect underneath the Temecula home?",
      answer:
        "Yes — we document pads, piers, visible anchorage, and structural concerns from beneath the floor system.",
    },
    {
      question: "Do you coordinate Temecula with Murrieta, Wildomar, Menifee, and Winchester?",
      answer:
        "Often — mention escrow dates and crawl access constraints when booking so regional stops stay realistic.",
    },
  ],
  finalCtaHeadline: "Schedule Foundation Certification Support in Temecula, CA",
  finalCtaSupporting:
    "Need lender-ready foundation documentation in Temecula? Call All Around Mobile Home Services.",
});

export const foundationCertificationsMenifeeCa = createFoundationCertificationsCityPage({
  cityName: "Menifee",
  state: "CA",
  citySlug: "menifee-ca",
  headline: "Foundation Certifications in Menifee, CA",
  metaTitle: "Foundation Certifications in Menifee, CA | All Around Mobile Home Services",
  metaDescription:
    "Menifee HUD foundation certifications and FHA/VA support: manufactured home crawl inspections, compliance notes, and escrow coordination from All Around Mobile Home Services.",
  heroSupporting:
    "Menifee blends mature manufactured home communities with newer sales. Foundation certifications should move with the same discipline as any other contingency — we inspect supports, organize lender requests, and translate crawl findings into financing-friendly language.",
  heroCaption: "Foundation compliance reviews for Menifee manufactured homes.",
  localIntroHeading: "Mobile Home Foundation Certifications Near Menifee",
  localIntroParagraphs: [
    "Park and private-lot deals both run into underwriting checklists — photos from three angles, pier spacing narratives, anchor evidence. When supports are tired, rushing certification without repair sequencing can cost more in extension fees than fixing the stack first.",
    "We approach Menifee work as documentation plus judgment: what passes review, what needs engineer input, and what repair scope protects your close. We may share weekly rhythm with Murrieta, Perris, Sun City, or Lake Elsinore — your file remains grounded in this crawl.",
  ],
  serviceSummary:
    "Community rules sometimes add paperwork layers — we keep photos and notes tidy for HOA, lender, and escrow alike.",
  whyChooseHeading: "Why Menifee Clients Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home structural experience",
      description:
        "Common Menifee pier layouts and aging pads are familiar certification territory.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description: "Reviewers get evidence that maps to real supports — not generic boilerplate.",
    },
    {
      icon: ClipboardList,
      title: "Coordination-oriented workflow",
      description:
        "Engineering introductions and repair quotes line up with what underwriting already asked for.",
    },
    {
      icon: FileCheck,
      title: "Familiarity with lender and escrow timelines",
      description:
        "We respect contingency clocks and communicate realistically about return visits.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description:
        "We explain inland settlement and moisture context for reviewers unfamiliar with local lots.",
    },
  ],
  nearbySectionHeading: "Foundation Certifications Near Menifee",
  nearbySectionLead:
    "Menifee certification routes frequently include Murrieta, Perris, Sun City, and Lake Elsinore on the same planning loops.",
  nearbyCities: [
    { label: "Murrieta", href: fcPath("murrieta-ca") },
    { label: "Perris", href: fcPath("perris-ca") },
    { label: "Sun City", href: fcPath("sun-city-ca") },
    { label: "Lake Elsinore", href: fcPath("lake-elsinore-ca") },
  ],
  faqSectionHeading: "Menifee Foundation Certification FAQs",
  faqs: [
    {
      question: "What is a mobile home foundation certification?",
      answer:
        "Documentation demonstrating your manufactured home foundation meets lender or program standards — built from inspection evidence and coordinated professional input when required.",
    },
    {
      question: "When is a foundation certification required?",
      answer:
        "When your financing or escrow team needs verified foundation compliance before releasing funds or closing — common on manufactured home sales and refinances.",
    },
    {
      question: "Do FHA or VA loans require certifications?",
      answer:
        "They typically require compliant, documented foundations under HUD-related rules. We align our crawl work with the checklist your loan officer shares.",
    },
    {
      question: "Do you inspect underneath the Menifee home?",
      answer:
        "Yes — supports, spacing, pads, and visible anchorage are reviewed in the crawlspace.",
    },
    {
      question: "Do you schedule Menifee with Murrieta, Perris, Sun City, and Lake Elsinore?",
      answer:
        "Regularly — call with escrow milestones and crawl hatch access so we can align regional appointments sensibly.",
    },
  ],
  finalCtaHeadline: "Schedule Foundation Certification Support in Menifee, CA",
  finalCtaSupporting:
    "Underwriting asking for foundation proof? Book All Around Mobile Home Services in Menifee.",
});

export const foundationCertificationsWildomarCa = createFoundationCertificationsCityPage({
  cityName: "Wildomar",
  state: "CA",
  citySlug: "wildomar-ca",
  headline: "Foundation Certifications in Wildomar, CA",
  metaTitle: "Foundation Certifications in Wildomar, CA | All Around Mobile Home Services",
  metaDescription:
    "Wildomar manufactured home foundation certifications: crawl inspections, HUD/FHA/VA documentation help, and escrow-aware support from All Around Mobile Home Services.",
  heroSupporting:
    "Wildomar manufactured homes on larger or wind-exposed lots still face the same lender documentation bars. We crawl first, photograph supports honestly, and help you sequence repairs before certification deadlines tighten.",
  heroCaption: "Certification-focused foundation inspections in Wildomar.",
  localIntroHeading: "Mobile Home Foundation Certifications Near Wildomar",
  localIntroParagraphs: [
    "Rural-leaning parcels sometimes mean supports were serviced less often — then a sale triggers a deep compliance review. FHA and VA buyers need clarity under the chassis, not a shrug about ‘how mobiles are.’",
    "We document conditions with financing in mind: what satisfies typical review, what triggers engineering, and what repair scope is unavoidable. Crews may also serve Murrieta, Temecula, Lake Elsinore, or Menifee — your Wildomar crawl data still drives the certification path.",
  ],
  serviceSummary:
    "Wind and drainage stories matter to reviewers — we connect site context to pier evidence in writing.",
  whyChooseHeading: "Why Wildomar Clients Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home structural experience",
      description: "We inspect manufactured supports where community and rural sitework meet.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description: "Photo sets and measurements come from beneath the home — reviewer-ready.",
    },
    {
      icon: ClipboardList,
      title: "Coordination-oriented workflow",
      description:
        "Engineering and repair steps are sequenced so underwriting does not loop endlessly.",
    },
    {
      icon: FileCheck,
      title: "Familiarity with lender and escrow timelines",
      description: "We talk honestly about how many days fixes may need before re-inspection.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description: "We translate local crawl realities for distant loan processors clearly.",
    },
  ],
  nearbySectionHeading: "Foundation Certifications Near Wildomar",
  nearbySectionLead:
    "Wildomar certification jobs often batch with Murrieta, Temecula, Lake Elsinore, and Menifee when access aligns.",
  nearbyCities: [
    { label: "Murrieta", href: fcPath("murrieta-ca") },
    { label: "Temecula", href: fcPath("temecula-ca") },
    { label: "Lake Elsinore", href: fcPath("lake-elsinore-ca") },
    { label: "Menifee", href: fcPath("menifee-ca") },
  ],
  faqSectionHeading: "Wildomar Foundation Certification FAQs",
  faqs: [
    {
      question: "What is a mobile home foundation certification?",
      answer:
        "A lender-oriented package showing manufactured home supports meet required standards — grounded in crawl inspection documentation and professional coordination as needed.",
    },
    {
      question: "When is a foundation certification required?",
      answer:
        "Whenever financing or escrow demands proof of compliant foundations before close — often on resale or refinance of manufactured homes.",
    },
    {
      question: "Do FHA or VA loans require certifications?",
      answer:
        "Typically yes for documented compliant foundations per HUD-related expectations. We follow your lender’s stated checklist.",
    },
    {
      question: "Do you inspect underneath the Wildomar home?",
      answer:
        "Yes — pier lines, pads, anchors, and visible issues are documented from the crawlspace.",
    },
    {
      question: "Do you schedule Wildomar with Murrieta, Temecula, Lake Elsinore, and Menifee?",
      answer:
        "Often — share gate, pet, and side-yard access notes so regional routing stays efficient.",
    },
  ],
  finalCtaHeadline: "Schedule Foundation Certification Support in Wildomar, CA",
  finalCtaSupporting:
    "Sale pending and lender requests piling up? Call All Around Mobile Home Services in Wildomar.",
});

export const foundationCertificationsLakeElsinoreCa = createFoundationCertificationsCityPage({
  cityName: "Lake Elsinore",
  state: "CA",
  citySlug: "lake-elsinore-ca",
  headline: "Foundation Certifications in Lake Elsinore, CA",
  metaTitle: "Foundation Certifications in Lake Elsinore, CA | All Around Mobile Home Services",
  metaDescription:
    "Lake Elsinore manufactured home foundation certifications: hillside crawl reviews, HUD/FHA/VA documentation, engineering coordination from All Around Mobile Home Services.",
  heroSupporting:
    "Graded lots near the lake concentrate bearing and drainage stories lenders want spelled out. We inspect manufactured home foundations with certification packages in mind — clear photos, compliance language, and repair flags that protect escrow momentum.",
  heroCaption: "Foundation certification prep for Lake Elsinore manufactured homes.",
  localIntroHeading: "Mobile Home Foundation Certifications Near Lake Elsinore",
  localIntroParagraphs: [
    "View homes can show eccentric loading that paperwork from twenty years ago never mentioned. FHA and VA reviewers ask for current crawl evidence — not old skirting photos — especially when supports sit on slopes or soft perimeter soils.",
    "We document asymmetry and anchor visibility honestly, then outline what engineering may need if blocking or pads are marginal. Wildomar, Murrieta, Canyon Lake, and Perris may share scheduling bandwidth — your certification narrative stays tied to this property’s crawl.",
  ],
  serviceSummary:
    "Slope lots often need extra pier and pad narrative — we give lenders the structural story in organized form.",
  whyChooseHeading: "Why Lake Elsinore Clients Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home structural experience",
      description:
        "Hillside manufactured homes and reviewer questions are familiar combined territory.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description: "We show what slopes mean under the chassis — not just pretty elevation shots.",
    },
    {
      icon: ClipboardList,
      title: "Coordination-oriented workflow",
      description: "Engineering handoffs include the site context reviewers expect on graded lots.",
    },
    {
      icon: FileCheck,
      title: "Familiarity with lender and escrow timelines",
      description: "We factor re-inspection and repair curing into realistic close planning.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description:
        "Moisture and soil behavior near the lake inform how we explain supports professionally.",
    },
  ],
  nearbySectionHeading: "Foundation Certifications Near Lake Elsinore",
  nearbySectionLead:
    "Lake Elsinore certification visits commonly coordinate with Wildomar, Murrieta, Canyon Lake, and Perris routing.",
  nearbyCities: [
    { label: "Wildomar", href: fcPath("wildomar-ca") },
    { label: "Murrieta", href: fcPath("murrieta-ca") },
    { label: "Canyon Lake", href: fcPath("canyon-lake-ca") },
    { label: "Perris", href: fcPath("perris-ca") },
  ],
  faqSectionHeading: "Lake Elsinore Foundation Certification FAQs",
  faqs: [
    {
      question: "What is a mobile home foundation certification?",
      answer:
        "Professional documentation that your manufactured home foundation meets lender or program standards — usually after a crawlspace inspection and any required engineering sign-off.",
    },
    {
      question: "When is a foundation certification required?",
      answer:
        "When financing or escrow requires verified foundation compliance before funding — frequent on purchases involving manufactured homes.",
    },
    {
      question: "Do FHA or VA loans require certifications?",
      answer:
        "They generally require compliant foundations documented to HUD-related criteria. We mirror the requests your loan team forwards.",
    },
    {
      question: "Do you inspect underneath the Lake Elsinore home?",
      answer: "Yes — supports on slopes get measured and photographed for certification reviewers.",
    },
    {
      question: "Do you align Lake Elsinore with Wildomar, Murrieta, Canyon Lake, and Perris?",
      answer:
        "Yes — note steep driveways or gate codes when booking for safer regional scheduling.",
    },
  ],
  finalCtaHeadline: "Schedule Foundation Certification Support in Lake Elsinore, CA",
  finalCtaSupporting:
    "Escrow waiting on foundation proof? Book All Around Mobile Home Services in Lake Elsinore.",
});

export const foundationCertificationsHemetCa = createFoundationCertificationsCityPage({
  cityName: "Hemet",
  state: "CA",
  citySlug: "hemet-ca",
  headline: "Foundation Certifications in Hemet, CA",
  metaTitle: "Foundation Certifications in Hemet, CA | All Around Mobile Home Services",
  metaDescription:
    "Hemet manufactured home foundation certifications: valley crawl inspections, FHA/VA documentation support, lender-ready reporting from All Around Mobile Home Services.",
  heroSupporting:
    "San Jacinto Valley heat ages caps and wood posts while buyers still need fresh certification evidence. We crawl manufactured homes in Hemet with underwriting clarity — what passes, what fails review, and how repairs fit escrow timing.",
  heroCaption: "HUD-aligned foundation documentation support in Hemet.",
  localIntroHeading: "Mobile Home Foundation Certifications Near Hemet",
  localIntroParagraphs: [
    "Older manufactured homes may carry informal repair history — lenders want dated photos and structured notes instead. FHA and VA paths reward organized packages: pier rows, anchor visibility, pad condition, marriage-line context.",
    "We sequence certification prep so you are not paying expedite fees for avoidable misses. Menifee, Sun City, Winchester, and Perris sometimes share calendar windows — your Hemet inspection still stands as its own documentation set.",
  ],
  serviceSummary:
    "Valley transactions often need patient explanation of heat-aged materials to remote reviewers — we provide that narrative professionally.",
  whyChooseHeading: "Why Hemet Clients Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home structural experience",
      description: "Valley parks and larger lots both get certification-focused crawl discipline.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description: "We document supports lenders can recognize without guessing from the street.",
    },
    {
      icon: ClipboardList,
      title: "Coordination-oriented workflow",
      description: "Repair lists map to certification gaps — not generic contractor quotes.",
    },
    {
      icon: FileCheck,
      title: "Familiarity with lender and escrow timelines",
      description:
        "We communicate when re-crawl or engineer updates realistically land on the calendar.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description: "We bridge inland conditions with financing expectations calmly and clearly.",
    },
  ],
  nearbySectionHeading: "Foundation Certifications Near Hemet",
  nearbySectionLead:
    "Hemet certification inspections frequently coordinate with Menifee, Sun City, Winchester, and Perris valley routing.",
  nearbyCities: [
    { label: "Menifee", href: fcPath("menifee-ca") },
    { label: "Sun City", href: fcPath("sun-city-ca") },
    { label: "Winchester", href: fcPath("winchester-ca") },
    { label: "Perris", href: fcPath("perris-ca") },
  ],
  faqSectionHeading: "Hemet Foundation Certification FAQs",
  faqs: [
    {
      question: "What is a mobile home foundation certification?",
      answer:
        "A financing-ready documentation path showing manufactured home supports meet program standards — typically built from crawl inspection evidence plus engineering when required.",
    },
    {
      question: "When is a foundation certification required?",
      answer:
        "When lenders or escrow need verified foundation compliance before loan approval or closing — common on manufactured home sales.",
    },
    {
      question: "Do FHA or VA loans require certifications?",
      answer:
        "Usually they require compliant, well-documented foundations aligned with HUD-related guidance. We follow your officer’s forms.",
    },
    {
      question: "Do you inspect underneath the Hemet home?",
      answer:
        "Yes — wood posts at grade, caps, pads, and anchors are part of certification photography.",
    },
    {
      question: "Do you link Hemet appointments with Menifee, Sun City, Winchester, and Perris?",
      answer:
        "Yes — share escrow dates and crawl access when booking for practical valley scheduling.",
    },
  ],
  finalCtaHeadline: "Schedule Foundation Certification Support in Hemet, CA",
  finalCtaSupporting:
    "Need structured foundation documentation in Hemet? Call All Around Mobile Home Services.",
});

export const foundationCertificationsSunCityCa = createFoundationCertificationsCityPage({
  cityName: "Sun City",
  state: "CA",
  citySlug: "sun-city-ca",
  headline: "Foundation Certifications in Sun City, CA",
  metaTitle: "Foundation Certifications in Sun City, CA | All Around Mobile Home Services",
  metaDescription:
    "Sun City manufactured home foundation certifications: calm crawl inspections, HUD/FHA/VA packages, HOA-aware documentation from All Around Mobile Home Services.",
  heroSupporting:
    "Sun City residents deserve certification support that is patient and organized — especially when adult children help coordinate financing. We inspect beneath manufactured homes, assemble lender-friendly documentation, and explain next steps without pressure.",
  heroCaption: "Escrow-aware foundation certification visits in Sun City.",
  localIntroHeading: "Mobile Home Foundation Certifications Near Sun City",
  localIntroParagraphs: [
    "Active-adult communities still see full FHA and VA checklists — supports must be visible, measurable, and consistent with program language. Older homes may need minor repairs before an engineer will sign — sequencing matters for calm closes.",
    "We keep paperwork tidy for lenders and families reviewing files remotely. Menifee, Hemet, Perris, or Murrieta may fall on shared weeks — your Sun City crawl remains the certification anchor.",
  ],
  serviceSummary:
    "HOA gate rules and parking get confirmed up front so inspection day stays predictable for escrow.",
  whyChooseHeading: "Why Sun City Clients Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home structural experience",
      description:
        "We respect community access rules while still delivering thorough crawl documentation.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description: "Photos and notes are organized for loan teams and family reviewers alike.",
    },
    {
      icon: ClipboardList,
      title: "Coordination-oriented workflow",
      description: "Engineering and repairs slot into timelines with clear written milestones.",
    },
    {
      icon: FileCheck,
      title: "Familiarity with lender and escrow timelines",
      description: "We speak plainly about contingency breathing room when fixes are needed.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description: "Certification language stays accessible — not buried in jargon.",
    },
  ],
  nearbySectionHeading: "Foundation Certifications Near Sun City",
  nearbySectionLead:
    "Sun City certification work often aligns with Menifee, Hemet, Perris, and Murrieta appointment planning.",
  nearbyCities: [
    { label: "Menifee", href: fcPath("menifee-ca") },
    { label: "Hemet", href: fcPath("hemet-ca") },
    { label: "Perris", href: fcPath("perris-ca") },
    { label: "Murrieta", href: fcPath("murrieta-ca") },
  ],
  faqSectionHeading: "Sun City Foundation Certification FAQs",
  faqs: [
    {
      question: "What is a mobile home foundation certification?",
      answer:
        "Documentation demonstrating manufactured home foundations meet lender or HUD-related program expectations — built from inspection evidence and coordinated professionals as required.",
    },
    {
      question: "When is a foundation certification required?",
      answer:
        "Whenever financing or escrow needs verified compliance before closing — typical for manufactured home purchases and some refinances.",
    },
    {
      question: "Do FHA or VA loans require certifications?",
      answer:
        "They generally need compliant, documented foundations. We align deliverables with the forms your lender sends.",
    },
    {
      question: "Do you inspect underneath the Sun City home?",
      answer:
        "Yes — modest crawl heights still get full support and anchor documentation for reviewers.",
    },
    {
      question: "Do you batch Sun City with Menifee, Hemet, Perris, and Murrieta?",
      answer: "Often — call with HOA parking or escort rules so regional stops stay smooth.",
    },
  ],
  finalCtaHeadline: "Schedule Foundation Certification Support in Sun City, CA",
  finalCtaSupporting:
    "Want organized certification help without the rush pitch? Book All Around Mobile Home Services in Sun City.",
});

export const foundationCertificationsPerrisCa = createFoundationCertificationsCityPage({
  cityName: "Perris",
  state: "CA",
  citySlug: "perris-ca",
  headline: "Foundation Certifications in Perris, CA",
  metaTitle: "Foundation Certifications in Perris, CA | All Around Mobile Home Services",
  metaDescription:
    "Perris manufactured home foundation certifications: I-215 corridor crawl inspections, FHA/VA documentation, engineering coordination from All Around Mobile Home Services.",
  heroSupporting:
    "High-desert financing still demands diligent foundation proof. We inspect Perris manufactured homes beneath the floor, document supports for HUD-aligned reviews, and coordinate engineering when underwriting draws a hard line.",
  heroCaption: "Lender-ready manufactured home foundation reviews in Perris.",
  localIntroHeading: "Mobile Home Foundation Certifications Near Perris",
  localIntroParagraphs: [
    "Storm seasons can change how soil behaves under pads — reviewers want current crawl shots, not last decade’s assumption. FHA and VA buyers need consistency between photos, pier counts, and anchor evidence.",
    "We treat certification as a managed checklist: crawl, gaps, repairs, re-documentation. Menifee, Lake Elsinore, Sun City, and Hemet may share routing — your Perris file is built from this home’s under-floor reality.",
  ],
  serviceSummary:
    "Gravel pad perimeters and rail-adjacent vibration sometimes prompt extra lender questions — we answer with evidence, not anecdotes.",
  whyChooseHeading: "Why Perris Clients Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home structural experience",
      description:
        "Corridor lots and rural edges both get inspection depth suited to certification.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description: "Reviewer questions map back to dated crawl photos and measurements.",
    },
    {
      icon: ClipboardList,
      title: "Coordination-oriented workflow",
      description: "Engineers receive organized site notes instead of frantic phone tags.",
    },
    {
      icon: FileCheck,
      title: "Familiarity with lender and escrow timelines",
      description: "We help you see repair windows before contingencies become emergencies.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description: "We translate soil and support realities for distant underwriting desks.",
    },
  ],
  nearbySectionHeading: "Foundation Certifications Near Perris",
  nearbySectionLead:
    "Perris certification visits often coordinate with Menifee, Lake Elsinore, Sun City, and Hemet scheduling loops.",
  nearbyCities: [
    { label: "Menifee", href: fcPath("menifee-ca") },
    { label: "Lake Elsinore", href: fcPath("lake-elsinore-ca") },
    { label: "Sun City", href: fcPath("sun-city-ca") },
    { label: "Hemet", href: fcPath("hemet-ca") },
  ],
  faqSectionHeading: "Perris Foundation Certification FAQs",
  faqs: [
    {
      question: "What is a mobile home foundation certification?",
      answer:
        "A structured demonstration that your manufactured home foundation satisfies lender or program standards — usually including crawl inspection documentation and engineering if mandated.",
    },
    {
      question: "When is a foundation certification required?",
      answer:
        "During transactions where financing or escrow demands verified foundation compliance before funding — common on manufactured home deals.",
    },
    {
      question: "Do FHA or VA loans require certifications?",
      answer:
        "Typically yes for documented compliant foundations under HUD-related expectations. We follow your lender’s checklist precisely.",
    },
    {
      question: "Do you inspect underneath the Perris home?",
      answer: "Yes — pads, stacks, anchors, and structural notes are captured beneath the chassis.",
    },
    {
      question: "Do you schedule Perris with Menifee, Lake Elsinore, Sun City, and Hemet?",
      answer:
        "Regularly — share escrow deadlines and side-yard access for realistic regional booking.",
    },
  ],
  finalCtaHeadline: "Schedule Foundation Certification Support in Perris, CA",
  finalCtaSupporting:
    "Underwriter requesting foundation detail? Call All Around Mobile Home Services in Perris.",
});

export const foundationCertificationsCanyonLakeCa = createFoundationCertificationsCityPage({
  cityName: "Canyon Lake",
  state: "CA",
  citySlug: "canyon-lake-ca",
  headline: "Foundation Certifications in Canyon Lake, CA",
  metaTitle: "Foundation Certifications in Canyon Lake, CA | All Around Mobile Home Services",
  metaDescription:
    "Canyon Lake manufactured home foundation certifications: gated-community crawl reviews, FHA/VA documentation, engineered coordination from All Around Mobile Home Services.",
  heroSupporting:
    "Lake-community access and sloped lots should not mean rushed certification photos. We inspect manufactured home foundations with lender discipline — organized shots, compliance language, and clear repair flags if escrow needs a path forward.",
  heroCaption: "Foundation certification inspections for Canyon Lake manufactured homes.",
  localIntroHeading: "Mobile Home Foundation Certifications Near Canyon Lake",
  localIntroParagraphs: [
    "HOA gates and steep approaches make scheduling discipline important — so does underwriting patience. FHA and VA reviewers still want full pier and anchor visibility regardless of hillside crawl awkwardness.",
    "We plan re-inspection needs up front when repairs are likely. Lake Elsinore, Menifee, Wildomar, and Perris may share crew weeks — your Canyon Lake certification package reflects only this property’s crawl findings.",
  ],
  serviceSummary:
    "Slope and moisture context often belong in certification narratives — we document both professionally for reviewers.",
  whyChooseHeading: "Why Canyon Lake Clients Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home structural experience",
      description: "Tight crawls on view lots are familiar certification environments for us.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description: "We capture supports reviewers expect — even when access takes extra setup.",
    },
    {
      icon: ClipboardList,
      title: "Coordination-oriented workflow",
      description:
        "Gate codes, escort rules, and engineer visits get tracked so nothing stalls unnecessarily.",
    },
    {
      icon: FileCheck,
      title: "Familiarity with lender and escrow timelines",
      description: "We align crawl dates with contingency language you are already under.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description: "We explain lake-adjacent moisture behavior plainly for out-of-area loan teams.",
    },
  ],
  nearbySectionHeading: "Foundation Certifications Near Canyon Lake",
  nearbySectionLead:
    "Canyon Lake certification appointments often ride with Lake Elsinore, Menifee, Wildomar, and Perris when HOA access is preset.",
  nearbyCities: [
    { label: "Lake Elsinore", href: fcPath("lake-elsinore-ca") },
    { label: "Menifee", href: fcPath("menifee-ca") },
    { label: "Wildomar", href: fcPath("wildomar-ca") },
    { label: "Perris", href: fcPath("perris-ca") },
  ],
  faqSectionHeading: "Canyon Lake Foundation Certification FAQs",
  faqs: [
    {
      question: "What is a mobile home foundation certification?",
      answer:
        "Financing-grade documentation that your manufactured home foundation meets required standards — from crawl inspection evidence through engineering coordination if needed.",
    },
    {
      question: "When is a foundation certification required?",
      answer:
        "When lenders or escrow require proof of foundation compliance before loan funding or close — frequent on manufactured home resales.",
    },
    {
      question: "Do FHA or VA loans require certifications?",
      answer:
        "Generally they require compliant foundations with HUD-related documentation. We mirror your lender’s request list.",
    },
    {
      question: "Do you inspect underneath the Canyon Lake home?",
      answer:
        "Yes — supports on slopes receive the same structured photography underwriting expects.",
    },
    {
      question: "Do you coordinate Lake Elsinore, Menifee, Wildomar, and Perris for Canyon Lake?",
      answer:
        "Often — share visitor policies early so crews can batch regional certification stops without gate delays.",
    },
  ],
  finalCtaHeadline: "Schedule Foundation Certification Support in Canyon Lake, CA",
  finalCtaSupporting:
    "Gated community and lender deadlines? Book All Around Mobile Home Services in Canyon Lake.",
});

export const foundationCertificationsWinchesterCa = createFoundationCertificationsCityPage({
  cityName: "Winchester",
  state: "CA",
  citySlug: "winchester-ca",
  headline: "Foundation Certifications in Winchester, CA",
  metaTitle: "Foundation Certifications in Winchester, CA | All Around Mobile Home Services",
  metaDescription:
    "Winchester manufactured home foundation certifications: rural-lot crawl inspections, FHA/VA packages, documentation tied to Temecula, Hemet, Menifee, and Murrieta routing.",
  heroSupporting:
    "Spread-out lots still face the same lender documentation bar. We crawl Winchester manufactured homes, assemble certification-ready notes and photos, and help you line up engineering when financing demands formal sign-off.",
  heroCaption: "Rural manufactured home foundation certification support in Winchester.",
  localIntroHeading: "Mobile Home Foundation Certifications Near Winchester",
  localIntroParagraphs: [
    "Long driveways and offset crawl hatches can delay certification if access is not planned — we confirm logistics before escrow days burn. FHA and VA buyers need the same support evidence as tighter suburban lots.",
    "We document aging pier schedules honestly and sequence repairs so re-inspection does not ambush your close. Temecula, Hemet, Menifee, and Murrieta corridor routing can align with Winchester — your certification evidence still comes from this crawl alone.",
  ],
  serviceSummary:
    "Rural parcels may need staging notes for engineers — we communicate site realities clearly in writing.",
  whyChooseHeading: "Why Winchester Clients Choose All Around Mobile Home Services",
  whyChooseItems: [
    {
      icon: MapPin,
      title: "Manufactured home structural experience",
      description:
        "Large-lot manufactured homes and certification paperwork are familiar paired work.",
    },
    {
      icon: Eye,
      title: "Crawlspace-first inspection process",
      description: "We photograph supports lenders recognize — with gate and access context noted.",
    },
    {
      icon: ClipboardList,
      title: "Coordination-oriented workflow",
      description: "Repair and engineer steps stay mapped to underwriting feedback loops.",
    },
    {
      icon: FileCheck,
      title: "Familiarity with lender and escrow timelines",
      description: "We set expectations for return visits before contingencies narrow.",
    },
    {
      icon: MessagesSquare,
      title: "Southern California manufactured home expertise",
      description: "We bridge rural site conditions with financing requirements professionally.",
    },
  ],
  nearbySectionHeading: "Foundation Certifications Near Winchester",
  nearbySectionLead:
    "Winchester certification inspections often bundle with Temecula, Hemet, Menifee, and Murrieta along corridor routes.",
  nearbyCities: [
    { label: "Temecula", href: fcPath("temecula-ca") },
    { label: "Hemet", href: fcPath("hemet-ca") },
    { label: "Menifee", href: fcPath("menifee-ca") },
    { label: "Murrieta", href: fcPath("murrieta-ca") },
  ],
  faqSectionHeading: "Winchester Foundation Certification FAQs",
  faqs: [
    {
      question: "What is a mobile home foundation certification?",
      answer:
        "A lender-ready record showing manufactured home supports meet program standards — built from crawl inspection documentation and engineer involvement when required.",
    },
    {
      question: "When is a foundation certification required?",
      answer:
        "When financing or escrow demands verified compliant foundations before approving or closing your loan — typical for manufactured homes.",
    },
    {
      question: "Do FHA or VA loans require certifications?",
      answer:
        "Usually they require documented compliant foundations aligned with HUD-related rules. We follow your loan officer’s package.",
    },
    {
      question: "Do you inspect underneath the Winchester home?",
      answer:
        "Yes — rural access gets planned so the crawl documentation is complete, not partial.",
    },
    {
      question:
        "Do you travel the 79 corridor with Temecula, Hemet, Menifee, and Murrieta for certifications?",
      answer:
        "Yes — Winchester jobs commonly bundle with those cities. Share road access, gates, and pets when you book.",
    },
  ],
  finalCtaHeadline: "Schedule Foundation Certification Support in Winchester, CA",
  finalCtaSupporting:
    "Rural lot and lender checklist growing? Book All Around Mobile Home Services in Winchester.",
});

/** All registered Foundation Certifications city pages (extend when adding cities). */
export const foundationCertificationsCityPages: CityServicePageConfig[] = [
  foundationCertificationsMurrietaCa,
  foundationCertificationsTemeculaCa,
  foundationCertificationsMenifeeCa,
  foundationCertificationsWildomarCa,
  foundationCertificationsLakeElsinoreCa,
  foundationCertificationsHemetCa,
  foundationCertificationsSunCityCa,
  foundationCertificationsPerrisCa,
  foundationCertificationsCanyonLakeCa,
  foundationCertificationsWinchesterCa,
];
