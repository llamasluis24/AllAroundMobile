import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Camera,
  CheckCircle2,
  ClipboardList,
  CloudRain,
  Droplets,
  Eye,
  FileCheck,
  Home,
  LayoutGrid,
  Layers,
  Phone,
  Ruler,
  ScanSearch,
  ShieldCheck,
  TriangleAlert,
  TrendingUp,
  Wind,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PHONE, PHONE_HREF } from "@/components/site/Header";
import { ServiceAreasSection } from "@/components/seo/ServiceAreasSection";
import { absoluteUrl } from "@/lib/siteOrigin";
import imgHero from "@/assets/hero-inspection.jpg";
import imgWhyDiagram from "@/assets/work-underhome.jpg";
import imgProblems from "@/assets/vapor-common-crawlspace-problems.png";
import imgAfterInspect from "@/assets/vapor-gallery-install-01.png";

export const Route = createFileRoute("/services/pre-purchase-inspections")({
  head: () => ({
    meta: [
      {
        title:
          "Manufactured Home Pre-Purchase Inspections in Southern California | All Around Mobile Home Services",
      },
      {
        name: "description",
        content:
          "Professional pre-purchase inspections for manufactured homes: crawlspace, supports, moisture, leveling, skirting, and roof indicators — photo-backed findings for buyers across Southern California.",
      },
      { property: "og:title", content: "Manufactured Home Pre-Purchase Inspections" },
      {
        property: "og:description",
        content:
          "Buy with confidence. Under-home and structural inspection experience for mobile home buyers — clear documentation before you close.",
      },
      { property: "og:image", content: "/src/assets/hero-inspection.jpg" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/services/pre-purchase-inspections") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Manufactured Home Pre-Purchase Inspection",
          provider: {
            "@type": "LocalBusiness",
            name: "All Around Mobile Home Services",
            telephone: PHONE,
            areaServed: [
              "Riverside County",
              "Murrieta",
              "Temecula",
              "San Diego County",
              "Ventura County",
              "Orange County",
              "Inland Empire",
            ],
          },
          areaServed: "Southern California",
          description:
            "Pre-purchase inspections for manufactured homes including crawlspace, structural supports, moisture, and documentation for buyers.",
        }),
      },
    ],
  }),
  component: PrePurchaseInspectionsPage,
});

function PrePurchaseInspectionsPage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <WhyPrePurchaseMatters />
      <WhatWeInspect />
      <UnderHomeInspectionFocus />
      <InspectionReporting />
      <WhoThisIsFor />
      <Benefits />
      <FAQ />
      <ServiceAreasSection serviceSlug="pre-purchase-inspections" />
      <FinalCTA />
    </>
  );
}

