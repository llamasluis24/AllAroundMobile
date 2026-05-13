import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Phone,
  ArrowRight,
  ShieldCheck,
  Anchor,
  Search,
  Scan,
  HardHat,
  ClipboardList,
  Hammer,
  Layers,
  Droplets,
  Cable,
  Ruler,
  AlertTriangle,
  TrendingDown,
  Clock,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { PHONE, PHONE_HREF } from "@/components/site/Header";
import { ServiceAreasSection } from "@/components/seo/ServiceAreasSection";
import { absoluteUrl } from "@/lib/siteOrigin";
import foundation from "@/assets/work-foundation.jpg";
import underhome from "@/assets/work-underhome.jpg";
import leveling from "@/assets/work-leveling.jpg";
import skirting from "@/assets/work-skirting.jpg";

export const Route = createFileRoute("/services/foundation-repair")({
  head: () => ({
    meta: [
      {
        title:
          "Mobile Home Foundation Repair in Southern California | All Around Mobile Home Services",
      },
      {
        name: "description",
        content:
          "Structural foundation repair for manufactured homes: pier replacement, pad stabilization, beam support work, and crawlspace corrections throughout Southern California.",
      },
      { property: "og:title", content: "Mobile Home Foundation Repair You Can Trust" },
      {
        property: "og:description",
        content:
          "Pier replacement, support repairs, and structural reinforcement for mobile and manufactured homes throughout Southern California.",
      },
      { property: "og:image", content: "/src/assets/work-foundation.jpg" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/services/foundation-repair") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Mobile Home Foundation Repair",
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
            "Mobile home foundation repair, pier replacement, support repairs, pad replacement, structural reinforcement, and crawlspace stabilization.",
        }),
      },
    ],
  }),
  component: FoundationPage,
});

function FoundationPage() {
  return (
    <>
      <Hero />
      <StructuralTrustStrip />
      <ProblemsStartUnderneath />
      <IgnoredConsequencesCallout />
      <FoundationRepairSolutions />
      <FoundationRepairProcess />
      <CommonFailurePoints />
      <SalesPressureCallout />
      <FoundationGallery />
      <FAQ />
      <ServiceAreasSection serviceSlug="foundation-repair" />
      <FinalCTA />
    </>
  );
}

