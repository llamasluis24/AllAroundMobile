import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ClipboardList,
  Clock,
  FileCheck,
  HardHat,
  Layers,
  Phone,
  ShieldCheck,
  TriangleAlert,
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
import imgHero from "@/assets/foundation-certification-hero.jpg";
import imgWhy from "@/assets/certification-why.png";
import imgIncluded from "@/assets/certification-included.png";
import imgGallery01 from "@/assets/certification-gallery-01.png";
import imgGallery02 from "@/assets/certification-gallery-02.png";
import imgGallery03 from "@/assets/certification-gallery-03.png";
import imgGallery04 from "@/assets/certification-gallery-04.png";

export const Route = createFileRoute("/services/foundation-certifications")({
  head: () => ({
    meta: [
      {
        title:
          "Mobile Home Foundation Certifications in Southern California | All Around Mobile Home Services",
      },
      {
        name: "description",
        content:
          "HUD and FHA/VA foundation certification support for manufactured homes: inspections, documentation, engineering coordination, and lender-ready reports across Southern California.",
      },
      { property: "og:title", content: "Mobile Home Foundation Certifications" },
      {
        property: "og:description",
        content:
          "Certified inspections and engineering documentation for manufactured and mobile homes — refinancing, sales, purchases, and park compliance.",
      },
      { property: "og:image", content: "/src/assets/foundation-certification-hero.jpg" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/services/foundation-certifications") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Mobile Home Foundation Certification",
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
            "Foundation certification inspections and documentation coordination for manufactured homes.",
        }),
      },
    ],
  }),
  component: FoundationCertificationsPage,
});

