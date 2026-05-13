import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Bug,
  CheckCircle2,
  Clock,
  Droplets,
  Fan,
  Layers,
  PanelBottom,
  Phone,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  TriangleAlert,
  Wind,
  Wrench,
  Zap,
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
import imgHero from "@/assets/vapor-hero-encapsulated-crawlspace.png";
import imgWhy from "@/assets/vapor-why-moisture-diagram.png";
import imgCrawlspaceProblemsBefore from "@/assets/vapor-common-crawlspace-problems.png";
import imgCrawlspaceFanHumidity from "@/assets/vapor-crawlspace-fan-humidity-control.png";
import imgCrawlspaceCleanupPrep from "@/assets/vapor-crawlspace-cleanup-preparation.png";
import imgOlderVaporBarrierRepair from "@/assets/vapor-older-vapor-barrier-repair.png";
import imgGalleryInstall01 from "@/assets/vapor-gallery-install-01.png";
import imgGalleryInstall02 from "@/assets/vapor-gallery-install-02.png";

export const Route = createFileRoute("/services/ground-vapor-barrier")({
  head: () => ({
    meta: [
      {
        title:
          "Crawlspace Vapor Barrier & Encapsulation for Mobile Homes in Southern California | All Around Mobile Home Services",
      },
      {
        name: "description",
        content:
          "Reinforced ground vapor barriers, crawlspace encapsulation, low-perm liners, seam tapes, and manufactured-home crawlspace moisture control — installation components, perimeter securing, and pier wrapping across Southern California.",
      },
      { property: "og:title", content: "Ground Vapor Barrier & Crawlspace Encapsulation" },
      {
        property: "og:description",
        content:
          "System-based vapor barrier installation: reinforced polyethylene, sealed seams, accessories, and crawlspace encapsulation for manufactured homes.",
      },
      { property: "og:image", content: "/src/assets/vapor-hero-encapsulated-crawlspace.png" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/services/ground-vapor-barrier") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Ground Vapor Barrier Installation and Crawlspace Encapsulation",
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
            "Crawlspace vapor barrier installation, encapsulation, and moisture protection for manufactured homes.",
        }),
      },
    ],
  }),
  component: GroundVaporBarrierPage,
});