function Hero() {
  return (
    <section className="border-b border-border border-t-4 border-t-primary bg-card">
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
              <span className="text-foreground/80">Foundation repair</span>
            </nav>
            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-foreground">
              <HardHat className="h-3.5 w-3.5 text-primary" /> Structural support specialists
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold uppercase leading-[1.08] tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Mobile Home Foundation Repair You Can Trust
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground md:text-xl">
              Crawlspace-first inspections, pier repairs, support corrections, and foundation work
              scoped to how manufactured homes actually transfer load — documented before we propose
              a fix.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                asChild
                size="lg"
                className="h-14 px-8 text-base font-bold uppercase tracking-wide shadow-[var(--shadow-elegant)]"
              >
                <Link to="/contact">
                  Schedule Foundation Inspection <ArrowRight className="ml-1 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-14 border-border bg-background px-8 text-base font-bold uppercase tracking-wide"
              >
                <a href={PHONE_HREF}>
                  <Phone className="mr-1 h-5 w-5" /> Call Now
                </a>
              </Button>
            </div>
          </div>
          <div className="min-w-0 lg:justify-self-end">
            <figure className="overflow-hidden rounded-2xl border border-border bg-background shadow-[var(--shadow-card)]">
              <img
                src={foundation}
                alt="Piers, pads, and structural supports installed beneath a manufactured home"
                width={960}
                height={720}
                className="aspect-[4/3] h-auto w-full object-cover sm:aspect-[16/10] lg:aspect-[5/4]"
                decoding="async"
                fetchPriority="high"
              />
              <figcaption className="border-t border-border bg-muted/40 px-4 py-3 text-center text-xs font-medium text-muted-foreground lg:text-left">
                Field photo: pier and support geometry we evaluate before quoting structural
                repairs.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

function StructuralTrustStrip() {
  const items: { icon: LucideIcon; label: string }[] = [
    { icon: Search, label: "Hands-on crawlspace entry" },
    { icon: Anchor, label: "Pier & pad replacement" },
    { icon: ShieldCheck, label: "Load-path focused repairs" },
    { icon: ClipboardList, label: "Written scope before work" },
  ];
  return (
    <section className="border-y border-border bg-muted/40">
      <div className="container mx-auto grid grid-cols-2 gap-6 px-4 py-8 md:grid-cols-4">
        {items.map((it) => (
          <div key={it.label} className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
              <it.icon className="h-5 w-5" />
            </div>
            <span className="text-sm font-semibold leading-snug text-foreground">{it.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProblemsStartUnderneath() {
  const hiddenIssues = [
    "Failing piers: cracked, rotated, or non-vertical stacks that no longer transfer load predictably.",
    "Sinking or unstable pads: crushed caps, tipped footings, or pads shearing along grade.",
    "Moisture damage: wicking into blocking, delamination at post bases, rust accelerating on steel.",
    "Rusted or weakened jacks: corroded threads, bent screw assemblies, or slipped shims.",
    "Frame stress: twisted I-beam pockets, overstressed marriage line connections, stressed outriggers.",
    "Poor support spacing: spans that exceed reasonable pier spacing for the home’s HUD zone & weight.",
    "Soil movement: expansive clays, slope creep, or new irrigation changing bearing capacity below pads.",
  ];
  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto grid items-center gap-12 px-4 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 lg:order-1">
          <div className="overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-card)]">
            <img
              src={underhome}
              alt="Diminished pier and pad assembly visible during crawlspace foundation inspection"
              loading="lazy"
              className="h-full max-h-[420px] w-full object-cover"
            />
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            What you cannot see from the curb
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Foundation Problems Usually Start Underneath The Home
          </h2>
          <p className="mt-5 text-foreground/85 md:text-lg">
            Manufactured homes transfer thousands of pounds through discrete pier lines. When one
            column softens or tilts, neighboring supports pick up the difference — often silently
            until doors stick, floors roll, or plumbing begins to complain.
          </p>
          <ul className="mt-8 space-y-3">
            {hiddenIssues.map((t) => (
              <li
                key={t.slice(0, 32)}
                className="flex gap-3 text-sm leading-relaxed text-foreground/90 md:text-base"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function IgnoredConsequencesCallout() {
  const consequences = [
    "Accelerating floor slope as more piers overload",
    "Cracked drywall, trim separation, rigid flooring telegraphing twist",
    "Doors and windows drifting out of square",
    "Plumbing joints stressed from chassis flex",
    "Supports becoming unsafe to re-shim without rebuild",
    "Repair scopes that compound once framing absorbs the imbalance",
  ];
  return (
    <section className="relative overflow-hidden bg-secondary py-16 text-secondary-foreground md:py-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, transparent, transparent 10px, currentColor 10px, currentColor 11px)",
        }}
      />
      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-white/90">
            <AlertTriangle className="h-3.5 w-3.5" /> Risk awareness
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold uppercase leading-tight tracking-tight text-white md:text-4xl">
            What Happens If Foundation Problems Are Ignored?
          </h2>
          <p className="mt-4 text-sm text-white/80 md:text-base">
            Damage rarely pauses itself. Delay usually converts a localized pier issue into a wider
            stabilization job.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-4xl gap-3 sm:grid-cols-2">
          {consequences.map((c) => (
            <div
              key={c}
              className="flex gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm leading-snug text-white/90 backdrop-blur-sm"
            >
              <TrendingDown className="mt-0.5 h-4 w-4 shrink-0 text-primary-glow" />
              <span>{c}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FoundationRepairSolutions() {
  const services: { icon: LucideIcon; t: string; d: string }[] = [
    {
      icon: Anchor,
      t: "Pier replacement",
      d: "Remove failed stacks and rebuild with correct materials, verticality, and spacing for your installation zone.",
    },
    {
      icon: Hammer,
      t: "Support correction",
      d: "Straighten leaning posts, rebuild crushed cap details, and reseat steel where load wandered off-center.",
    },
    {
      icon: Layers,
      t: "Pad stabilization",
      d: "Add or replace footings where pads spun, sank, or sheared so weight distributes evenly again.",
    },
    {
      icon: Ruler,
      t: "Beam support adjustments",
      d: "Shim and tune I-beam pockets, hanger points, and marriage connections after pier work stabilizes the plane.",
    },
    {
      icon: Droplets,
      t: "Moisture-related support repairs",
      d: "Replace rotted blocking, isolate wood from grade, and pair repairs with drainage guidance when needed.",
    },
    {
      icon: Scan,
      t: "Crawlspace support evaluation",
      d: "Document every pier line with photos, notes, and a priority list so repairs follow structural logic — not sales logic.",
    },
    {
      icon: Cable,
      t: "Tie-down / support review",
      d: "Check anchor continuity and coordination with pier repairs where wind or seismic straps interact with the chassis.",
    },
    {
      icon: ShieldCheck,
      t: "Foundation safety inspection",
      d: "Before major corrections, verify which supports are safe to adjust versus which must be replaced first.",
    },
  ];
  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Repair toolbox
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase md:text-4xl">
            Foundation Repair Solutions
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Each scope is chosen after we confirm which links in the support chain failed — not from
            a templated “package.”
          </p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((s) => (
            <div
              key={s.t}
              className="group flex h-full flex-col rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/40 hover:shadow-[var(--shadow-card)]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-primary text-primary-foreground transition-transform group-hover:scale-105">
                <s.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-sm font-bold uppercase tracking-wide text-foreground">
                {s.t}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FoundationRepairProcess() {
  const steps = [
    {
      title: "Crawlspace / foundation inspection",
      desc: "Full perimeter entry, photo log, and load-path tracing from sag symptoms back to pier lines.",
    },
    {
      title: "Identify failed or shifting supports",
      desc: "Separate cosmetic issues from unstable columns that require replacement before any lift plan.",
    },
    {
      title: "Explain repair options clearly",
      desc: "You get a plain-language map of must-fix versus monitor items, plus how each ties to code-safe practice.",
    },
    {
      title: "Complete structural support repairs",
      desc: "We execute pier, pad, and beam interventions in the sequence engineering demands — not whichever is fastest to invoice.",
    },
    {
      title: "Final walkthrough & recommendations",
      desc: "We review finished work, drainage notes, and maintenance tips so the fix survives the next wet season.",
    },
  ];
  return (
    <section className="border-y border-border bg-muted/30 py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Execution protocol
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase md:text-4xl">
            Our Foundation Repair Process
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Structured like an engineering field report — inspect, isolate failures, sequence
            repairs, verify outcomes.
          </p>
        </div>
        <div className="mx-auto mt-14 max-w-4xl space-y-5">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className="flex gap-5 rounded-xl border border-border bg-card p-5 shadow-sm md:gap-6 md:p-6"
            >
              <div className="flex shrink-0 flex-col items-center gap-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary font-display text-lg font-bold text-secondary-foreground">
                  {i + 1}
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden h-full w-px flex-1 bg-border md:block" />
                )}
              </div>
              <div className="min-w-0 flex-1 border-l border-border pl-5 md:border-l-0 md:pl-0">
                <h3 className="font-display text-base font-bold uppercase tracking-tight text-foreground md:text-lg">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CommonFailurePoints() {
  const points = [
    "Cracked or leaning pier stacks",
    "Rusted screw jacks and bent support posts",
    "Sinking or rotated concrete pads",
    "Missing, doubled-up, or fragmented shims",
    "Water-damaged wood at post bases",
    "Poor drainage funneling moisture beneath footings",
    "Long beams spanning without mid-line support",
    "Shifted blocking allowing steel to punch through caps",
  ];
  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              Diagnostic patterns
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase md:text-4xl">
              Common Foundation Failure Points
            </h2>
            <p className="mt-4 text-foreground/85 md:text-lg">
              These are the repeat offenders we photograph on failed crawlspaces. Seeing several at
              once usually means the home has been compensating for a while.
            </p>
          </div>
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-5 text-sm text-foreground/90">
            <p>
              <strong className="font-display uppercase tracking-wide text-primary">Note:</strong>{" "}
              Not every crack demands a full pier teardown. We mark what is cosmetic versus what
              compromises vertical support before quoting replacements.
            </p>
          </div>
        </div>
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((p) => (
            <div
              key={p}
              className="flex items-center gap-2 rounded-lg border border-dashed border-border bg-card px-3 py-3 text-sm font-medium leading-snug text-foreground"
            >
              <AlertTriangle className="h-4 w-4 shrink-0 text-primary" />
              <span>{p}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SalesPressureCallout() {
  return (
    <section className="py-14 md:py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-muted/40 p-7 text-center md:p-9">
          <h2 className="font-display text-xl font-bold uppercase tracking-tight text-foreground md:text-2xl">
            Foundation Repairs Without The Sales Pressure
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-foreground/85 md:text-base">
            We inspect first, explain what we find, and recommend repairs only when the support
            system actually needs attention — with a written scope you can compare apples-to-apples.
          </p>
        </div>
      </div>
    </section>
  );
}

function FoundationGallery() {
  const photos: { src: string; alt: string; caption: string }[] = [
    {
      src: foundation,
      alt: "New pier column assembly with steel cap and blocking",
      caption: "Rebuilt pier stack with corrected verticality and bearing",
    },
    {
      src: underhome,
      alt: "Technician documenting pier spacing in crawlspace",
      caption: "Crawlspace inspection notes tied to specific pier lines",
    },
    {
      src: leveling,
      alt: "Hydraulic equipment assisting controlled support correction",
      caption: "Controlled equipment assists where measured lifts are required",
    },
    {
      src: skirting,
      alt: "Skirting reinstalled evenly after structural corrections",
      caption: "Finished perimeter after supports and plane were stabilized",
    },
  ];
  return (
    <section className="bg-muted/25 py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Project photography
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase md:text-4xl">
            Foundation Repair &amp; Support Gallery
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Captioned examples of structural corrections — not stock imagery.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {photos.map((p) => (
            <figure
              key={p.caption}
              className="group overflow-hidden rounded-xl border border-border bg-card"
            >
              <div className="aspect-[4/3] overflow-hidden sm:aspect-square">
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <figcaption className="border-t border-border px-3 py-3 text-center text-xs font-medium leading-snug text-muted-foreground">
                {p.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    {
      q: "What are signs of mobile home foundation problems?",
      a: "Look for accelerating floor slope, clusters of sticking doors, trim that opens along joints, soft walking lines, visible pier tilt from vent openings, and plumbing leaks that follow seasonal movement. We confirm causes in the crawlspace — not from the driveway.",
    },
    {
      q: "Are damaged piers dangerous?",
      a: "They can be. A pier that is cracked through, leaning beyond tolerance, or punching through its cap can overload neighbors and create unsafe jack work. We isolate unsafe columns before adjusting anything else.",
    },
    {
      q: "Can foundation problems get worse over time?",
      a: "Yes — especially when moisture, soil, or overloaded neighboring piers keep moving. Early interventions usually mean replacing fewer members and avoiding twist in the chassis.",
    },
    {
      q: "Can I live in the home during foundation repairs?",
      a: "Often yes for localized pier or pad work, but we will tell you if your scope requires partial utility isolation, coordinated lifts, or temporary egress changes. Safety drives that call.",
    },
    {
      q: "What causes mobile home foundations to fail?",
      a: "Most failures combine soil moisture cycles, pad compression, corrosion, undersized or spaced supports, and sometimes prior DIY shimming. We document which factors apply to your lot.",
    },
    {
      q: "Do you inspect underneath the home first?",
      a: "Without exception. Quoting major support replacement without crawlspace entry is guessing. We photograph findings so you see what we saw.",
    },
    {
      q: "How long does foundation repair take?",
      a: "Single pier or pad replacements may finish quickly, while multi-line rebuilds or homes with twist can take longer. After inspection you get a day range tied to material lead times and sequencing — not a vague window.",
    },
    {
      q: "Do you service Southern California?",
      a: "Yes — Riverside County, Murrieta, Temecula, San Diego County, Ventura County, Orange County, and the Inland Empire.",
    },
  ];
  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto max-w-3xl px-4">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">FAQ</span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase md:text-4xl">
            Foundation Repair FAQs
          </h2>
        </div>
        <Accordion
          type="single"
          collapsible
          className="mt-10 rounded-xl border border-border bg-card px-4 sm:px-6"
        >
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`f-${i}`} className="border-border last:border-b-0">
              <AccordionTrigger className="text-left font-display text-base font-bold uppercase tracking-tight text-foreground">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-foreground/80">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="py-20" style={{ background: "var(--gradient-warm)" }}>
      <div className="container mx-auto flex flex-col items-center gap-5 px-4 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-primary">
          <Clock className="h-3.5 w-3.5" /> Structural openings this week
        </span>
        <h2 className="font-display text-3xl font-bold uppercase md:text-5xl">
          Schedule an Honest Foundation Inspection
        </h2>
        <p className="max-w-xl text-foreground/80 md:text-lg">
          Get clear answers before foundation issues become more expensive.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="h-14 px-8 font-bold uppercase tracking-wide shadow-[var(--shadow-elegant)]"
          >
            <Link to="/contact">
              Schedule Foundation Inspection <ArrowRight className="ml-1 h-5 w-5" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-14 px-8 font-bold uppercase tracking-wide"
          >
            <a href={PHONE_HREF}>
              <Phone className="mr-1 h-5 w-5" /> Call Now
            </a>
          </Button>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Pair this with{" "}
          <Link
            to="/services/mobile-home-leveling"
            className="font-semibold text-primary hover:underline"
          >
            leveling services
          </Link>
          , browse our{" "}
          <Link to="/services" className="font-semibold text-primary hover:underline">
            full service list
          </Link>
          , or review{" "}
          <Link to="/inspections" className="font-semibold text-primary hover:underline">
            inspections &amp; certifications
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