function FoundationCertificationsPage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <WhyCertificationsMatter />
      <CommonIssues />
      <WhatsIncluded />
      <Process />
      <Gallery />
      <Benefits />
      <FAQ />
      <ServiceAreasSection serviceSlug="foundation-certifications" />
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
              <span className="text-foreground/80">Foundation certifications</span>
            </nav>

            <h1 className="mt-5 font-display text-4xl font-bold uppercase leading-[1.06] tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Mobile Home Foundation Certifications
            </h1>

            <p className="mt-4 text-lg font-medium text-foreground/90 md:text-xl">
              Certified inspections and engineering documentation for manufactured and mobile homes.
            </p>

            <p className="mt-5 max-w-2xl text-lg text-muted-foreground md:text-xl">
              We help homeowners, lenders, buyers, and park managers verify that a manufactured home
              foundation meets HUD and FHA/VA structural requirements. Whether you&apos;re
              refinancing, selling, purchasing, or installing a home, our team coordinates
              inspections and certification support quickly and professionally.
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
                <Link to="/contact">Request Certification Quote</Link>
              </Button>
            </div>
          </div>

          <div className="min-w-0 lg:justify-self-end">
            <figure className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[var(--shadow-soft)] ring-1 ring-primary/5">
              <img
                src={imgHero}
                alt="Sample foundation certification document for a manufactured home per HUD requirements"
                className="h-full w-full object-cover"
                width={1200}
                height={900}
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
              <figcaption className="border-t border-border/70 bg-card px-5 py-3 text-xs text-muted-foreground">
                Illustrative certification format — final reports follow your engineer and lender
                requirements.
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
      icon: FileCheck,
      title: "HUD / FHA / VA aware",
      desc: "Inspections aligned with common lender checklist items.",
    },
    {
      icon: ClipboardList,
      title: "Photo & documentation",
      desc: "Site notes, images, and organized findings for escrow.",
    },
    {
      icon: ShieldCheck,
      title: "Licensed & insured",
      desc: "Professional on-site evaluation and coordination.",
    },
    {
      icon: BadgeCheck,
      title: "Southern California",
      desc: "Serving buyers, sellers, parks, and refinances region-wide.",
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

function WhyCertificationsMatter() {
  const explain = [
    "Required for FHA, VA, and some conventional loans",
    "Often needed during refinance or home sale",
    "Helps verify structural safety and compliance",
    "Identifies issues with piers, anchors, blocking, or supports",
    "Gives lenders confidence before funding",
    "Helps prevent delays during escrow",
  ];

  const bullets = [
    "Confirms foundation stability",
    "Verifies proper anchoring and support systems",
    "Helps satisfy lender requirements",
    "Identifies visible structural concerns",
    "Supports safer long-term occupancy",
    "Reduces closing delays during transactions",
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-2 lg:items-start lg:gap-12">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            Lenders &amp; compliance
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Why Foundation Certifications Are Important
          </h2>
          <ul className="mt-6 space-y-2.5">
            {explain.map((t) => (
              <li key={t} className="flex items-start gap-2 text-muted-foreground">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span className="text-sm text-foreground/90">{b}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-2xl border border-amber-500/25 bg-amber-500/5 p-6">
            <div className="flex items-start gap-3">
              <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-2 text-amber-800">
                <TriangleAlert className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold uppercase tracking-wide text-foreground">
                  Heads-up
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Missing or damaged supports, improper blocking, or shifting foundations can delay
                  financing approval and require corrective repairs before certification.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="min-w-0">
          <figure className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[var(--shadow-soft)] ring-1 ring-primary/5">
            <img
              src={imgWhy}
              alt="Inspector in a crawlspace on a white vapor barrier, documenting foundation conditions on a tablet with stylus"
              className="h-full w-full object-cover"
              width={1200}
              height={900}
              loading="lazy"
              decoding="async"
            />
            <figcaption className="border-t border-border/70 bg-card px-5 py-3 text-xs text-muted-foreground">
              Field documentation — supports, vapor barrier, and bearing details captured for lender
              review.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function CommonIssues() {
  const cards: { title: string; body: string; icon: LucideIcon }[] = [
    {
      title: "Uneven or settling piers",
      body: "Homes shifting due to soil movement or improper support spacing.",
      icon: Layers,
    },
    {
      title: "Missing anchors",
      body: "Tie-down systems not installed or no longer compliant.",
      icon: Wrench,
    },
    {
      title: "Damaged blocking",
      body: "Cracked, loose, or deteriorated support blocks.",
      icon: HardHat,
    },
    {
      title: "Moisture damage",
      body: "Water intrusion weakening support areas beneath the home.",
      icon: TriangleAlert,
    },
    {
      title: "Improper shimming",
      body: "Unsafe leveling adjustments or temporary fixes.",
      icon: ClipboardList,
    },
    {
      title: "Crawlspace obstructions",
      body: "Debris or access issues preventing proper inspection.",
      icon: FileCheck,
    },
  ];

  return (
    <section className="border-t border-border bg-muted/20 py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            During inspections
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Common Foundation Problems Found During Inspections
          </h2>
          <p className="mt-4 text-muted-foreground">
            These are typical items lenders and engineers want clarified before certification
            approval.
          </p>
        </header>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]"
            >
              <div className="inline-flex rounded-xl border border-primary/15 bg-primary/5 p-2 text-primary">
                <c.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-base font-bold uppercase tracking-wide">
                {c.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhatsIncluded() {
  const columns: { title: string; bullets: string[] }[] = [
    {
      title: "Visual structural inspection",
      bullets: ["Piers", "Blocking", "Anchors", "Frame condition", "Crawlspace access"],
    },
    {
      title: "Foundation compliance review",
      bullets: [
        "HUD compliance indicators",
        "FHA/VA lender standards",
        "General stability observations",
      ],
    },
    {
      title: "Engineering coordination",
      bullets: [
        "Coordination with licensed engineers where required",
        "Documentation collection",
        "Site photos and reporting",
      ],
    },
    {
      title: "Repair recommendations",
      bullets: ["Support corrections", "Re-leveling suggestions", "Anchor replacement guidance"],
    },
    {
      title: "Certification documentation",
      bullets: [
        "Engineer-certified reports when applicable",
        "Documentation for lenders and escrow",
      ],
    },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            What you receive
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            What Our Foundation Certification Process Includes
          </h2>
          <p className="mt-4 text-muted-foreground">
            A structured review from visible support conditions through documentation your closing
            team can use.
          </p>
        </header>

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="grid gap-4 sm:grid-cols-2">
            {columns.map((col) => (
              <div
                key={col.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]"
              >
                <h3 className="font-display text-sm font-bold uppercase tracking-wide text-primary">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2">
                  {col.bullets.map((b) => (
                    <li key={b} className="flex gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <figure className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[var(--shadow-soft)] ring-1 ring-primary/5 lg:sticky lg:top-24">
            <img
              src={imgIncluded}
              alt="Foundation certification workflow: crawlspace inspection with checklist, digital inspection report on tablet, HUD foundation diagram, and engineer certification binder"
              className="h-full w-full object-cover"
              width={1200}
              height={800}
              loading="lazy"
              decoding="async"
            />
            <figcaption className="border-t border-border/70 bg-card px-5 py-3 text-xs text-muted-foreground">
              Field inspection, structured checklists, and documentation aligned with lender and HUD
              expectations — coordinated for a smoother certification path.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    {
      title: "Initial consultation",
      body: "We review the property type, lender requirements, and site conditions.",
    },
    {
      title: "On-site inspection",
      body: "Our team inspects the visible foundation and support systems.",
    },
    {
      title: "Photo & documentation collection",
      body: "We gather measurements, images, and foundation details.",
    },
    {
      title: "Engineering review",
      body: "If required, a licensed engineer reviews the inspection findings.",
    },
    {
      title: "Repairs (if needed)",
      body: "We identify issues that may require correction before approval.",
    },
    {
      title: "Certification delivery",
      body: "Completed reports and documentation are provided for escrow or lending purposes.",
    },
  ];

  return (
    <section className="border-t border-border bg-muted/20 py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            Our process
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Our Step-by-Step Certification Process
          </h2>
        </header>
        <div className="mx-auto mt-14 max-w-3xl">
          {steps.map((s, i) => (
            <div key={s.title} className="flex gap-5 pb-12 last:pb-0 md:gap-8">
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
                <h3 className="font-display text-lg font-bold uppercase tracking-tight text-foreground">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground md:text-base">{s.body}</p>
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
      src: imgGallery01,
      alt: "Inspector in hard hat and high-visibility vest documenting foundation certification on a tablet beside piers at a manufactured home",
      caption:
        "Tablet-backed field documentation — piers, supports, and site context in one visit.",
    },
    {
      src: imgGallery02,
      alt: "Annotated crawlspace view: floor joists, I-beam, joist hangers, adjustable steel support, saddle bracket, cross bracing, concrete pier, and white vapor barrier with certification checklist on clipboard",
      caption: "Structural bearing and connection concepts that translate to field verification.",
    },
    {
      src: imgGallery03,
      alt: "Infographic: fast lender-ready foundation certification — five steps from on-site inspection through engineer review to deliver to lender, plus turnaround and documentation highlights",
      caption: "Coordinated site work and lender timelines — we keep the process moving.",
    },
    {
      src: imgGallery04,
      alt: "Foundation certification reporting: laptop and binder with inspection summary, pier photos, lender and escrow document folders, and checklist marked lender-ready",
      caption: "Clear reporting supports faster answers for buyers, sellers, and escrow.",
    },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Gallery</p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Foundation Certification Gallery
          </h2>
          <p className="mt-4 text-muted-foreground">
            Representative certification-related work — crawlspace access, manufactured home sites,
            structural context, and documentation-ready imagery.
          </p>
        </header>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {photos.map((p, idx) => (
            <figure
              key={`cert-gallery-${idx}`}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-muted/30">
                <img
                  src={p.src}
                  alt={p.alt}
                  className="h-full w-full object-cover"
                  width={1200}
                  height={750}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="p-6 text-sm text-muted-foreground">{p.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  const items = [
    "Faster escrow closings",
    "Better financing approval chances",
    "Increased buyer confidence",
    "Safer structural support",
    "Clear repair documentation",
    "Professional engineering review",
    "Reduced lender delays",
    "Long-term foundation stability",
  ];

  return (
    <section className="border-t border-border bg-muted/20 py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Benefits</p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Benefits of Getting a Foundation Certification
          </h2>
        </header>
        <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
      q: "What is a mobile home foundation certification?",
      a: "A foundation certification is an engineering-backed review confirming that a manufactured home foundation meets applicable structural guidelines for your loan program or transaction.",
    },
    {
      q: "Do I need a foundation certification to refinance?",
      a: "Many FHA and VA lenders require one before approving financing. Some conventional programs may also request documentation depending on the property and underwriting.",
    },
    {
      q: "How long does the inspection take?",
      a: "Most inspections take 1–2 hours depending on crawlspace accessibility, skirting removal needs, and site conditions.",
    },
    {
      q: "Can repairs be completed if issues are found?",
      a: "Yes. Repairs can often be completed before final certification approval. We help identify what must be corrected and coordinate next steps.",
    },
    {
      q: "Who performs the certification?",
      a: "Licensed engineers provide certification documentation when required. Our team performs the on-site inspection, documentation, and coordination.",
    },
    {
      q: "What if my home fails inspection?",
      a: "We identify issues clearly and recommend corrective repairs to help bring the foundation into compliance so you can move forward with financing or sale.",
    },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto max-w-3xl px-4">
        <header className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">FAQ</p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Foundation Certification FAQs
          </h2>
        </header>
        <Accordion
          type="single"
          collapsible
          className="mt-10 space-y-3 rounded-xl border-0 bg-transparent"
        >
          {faqs.map((f, i) => (
            <AccordionItem
              key={f.q}
              value={`fc-${i}`}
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
          <div className="grid gap-8 p-10 md:grid-cols-1 md:p-12">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                Get started
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
                Schedule Your Foundation Certification Inspection
              </h2>
              <p className="mt-4 text-muted-foreground md:text-lg">
                Get fast, professional support for manufactured home foundation inspections, lender
                documentation, and certification coordination.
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
                Typical on-site visits: 1–2 hours depending on access.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