function GroundVaporBarrierPage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <WhyVaporBarriersMatter />
      <CrawlspaceMoistureComparison />
      <WhyMoistureControlMatters />
      <CommonProblems />
      <VaporBarrierSystems />
      <Process />
      <Gallery />
      <Benefits />
      <FAQ />
      <ServiceAreasSection serviceSlug="ground-vapor-barrier" />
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
              <span className="text-foreground/80">Ground vapor barrier</span>
            </nav>

            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              MOISTURE CONTROL • CRAWLSPACE PROTECTION
            </span>

            <h1 className="mt-5 font-display text-4xl font-bold uppercase leading-[1.06] tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Ground Vapor Barrier
              <br />
              Installation
            </h1>

            <p className="mt-5 max-w-2xl text-lg text-muted-foreground md:text-xl">
              Protect your manufactured home from ground moisture, humidity, odors, and crawlspace
              deterioration with professionally installed vapor barriers designed specifically for
              mobile homes.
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
                alt="Encapsulated crawlspace with bright white vapor barrier on the floor, foundation walls, and wrapped support piers beneath floor joists"
                className="h-full w-full object-cover"
                width={1200}
                height={900}
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
              <figcaption className="border-t border-border/70 bg-card px-5 py-3 text-xs text-muted-foreground">
                Full-coverage white liner systems — sealed seams, wrapped piers, and a clean,
                inspectable crawlspace built for long-term moisture control.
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
      icon: Droplets,
      title: "Moisture Protection Specialists",
      desc: "Focused on under-home moisture and vapor control.",
    },
    {
      icon: Layers,
      title: "Manufactured Home Crawlspaces",
      desc: "Systems sized and detailed for mobile home sites.",
    },
    {
      icon: Sparkles,
      title: "Cleaner Under-Home Environment",
      desc: "Ground separation, seams, and perimeter attention.",
    },
    {
      icon: ShieldCheck,
      title: "Licensed & Insured",
      desc: "Professional installation and safe crawlspace practices.",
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

function WhyVaporBarriersMatter() {
  const bullets = [
    "Helps reduce crawlspace moisture",
    "Protects insulation and flooring systems",
    "Improves under-home cleanliness",
    "Helps reduce musty odors",
    "Supports healthier airflow beneath the home",
    "Helps protect wood and support materials",
    "Reduces long-term moisture exposure",
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-2 lg:items-center lg:gap-12">
        <div className="min-w-0">
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Why Ground Vapor Barriers Matter
          </h2>
          <p className="mt-4 text-muted-foreground">
            Ground moisture underneath a manufactured home can create long-term problems that often
            go unnoticed until damage begins affecting the flooring, insulation, supports, or air
            quality inside the home.
          </p>
          <p className="mt-4 text-muted-foreground">
            A properly installed vapor barrier helps separate the crawlspace from ground moisture
            while improving cleanliness, reducing humidity, and protecting the underside of the
            home.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span className="text-sm text-foreground/90">{b}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-2xl border border-sky-500/25 bg-sky-500/5 p-6">
            <div className="flex items-start gap-3">
              <div className="rounded-lg border border-sky-600/20 bg-sky-500/10 p-2 text-sky-800">
                <TriangleAlert className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold uppercase tracking-wide">Warning</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Excess moisture beneath a mobile home can gradually affect flooring, insulation,
                  support systems, and air quality if left untreated.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="min-w-0">
          <figure className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[var(--shadow-soft)] ring-1 ring-primary/5">
            <img
              src={imgWhy}
              alt="Educational cross-section diagram: humid air and moisture entering a ventilated crawlspace, soil gases such as radon rising from the ground, and air movement from the crawlspace into the living area above"
              className="h-full w-full bg-sky-950/10 object-contain p-4 sm:p-6"
              width={1200}
              height={900}
              loading="lazy"
              decoding="async"
            />
            <figcaption className="border-t border-border/70 bg-card px-5 py-3 text-xs text-muted-foreground">
              Humid outside air, ground moisture, and soil gases can move through a ventilated
              crawlspace — then influence the living space above when the under-home area is not
              properly separated and controlled.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function CrawlspaceMoistureComparison() {
  const beforeItems: { label: string; icon: LucideIcon }[] = [
    { label: "Unpleasant odors", icon: Wind },
    { label: "Damp crawlspace conditions", icon: Droplets },
    { label: "Energy inefficiencies", icon: Zap },
    { label: "Insects and vermin", icon: Bug },
    { label: "Moisture-related deterioration", icon: TrendingDown },
    { label: "Soft or uneven flooring symptoms", icon: PanelBottom },
  ];

  const afterItems: { label: string; icon: LucideIcon }[] = [
    { label: "Helps reduce ground moisture migration", icon: Droplets },
    { label: "Cleaner crawlspace appearance", icon: Sparkles },
    { label: "Helps reduce musty odors", icon: Wind },
    { label: "Reinforced moisture protection", icon: ShieldCheck },
    { label: "Durable high-strength materials", icon: Layers },
    { label: "Improved crawlspace conditions", icon: BadgeCheck },
  ];

  return (
    <section className="border-t border-border bg-gradient-to-b from-muted/30 via-background to-background py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            Crawlspace Conditions
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight tracking-tight md:text-4xl">
            See The Difference Moisture Protection Can Make
          </h2>
          <p className="mt-4 text-sm text-muted-foreground md:text-base">
            Ground moisture problems often begin beneath the home where they are difficult to
            notice. This section visually compares exposed dirt crawlspaces versus protected
            crawlspaces with professionally installed vapor barriers.
          </p>
        </header>

        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:items-stretch lg:gap-8">
          <article className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-stone-800/20 bg-gradient-to-b from-stone-900/[0.07] via-muted/45 to-muted/25 shadow-[var(--shadow-card)] ring-1 ring-stone-900/10 dark:from-stone-950/35 dark:via-stone-950/20 dark:to-stone-950/10">
            <div className="border-b border-stone-800/15 bg-stone-900/[0.05] px-5 py-4 dark:bg-stone-950/35">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800 dark:text-amber-500">
                Without Vapor Barrier
              </p>
              <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-tight text-foreground md:text-2xl">
                Common Crawlspace Problems
              </h3>
            </div>
            <figure className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-stone-950/50">
              <img
                src={imgCrawlspaceProblemsBefore}
                alt="Exposed dirt crawlspace with block piers, floor joists, and wiring—no vapor barrier on the ground"
                className="h-full w-full object-cover object-center brightness-[0.93] contrast-[1.03] saturate-[0.96]"
                width={1200}
                height={750}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div className="flex flex-1 flex-col gap-5 p-5 md:p-6">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Ventilated dirt crawlspaces allow ground moisture to rise into the area beneath the
                home, creating conditions that may affect the crawlspace and the structure above.
              </p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {beforeItems.map((it) => (
                  <li
                    key={it.label}
                    className="flex items-start gap-3 rounded-xl border border-stone-800/15 bg-stone-950/[0.04] px-3 py-3 dark:bg-stone-950/30"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-500/25 bg-amber-500/10 text-amber-900 dark:text-amber-400">
                      <it.icon className="h-4 w-4" aria-hidden />
                    </span>
                    <span className="text-sm font-medium leading-snug text-foreground/95">
                      {it.label}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto rounded-xl border border-amber-500/35 bg-amber-500/[0.09] p-4 dark:border-amber-500/25 dark:bg-amber-950/20">
                <div className="flex gap-3">
                  <div className="shrink-0 rounded-lg border border-amber-600/30 bg-amber-500/15 p-2 text-amber-900 dark:text-amber-400">
                    <TriangleAlert className="h-5 w-5" aria-hidden />
                  </div>
                  <p className="text-sm leading-relaxed text-foreground/90">
                    Long-term ground moisture exposure can contribute to deterioration beneath the
                    home if left untreated.
                  </p>
                </div>
              </div>
            </div>
          </article>

          <article className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-b from-card via-card to-primary/[0.06] shadow-[var(--shadow-soft)] ring-1 ring-primary/10">
            <div className="border-b border-primary/10 bg-primary/[0.06] px-5 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Protected Crawlspace
              </p>
              <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-tight md:text-2xl">
                Ground Vapor Barrier Solution
              </h3>
            </div>
            <figure className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-sky-50/40 dark:bg-sky-950/15">
              <img
                src="/images/vapor-after.jpg"
                alt="Crawlspace protected with a professionally installed ground vapor barrier"
                className="h-full w-full object-cover brightness-[1.04] contrast-[1.02]"
                width={1600}
                height={1000}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div className="flex flex-1 flex-col gap-5 p-5 md:p-6">
              <p className="text-sm leading-relaxed text-muted-foreground">
                A professionally installed vapor barrier helps isolate the crawlspace from ongoing
                ground moisture while creating a cleaner and more controlled under-home environment.
              </p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {afterItems.map((it) => (
                  <li
                    key={it.label}
                    className="flex items-start gap-3 rounded-xl border border-primary/12 bg-primary/[0.04] px-3 py-3"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                      <it.icon className="h-4 w-4" aria-hidden />
                    </span>
                    <span className="text-sm font-medium leading-snug text-foreground/95">
                      {it.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function WhyMoistureControlMatters() {
  const installReasons = [
    "Persistent musty smells",
    "Damp crawlspaces",
    "High humidity",
    "Mold concerns",
    "Insulation deterioration",
    "Flooring issues",
    "Condensation on ducts or pipes",
    "Crawlspace moisture after rain",
  ];

  const commonSituations = [
    "Humid climates",
    "Older manufactured homes",
    "Homes with enclosed crawlspaces",
    "Homes near wet soil or poor drainage",
  ];

  return (
    <section className="border-t border-border bg-muted/20 py-20">
      <div className="container mx-auto px-4">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-10 xl:gap-12">
          <div className="min-w-0 lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              Moisture science
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight tracking-tight md:text-4xl">
              How It Works With a Ground Vapor Barrier
            </h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              Ground moisture does not stay under the dirt — it can drive humidity, odors, and wear
              on insulation and wood-based materials tied to the floor system. A complete approach
              often pairs{" "}
              <strong className="text-foreground/90">ground separation at the source</strong> with{" "}
              <strong className="text-foreground/90">air and humidity control</strong> inside the
              crawlspace after the liner is in place.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
                <div className="inline-flex rounded-xl border border-primary/15 bg-primary/5 p-2 text-primary">
                  <Layers className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="mt-4 font-display text-sm font-bold uppercase tracking-wide">
                  1. Vapor barrier
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  The white reinforced liner is installed to cover exposed dirt and foundation
                  surfaces so ground moisture is not constantly evaporating into the crawlspace air.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
                <div className="inline-flex rounded-xl border border-primary/15 bg-primary/5 p-2 text-primary">
                  <Fan className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="mt-4 font-display text-sm font-bold uppercase tracking-wide">
                  2. Fan / dehumidifier system
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  After the floor and walls are encapsulated, mechanical ventilation and/or
                  dehumidification helps manage the humidity that still enters the space — so the
                  under-home environment stays drier and more stable over time.
                </p>
              </div>
            </div>

            <p className="mt-6 rounded-xl border border-primary/20 bg-primary/5 px-5 py-4 text-sm leading-relaxed text-foreground/90">
              <strong className="text-foreground">Together,</strong> ground separation and
              controlled airflow create a much cleaner, drier, and more comfortable under-home
              environment than dirt-floor ventilation alone.
            </p>

            <h3 className="mt-10 font-display text-lg font-bold uppercase tracking-wide">
              Why homeowners install these
            </h3>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {installReasons.map((line) => (
                <li key={line} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-sm font-semibold text-foreground">It is also common in:</p>
            <ul className="mt-2 grid gap-2 sm:grid-cols-2">
              {commonSituations.map((line) => (
                <li key={line} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl border border-primary/20 bg-card px-5 py-6 shadow-[var(--shadow-soft)] md:px-6">
              <p className="font-display text-xs font-bold uppercase tracking-wide text-primary">
                In plain terms
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
                A vapor barrier helps block moisture from rising out of the ground, while crawlspace
                ventilation and humidity control systems help keep the air beneath the home dry and
                stable. Together, they help reduce damp conditions that can contribute to odors,
                insulation damage, wood deterioration, and long-term crawlspace moisture problems.
              </p>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
              We describe crawlspace conditions clearly and recommend solutions that fit your site.
              We do not provide medical diagnoses or guarantee specific health outcomes. For mold or
              indoor air questions beyond moisture control, consult a qualified specialist.
            </p>
          </div>

          <div className="min-w-0 lg:col-span-4 lg:sticky lg:top-24">
            <figure className="mx-auto max-w-md overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[var(--shadow-soft)] ring-1 ring-primary/5 lg:mx-0 lg:max-w-none">
              <div className="aspect-[3/4] w-full overflow-hidden lg:aspect-[4/5]">
                <img
                  src={imgCrawlspaceFanHumidity}
                  alt="Dual-fan crawlspace ventilator on a white vapor barrier wall, with conduit and a weather-protected junction box feeding power to the unit"
                  className="h-full w-full object-cover object-center"
                  width={1200}
                  height={900}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="border-t border-border/70 bg-card px-5 py-3 text-xs text-muted-foreground">
                Mechanical humidity and airflow control works with the liner: once the ground is
                covered, equipment like this helps keep the enclosed crawlspace drier between
                weather events and seasonal humidity swings.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

function CommonProblems() {
  const items: { title: string; body: string; icon: LucideIcon }[] = [
    {
      title: "Unpleasant odors",
      body: "Damp soil and stagnant crawlspace air can produce musty smells that find their way indoors.",
      icon: Wind,
    },
    {
      title: "Moisture damage",
      body: "Chronic dampness can damage vulnerable materials and finishes tied to the floor system.",
      icon: Droplets,
    },
    {
      title: "Mold-friendly conditions",
      body: "Sustained humidity creates conditions where mold and mildew can develop more easily.",
      icon: TriangleAlert,
    },
    {
      title: "Insulation deterioration",
      body: "Wet or compressed insulation loses R-value and can sag away from the floor.",
      icon: Layers,
    },
    {
      title: "Pests & vermin",
      body: "Open soil, debris, and moisture can make crawlspaces more attractive to pests.",
      icon: Bug,
    },
    {
      title: "Energy inefficiency",
      body: "Damp, leaky floor cavities make heating and cooling work harder than they should.",
      icon: Zap,
    },
    {
      title: "Wood deterioration",
      body: "Repeated wet/dry cycles stress wood framing, blocking, and connections over time.",
      icon: Wrench,
    },
    {
      title: "Standing water & drainage",
      body: "Poor drainage amplifies every other moisture problem under the home.",
      icon: Droplets,
    },
  ];

  return (
    <section className="border-t border-border bg-background py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            COMMON CRAWLSPACE MOISTURE ISSUES
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Ventilated Dirt Crawlspaces &amp; Moisture Risk
          </h2>
          <p className="mt-4 text-base font-medium text-foreground/90 md:text-lg">
            Ventilated dirt crawlspaces can become a{" "}
            <strong className="text-foreground">major source of moisture</strong> beneath a
            manufactured home.
          </p>
          <p className="mt-3 text-muted-foreground">
            Without ground separation and seam control, soil moisture drives humidity, odors, and
            long-term wear on everything above the liner — including insulation, wood, and indoor
            comfort.
          </p>
        </header>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <div
              key={it.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]"
            >
              <div className="inline-flex rounded-xl border border-primary/15 bg-primary/5 p-2 text-primary">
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

function VaporBarrierSystems() {
  const services: {
    title: string;
    blurb: string;
    bullets: string[];
    image: string;
    alt: string;
  }[] = [
    {
      title: "Ground Vapor Barrier Installation",
      blurb:
        "Reinforced liner over soil and foundation transitions, installed as a continuous moisture plane—not a loose sheet of plastic.",
      bullets: [
        "Continuous coverage tailored to your crawlspace layout",
        "Tear- and puncture-resistant polyethylene suited to traffic",
        "Sealed transitions at piers, utilities, and perimeter edges",
      ],
      image: imgHero,
      alt: "Encapsulated crawlspace with bright white vapor barrier on floor and perimeter",
    },
    {
      title: "Crawlspace Preparation & Leveling",
      blurb:
        "Clean, workable dirt and sensible grade help seams, tapes, and perimeter details last—prep is part of the system, not an afterthought.",
      bullets: [
        "Debris removal and moisture-aware surface prep",
        "Raking and leveling for smoother liner contact",
        "Clear access for safer seam and perimeter work",
      ],
      image: imgCrawlspaceCleanupPrep,
      alt: "Crew preparing a crawlspace: grading dirt and staging vapor barrier rolls",
    },
    {
      title: "Moisture Control Add-Ons",
      blurb:
        "After the liner is down, optional ventilation and dehumidification can stabilize humidity in an enclosed crawlspace when your inspection calls for it.",
      bullets: [
        "Fan and dehumidifier options matched to crawlspace volume",
        "Works with the barrier to keep under-home air drier",
        "Scoped only when conditions justify the upgrade",
      ],
      image: imgCrawlspaceFanHumidity,
      alt: "Crawlspace ventilation unit mounted on a white vapor barrier wall",
    },
  ];

  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            GROUND VAPOR BARRIER SOLUTIONS
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Our Vapor Barrier Systems
          </h2>
          <p className="mt-4 text-muted-foreground">
            Liner, prep, and add-on humidity control—quoted together when your crawlspace needs it.
          </p>
        </header>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.title}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-muted/30">
                <img
                  src={s.image}
                  alt={s.alt}
                  className="h-full w-full object-cover brightness-105"
                  width={1200}
                  height={750}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-6 md:p-7">
                <h3 className="font-display text-lg font-bold uppercase tracking-wide">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.blurb}</p>
                <ul className="mt-4 grid gap-2">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    {
      title: "Inspect crawlspace conditions",
      body: "We review access, drainage signals, and visible moisture before recommending a scope.",
    },
    {
      title: "Prepare and level the ground",
      body: "Debris comes out and the dirt is raked level so the liner lays flat and tapes reliably.",
    },
    {
      title: "Install reinforced vapor barrier",
      body: "Heavy-duty polyethylene goes down for continuous coverage and planned seam routes.",
    },
    {
      title: "Seal seams and secure edges",
      body: "Vapor tape, butyl, and fasteners close joints and anchor the perimeter to your site.",
    },
    {
      title: "Final walkthrough and recommendations",
      body: "We show you what was installed, what to watch, and any optional humidity add-ons.",
    },
  ];

  return (
    <section className="border-t border-border bg-background py-16 md:py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            OUR VAPOR BARRIER INSTALLATION PROCESS
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Our Installation Process
          </h2>
        </header>
        <div className="mx-auto mt-10 max-w-3xl">
          {steps.map((s, i) => (
            <div key={s.title} className="flex gap-5 pb-8 last:pb-0 md:gap-8">
              <div className="relative flex w-11 shrink-0 flex-col items-center md:w-12">
                {i < steps.length - 1 ? (
                  <div
                    className="absolute bottom-0 left-1/2 top-[2.5rem] w-0.5 -translate-x-1/2 bg-primary/25 md:top-[2.75rem]"
                    aria-hidden
                  />
                ) : null}
                <div className="relative z-[1] flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-card font-display text-sm font-bold text-primary shadow-sm md:h-10 md:w-10">
                  {i + 1}
                </div>
              </div>
              <div className="min-w-0 flex-1 pt-0.5">
                <h3 className="font-display text-base font-bold uppercase tracking-tight text-foreground md:text-lg">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const photos: { src: string; alt: string; caption: string }[] = [
    {
      src: imgGalleryInstall01,
      alt: "Crawlspace with full white vapor barrier on the ground and black support jacks under the home",
      caption: "White liner, leveled look, supports on heavy bases.",
    },
    {
      src: imgGalleryInstall02,
      alt: "Crawlspace with continuous white vapor barrier under dark beams, pipes, and perimeter framing",
      caption: "Full floor coverage—clean, dry, inspection-ready.",
    },
    {
      src: imgCrawlspaceCleanupPrep,
      alt: "Crew preparing crawlspace soil before vapor barrier installation",
      caption: "Prep and leveling before the liner goes down.",
    },
    {
      src: imgOlderVaporBarrierRepair,
      alt: "Older crawlspace liner and insulation needing repair or replacement",
      caption: "Older liners we replace or upgrade when needed.",
    },
  ];

  return (
    <section className="border-t border-border bg-muted/20 py-16 md:py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Gallery</p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Ground Vapor Barrier Gallery
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            A quick look at real crawlspace work—swap in your best project photos anytime.
          </p>
        </header>
        <div className="mx-auto mt-10 grid max-w-5xl gap-5 sm:grid-cols-2">
          {photos.map((p, idx) => (
            <figure
              key={`vapor-gallery-${idx}`}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-muted/30">
                <img
                  src={p.src}
                  alt={p.alt}
                  className="h-full w-full object-cover brightness-105"
                  width={1200}
                  height={750}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="px-4 py-3 text-xs text-muted-foreground md:text-sm">
                {p.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  const items = [
    "Reduces ground moisture",
    "Helps reduce musty odors",
    "Protects insulation and flooring",
    "Improves crawlspace cleanliness",
    "Supports long-term durability",
    "Brightens crawlspace visibility",
  ];

  return (
    <section className="border-t border-border bg-background py-16 md:py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Benefits</p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Benefits of Ground Vapor Barriers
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
      q: "What does a ground vapor barrier do?",
      a: "It separates soil moisture from crawlspace air so less ground-driven humidity moves under your home—supporting drier conditions for insulation, wood, and odors.",
    },
    {
      q: "How long do vapor barriers last?",
      a: "Service life depends on material grade, seam quality, foot traffic during repairs, and drainage. We install reinforced liners and proper seam details for manufactured-home crawlspaces.",
    },
    {
      q: "Can damaged vapor barriers be repaired?",
      a: "Often yes—torn sections, failed seams, or lifted edges can sometimes be patched or upgraded without a full replacement, depending on overall condition.",
    },
    {
      q: "Do you inspect the crawlspace first?",
      a: "Yes. We inspect access, drainage signals, and visible moisture so the plan matches what is actually under your home before we quote work.",
    },
    {
      q: "Do you service Southern California?",
      a: "Yes—Riverside County, Murrieta, Temecula, San Diego County, Ventura County, Orange County, and the Inland Empire.",
    },
  ];

  return (
    <section className="border-t border-border bg-muted/20 py-16 md:py-20">
      <div className="container mx-auto max-w-3xl px-4">
        <header className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">FAQ</p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Ground Vapor Barrier FAQs
          </h2>
        </header>
        <Accordion type="single" collapsible className="mt-8 space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={f.q}
              value={`vb-${i}`}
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
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-card via-muted/30 to-background shadow-[var(--shadow-soft)]">
          <div className="p-10 text-center md:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              Protect the home underneath
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
              Schedule a Crawlspace Moisture Inspection
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">
              Protect your manufactured home from long-term moisture exposure with professional
              vapor barrier installation and crawlspace protection solutions.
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
            <p className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4 shrink-0" />
              Crawlspace-first evaluations for manufactured homes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