function Hero() {
  return (
    <section className="border-b border-border bg-gradient-to-br from-card via-background to-muted/50">
      <div className="container mx-auto px-4 py-14 md:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-12 xl:gap-16">
          <div className="min-w-0 max-w-xl lg:max-w-none">
            <nav aria-label="Breadcrumb" className="text-xs font-medium text-muted-foreground">
              <Link to="/services" className="transition-colors hover:text-primary">
                Services
              </Link>
              <span className="mx-2 text-border" aria-hidden>
                /
              </span>
              <span className="text-foreground/80">Pre-purchase inspections</span>
            </nav>

            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              Buy with confidence
            </span>

            <h1 className="mt-5 font-display text-4xl font-bold uppercase leading-[1.06] tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Manufactured Home Pre-Purchase Inspections
            </h1>

            <p className="mt-5 max-w-2xl text-lg text-muted-foreground md:text-xl">
              A walk-through only shows part of the story. We focus heavily on what is underneath —
              where moisture, supports, leveling, and hidden wear often show up first — so you can
              understand real condition before you finalize a purchase.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                asChild
                size="lg"
                className="h-14 px-8 text-base font-bold uppercase tracking-wide shadow-[var(--shadow-elegant)]"
              >
                <Link to="/contact">
                  Schedule Inspection <ArrowRight className="ml-1 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-14 border-border bg-card px-8 text-base font-bold uppercase tracking-wide"
              >
                <a href={PHONE_HREF}>
                  <Phone className="mr-1 h-5 w-5" /> Call Now
                </a>
              </Button>
            </div>
          </div>

          <div className="min-w-0 lg:justify-self-end">
            <figure className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[var(--shadow-soft)] ring-1 ring-primary/5">
              <img
                src={imgHero}
                alt="Inspector with flashlight evaluating the underside of a manufactured home"
                className="h-full w-full object-cover"
                width={1200}
                height={900}
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
              <figcaption className="border-t border-border/70 bg-card px-5 py-3 text-xs text-muted-foreground">
                On-site crawlspace and under-home review — documented so you can decide with
                clarity.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const items: { icon: LucideIcon; title: string; desc: string }[] = [
    {
      icon: ScanSearch,
      title: "Under-home focus",
      desc: "Crawlspace-first mindset for manufactured homes.",
    },
    {
      icon: ClipboardList,
      title: "Documented findings",
      desc: "Clear notes and photos you can share with your agent.",
    },
    {
      icon: ShieldCheck,
      title: "Experienced team",
      desc: "We know how piers, pads, and belly systems behave.",
    },
    {
      icon: BadgeCheck,
      title: "Southern California",
      desc: "Buyers and agents across the region we serve.",
    },
  ];

  return (
    <section className="border-b border-border bg-card">
      <div className="container mx-auto grid gap-3 px-4 py-8 md:grid-cols-2 md:gap-4 lg:grid-cols-4">
        {items.map((it) => (
          <div
            key={it.title}
            className="flex items-start gap-3 rounded-xl border border-border/70 bg-background p-5"
          >
            <div className="rounded-lg border border-primary/15 bg-primary/5 p-2 text-primary">
              <it.icon className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="font-display text-sm font-bold uppercase tracking-wide">{it.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{it.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function WhyPrePurchaseMatters() {
  const bullets = [
    "Helps identify hidden structural concerns",
    "Reveals moisture and crawlspace issues",
    "Checks support systems and leveling indicators",
    "Helps avoid unexpected repair costs after closing",
    "Provides documentation before purchase",
    "Supports informed decision-making with your agent",
  ];

  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-2 lg:items-start lg:gap-12">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            Buyer education
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Why Pre-Purchase Inspections Matter
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Many manufactured home issues start where buyers rarely look — beneath the floor.
            Moisture, support movement, soft spots, and skirting gaps may not show up in a casual
            tour, but they can affect comfort, safety, and budget after you own the home.
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            An inspection does not guarantee a perfect home; it gives you a clearer picture of what
            you are buying so you can plan, negotiate, or walk away with confidence.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {bullets.map((b) => (
              <li
                key={b}
                className="flex items-start gap-2 rounded-xl border border-border bg-card p-4 text-sm text-foreground/90 shadow-sm"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-2xl border border-sky-500/25 bg-sky-500/5 p-6">
            <div className="flex gap-3">
              <div className="rounded-lg border border-sky-600/20 bg-sky-500/10 p-2 text-sky-800 dark:text-sky-400">
                <TriangleAlert className="h-5 w-5" aria-hidden />
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold uppercase tracking-wide">Heads-up</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Some crawlspace and support issues are not visible during a normal walk-through.
                  Access, lighting, and trained eyes matter.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="min-w-0">
          <figure className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[var(--shadow-soft)] ring-1 ring-primary/5">
            <img
              src={imgWhyDiagram}
              alt="Technician with light examining supports and under-home conditions of a manufactured home"
              className="h-full w-full object-cover brightness-105"
              width={1200}
              height={900}
              loading="lazy"
              decoding="async"
            />
            <figcaption className="border-t border-border/70 bg-card px-5 py-3 text-xs text-muted-foreground">
              We spend meaningful time under the home — where problems often begin.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function WhatWeInspect() {
  const items: { title: string; body: string; icon: LucideIcon }[] = [
    {
      title: "Crawlspace conditions",
      body: "Access, clearance, debris, and overall moisture story beneath the floor.",
      icon: Eye,
    },
    {
      title: "Support piers & pads",
      body: "Post condition, bearing, settlement signals, and pad integrity where visible.",
      icon: Layers,
    },
    {
      title: "Leveling indicators",
      body: "Clues tied to uneven load paths, door gaps, and under-home geometry.",
      icon: Ruler,
    },
    {
      title: "Moisture & vapor barrier",
      body: "Liner condition, tears, ponding, and damp soil exposure when accessible.",
      icon: Droplets,
    },
    {
      title: "Flooring soft spots",
      body: "Areas that may reflect movement, moisture, or prior repairs from below.",
      icon: Home,
    },
    {
      title: "Plumbing beneath the home",
      body: "Visible leaks, unsupported runs, and corrosion where we can safely observe.",
      icon: Wrench,
    },
    {
      title: "Skirting & ventilation",
      body: "Damage, gaps, and airflow balance that can affect crawlspace drying.",
      icon: Wind,
    },
    {
      title: "Roof / water intrusion clues",
      body: "Staining, drip paths, and belly damage that may point to water entry.",
      icon: CloudRain,
    },
    {
      title: "Insulation conditions",
      body: "Sagging, missing, or wet insulation visible from the crawlspace side.",
      icon: LayoutGrid,
    },
    {
      title: "Foundation certification cues",
      body: "Visible anchoring and support items often reviewed during certification paths.",
      icon: FileCheck,
    },
  ];

  return (
    <section className="border-t border-border bg-muted/20 py-16 md:py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            Scope of review
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            What We Look For
          </h2>
          <p className="mt-4 text-muted-foreground">
            Categories vary by access and home type — we communicate limits up front and stay
            practical about what can be seen on site.
          </p>
        </header>
        <div className="mx-auto mt-10 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {items.map((it) => (
            <div
              key={it.title}
              className="group rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)] transition-shadow hover:border-primary/25 hover:shadow-md"
            >
              <div className="inline-flex rounded-xl border border-primary/15 bg-primary/5 p-2 text-primary transition-colors group-hover:bg-primary/10">
                <it.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-sm font-bold uppercase tracking-wide">
                {it.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{it.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function UnderHomeInspectionFocus() {
  const beforeItems = [
    "Moisture staining and damp soil patterns",
    "Sagging or damaged insulation",
    "Leaning, rusted, or damaged supports",
    "Standing water or drainage red flags",
    "Cracked or tilted pads",
    "Uneven post heights or shims stacked high",
  ];
  const afterItems = [
    "Clear documentation of what we could access",
    "Photos of priority areas for your records",
    "Support and pad observations explained plainly",
    "Moisture and skirting notes for follow-up",
    "Recommended next steps when issues are found",
    "A calmer path to closing with fewer surprises",
  ];

  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            Under-home reality
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Under-Home Inspection Focus
          </h2>
          <p className="mt-4 text-sm text-muted-foreground md:text-base">
            We compare what buyers hope to see with what crawlspaces often reveal — without drama,
            just clear language and photos.
          </p>
        </header>
        <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:items-stretch">
          <article className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-stone-800/20 bg-gradient-to-b from-stone-900/[0.06] via-muted/40 to-muted/25 shadow-[var(--shadow-card)] ring-1 ring-stone-900/10">
            <div className="border-b border-stone-800/15 px-5 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800 dark:text-amber-500">
                Common under-home issues
              </p>
              <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-tight">
                What often hides below
              </h3>
            </div>
            <figure className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-stone-950/40">
              <img
                src={imgProblems}
                alt="Challenging crawlspace conditions: exposed soil and deteriorated materials"
                className="h-full w-full object-cover object-center brightness-[0.92]"
                width={1200}
                height={750}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <ul className="space-y-2.5 p-5 md:p-6">
              {beforeItems.map((t) => (
                <li key={t} className="flex gap-2 text-sm text-muted-foreground">
                  <span className="text-foreground/35" aria-hidden>
                    —
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </article>

          <article className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-b from-card via-card to-primary/[0.05] shadow-[var(--shadow-soft)] ring-1 ring-primary/10">
            <div className="border-b border-primary/10 bg-primary/[0.06] px-5 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Professional inspection value
              </p>
              <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-tight">
                What a professional inspection helps identify
              </h3>
            </div>
            <figure className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-muted/30">
              <img
                src={imgAfterInspect}
                alt="Well-maintained crawlspace with white vapor barrier and organized supports"
                className="h-full w-full object-cover brightness-[1.02]"
                width={1200}
                height={750}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <ul className="space-y-2.5 p-5 md:p-6">
              {afterItems.map((t) => (
                <li key={t} className="flex gap-2 text-sm text-foreground/90">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

function InspectionReporting() {
  const checks = [
    "Written observations organized by priority",
    "Photos of key areas when lighting and access allow",
    "Plain-language explanations — not alarmist jargon",
    "Notes that help you plan repairs or negotiate with context",
  ];

  return (
    <section className="border-t border-border bg-muted/20 py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              Reporting
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
              Clear Findings. Easy To Understand.
            </h2>
            <p className="mt-4 text-muted-foreground">
              You should leave knowing what matters most — not buried in a stack of vague
              checkboxes. We document what we see, what it likely means for a buyer, and what may
              need a specialist if something is outside our scope.
            </p>
            <ul className="mt-6 space-y-3">
              {checks.map((c) => (
                <li key={c} className="flex gap-3 text-sm text-foreground/90">
                  <ClipboardList className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
              <Camera className="h-8 w-8 text-primary" aria-hidden />
              <p className="mt-4 font-display text-sm font-bold uppercase tracking-wide">
                Photo-backed
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Visual references for supports, moisture paths, and skirting details.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
              <FileCheck className="h-8 w-8 text-primary" aria-hidden />
              <p className="mt-4 font-display text-sm font-bold uppercase tracking-wide">
                Priority flagged
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                So you know what to tackle first if you move forward with the purchase.
              </p>
            </div>
            <div className="rounded-2xl border border-dashed border-primary/30 bg-primary/5 p-6 sm:col-span-2">
              <p className="font-display text-xs font-bold uppercase tracking-wide text-primary">
                Inspection notes style
              </p>
              <p className="mt-2 font-mono text-xs leading-relaxed text-muted-foreground">
                SECTION: CRAWLSPACE — Moisture noted at rear pier cluster. Photos 12–14. Recommend
                licensed plumbing evaluation if active leak suspected. Skirting vent spacing
                reviewed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhoThisIsFor() {
  const cards: { title: string; body: string; icon: LucideIcon }[] = [
    {
      title: "First-time mobile home buyers",
      body: "Learn how manufactured homes differ from site-built houses — and what to verify before you wire earnest money.",
      icon: Home,
    },
    {
      title: "Investors & rental buyers",
      body: "Get a faster read on capex risk: moisture, supports, and skirting issues that affect rent-ready timelines.",
      icon: TrendingUp,
    },
    {
      title: "Owners buying another home",
      body: "Apply the same disciplined under-home review to your next purchase — even if your current home felt fine for years.",
      icon: Building2,
    },
  ];

  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            Who we help
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Who This Service Is For
          </h2>
        </header>
        <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-3">
          {cards.map((c) => (
            <article
              key={c.title}
              className="rounded-2xl border border-border bg-card p-7 shadow-[var(--shadow-card)]"
            >
              <div className="inline-flex rounded-xl border border-primary/15 bg-primary/5 p-2 text-primary">
                <c.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-sm font-bold uppercase tracking-wide">
                {c.title}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground">{c.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  const items = [
    "Better purchase confidence",
    "Reduced surprise repairs",
    "Improved negotiation awareness",
    "Understanding of crawlspace conditions",
    "Awareness of moisture concerns",
    "Clearer long-term planning",
  ];

  return (
    <section className="border-t border-border bg-muted/20 py-16 md:py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Benefits</p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Benefits Of Pre-Purchase Inspections
          </h2>
        </header>
        <div className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((t) => (
            <div
              key={t}
              className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]"
            >
              <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <span className="text-sm font-medium text-foreground/90">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    {
      q: "What does a pre-purchase inspection include?",
      a: "A structured walk-through of visible manufactured home systems with emphasis on crawlspace access, supports, moisture indicators, skirting, and other items we can safely observe. Scope is confirmed before we start.",
    },
    {
      q: "Do you inspect underneath the home?",
      a: "Yes, when crawlspace access is safe and available. That is where many structural and moisture clues appear on manufactured homes.",
    },
    {
      q: "Can inspections identify leveling issues?",
      a: "We document visible indicators tied to leveling and support geometry. Full engineering or leveling quotes may still require a specialist depending on findings.",
    },
    {
      q: "Will I receive photos or findings?",
      a: "Yes — we provide documented findings and include photos when conditions and lighting allow.",
    },
    {
      q: "How long does an inspection take?",
      a: "Most visits run about 1–2 hours depending on size, access, and how many questions you have along the way.",
    },
    {
      q: "Do you inspect moisture damage?",
      a: "We look for visible moisture staining, wet soil, damaged vapor barriers, and insulation conditions. Hidden moisture inside walls may require additional evaluation.",
    },
    {
      q: "Do you service Southern California?",
      a: "Yes — Riverside County, Murrieta, Temecula, San Diego County, Ventura County, Orange County, and the Inland Empire.",
    },
  ];

  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto max-w-3xl px-4">
        <header className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">FAQ</p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Pre-Purchase Inspection FAQs
          </h2>
        </header>
        <Accordion type="single" collapsible className="mt-8 space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={f.q}
              value={`ppi-${i}`}
              className="rounded-2xl border border-border bg-card px-6 shadow-[var(--shadow-card)]"
            >
              <AccordionTrigger className="py-5 text-left font-display text-sm font-bold uppercase tracking-wide hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-sm text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="border-t border-border bg-muted/20 py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-card via-muted/30 to-background shadow-[var(--shadow-soft)]">
          <div className="p-10 text-center md:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              Next step
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
              Schedule A Manufactured Home Inspection
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">
              Know what you are buying before closing — especially the parts of the home you cannot
              see from the kitchen sink.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="h-14 px-8 text-base font-bold uppercase tracking-wide shadow-[var(--shadow-elegant)]"
              >
                <Link to="/contact">
                  Schedule Inspection <ArrowRight className="ml-1 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-14 border-border bg-card px-8 text-base font-bold uppercase tracking-wide"
              >
                <a href={PHONE_HREF}>
                  <Phone className="mr-1 h-5 w-5" /> Call Now
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
