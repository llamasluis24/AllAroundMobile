import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Phone,
  ArrowRight,
  ShieldCheck,
  Layers,
  Building2,
  HardHat,
  Wrench,
  TriangleAlert,
  Droplets,
  Shovel,
  Ruler,
  CheckCircle2,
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
import imgHero from "@/assets/pads-user-01.png";
import imgWhy from "@/assets/pads-user-02.png";
import imgGallery01 from "@/assets/pads-user-03.png";
import imgGallery02 from "@/assets/pads-user-04.png";
import imgGallery03 from "@/assets/pads-gallery-encapsulated-crawlspace-support.png";
import imgGallery04 from "@/assets/pads-user-06.png";

export const Route = createFileRoute("/services/pads-support")({
  head: () => ({
    meta: [
      {
        title:
          "Mobile Home Pads & Support Systems in Southern California | All Around Mobile Home Services",
      },
      {
        name: "description",
        content:
          "Pads & support system installation and repair for manufactured homes: concrete pads, steel piers, shims, blocking, and load corrections for long-term stability across Southern California.",
      },
      { property: "og:title", content: "Mobile Home Pads & Support Systems" },
      {
        property: "og:description",
        content:
          "Install and repair pads, piers, shims, blocking, and support components built for manufactured home foundations and load distribution.",
      },
      { property: "og:image", content: "/src/assets/pads-user-01.png" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/services/pads-support") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Mobile Home Pads and Support Systems",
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
          description: "Pads, piers, shims, blocking, and support repairs for manufactured homes.",
        }),
      },
    ],
  }),
  component: PadsSupportPage,
});

function PadsSupportPage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <WhySupportMatters />
      <CommonProblems />
      <Components />
      <Process />
      <NoSalesPressure />
      <Gallery />
      <Benefits />
      <FAQ />
      <ServiceAreasSection serviceSlug="pads-and-supports" />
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
              <span className="text-foreground/80">Pads &amp; supports</span>
            </nav>

            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              FOUNDATION SUPPORT • STRUCTURAL STABILITY
            </span>

            <h1 className="mt-5 font-display text-4xl font-bold uppercase leading-[1.06] tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Mobile Home Pads &amp;
              <br />
              Support Systems
            </h1>

            <p className="mt-5 max-w-2xl text-lg text-muted-foreground md:text-xl">
              Proper support systems are critical to the long-term stability and safety of a
              manufactured home. We install and repair pads, piers, shims, blocking, and support
              components designed specifically for mobile home foundations and load distribution.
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
                alt="Crawlspace view showing support pads, piers, and framing beneath a manufactured home"
                width={960}
                height={720}
                className="aspect-[4/3] h-auto w-full object-cover object-center sm:aspect-[16/10] lg:aspect-[5/4]"
                decoding="async"
                fetchPriority="high"
              />
              <figcaption className="border-t border-border bg-muted/20 px-4 py-3 text-center text-xs font-medium text-muted-foreground lg:text-left">
                Support geometry and load paths matter — we inspect before recommending changes.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const items: { icon: LucideIcon; label: string }[] = [
    { icon: ShieldCheck, label: "Licensed & insured" },
    { icon: HardHat, label: "Foundation support specialists" },
    { icon: Building2, label: "Manufactured-home specific" },
    { icon: Wrench, label: "Repair & replacement solutions" },
  ];
  return (
    <section className="border-b border-border bg-card/80">
      <div className="container mx-auto grid grid-cols-2 gap-6 px-4 py-8 md:grid-cols-4">
        {items.map((it) => (
          <div key={it.label} className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <it.icon className="h-5 w-5" />
            </div>
            <span className="text-sm font-semibold leading-snug text-foreground">{it.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function WhySupportMatters() {
  const bullets = [
    "Helps evenly distribute structural weight",
    "Reduces settling and floor movement",
    "Prevents stress on doors, windows, and walls",
    "Improves long-term leveling stability",
    "Helps protect plumbing and utility lines",
    "Supports safer crawlspace conditions",
    "Reduces future foundation repair costs",
  ];

  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto grid items-center gap-12 px-4 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 lg:order-1">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Why it matters
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-foreground md:text-4xl">
            Why Support Systems Matter
          </h2>
          <p className="mt-5 text-foreground/85 md:text-lg">
            The pads and support systems beneath your mobile home carry the structural load of the
            home every day. Over time, shifting soil, moisture, improper installation, or
            deteriorating materials can cause instability, uneven floors, and structural stress
            throughout the property.
          </p>
          <ul className="mt-8 space-y-3">
            {bullets.map((t) => (
              <li
                key={t}
                className="flex gap-3 text-sm leading-relaxed text-foreground/90 md:text-base"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-xl border border-dashed border-primary/25 bg-primary/5 px-4 py-3 text-sm text-foreground/85">
            <strong className="font-display uppercase tracking-wide text-primary">Warning:</strong>{" "}
            Failing pads or unstable supports can create progressive structural movement that
            becomes more expensive to correct over time.
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <div className="overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-card)]">
            <img
              src={imgWhy}
              alt="Close-up of support pads and pier layout beneath a manufactured home"
              loading="lazy"
              className="h-full max-h-[420px] w-full object-cover lg:max-h-[480px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function CommonProblems() {
  const problems: { icon: LucideIcon; t: string }[] = [
    { icon: Layers, t: "Cracked or sinking pads" },
    { icon: Ruler, t: "Improper load distribution" },
    { icon: TriangleAlert, t: "Shifting or unstable piers" },
    { icon: Droplets, t: "Rotting wood blocking" },
    { icon: Shovel, t: "Soil erosion beneath supports" },
    { icon: Ruler, t: "Uneven support spacing" },
  ];
  return (
    <section className="bg-muted/35 py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Common issues
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase text-foreground md:text-4xl">
            Common Pad &amp; Support Issues
          </h2>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((p) => (
            <div
              key={p.t}
              className="flex items-start gap-3 rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:border-primary/30 hover:shadow-[var(--shadow-card)]"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                <p.icon className="h-5 w-5" />
              </div>
              <span className="text-sm font-semibold leading-snug text-foreground">{p.t}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Components() {
  const cards: { icon: LucideIcon; title: string; bullets: string[] }[] = [
    {
      icon: Layers,
      title: "Concrete pads",
      bullets: ["Stable foundation surface", "Load distribution support", "Helps reduce settling"],
    },
    {
      icon: HardHat,
      title: "Steel piers",
      bullets: ["Adjustable support systems", "High durability", "Common leveling component"],
    },
    {
      icon: Ruler,
      title: "Blocking & shimming",
      bullets: [
        "Fine leveling adjustments",
        "Stabilization support",
        "Precision height correction",
      ],
    },
    {
      icon: Droplets,
      title: "Moisture & soil protection",
      bullets: [
        "Ground moisture considerations",
        "Erosion prevention",
        "Better long-term stability",
      ],
    },
    {
      icon: Wrench,
      title: "Crawlspace support repairs",
      bullets: [
        "Replacement of failing components",
        "Structural reinforcement",
        "Load correction solutions",
      ],
    },
  ];

  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Components
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase text-foreground md:text-4xl">
            Pad &amp; Support Components
          </h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {cards.map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] transition-all hover:border-primary/25"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <c.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-sm font-bold uppercase tracking-wide text-foreground">
                {c.title}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {c.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    {
      title: "Foundation & crawlspace inspection",
      desc: "We inspect support layout, bearing points, and any visible failures.",
    },
    {
      title: "Identify failing or unstable supports",
      desc: "We separate cosmetic issues from supports that compromise stability.",
    },
    {
      title: "Evaluate soil and load conditions",
      desc: "We consider moisture, erosion, and how weight is transferring to pads.",
    },
    {
      title: "Install or replace pads and piers",
      desc: "We rebuild failing support points with the correct materials and spacing.",
    },
    {
      title: "Perform support adjustments & leveling",
      desc: "Shims and pier heights are tuned for even load distribution.",
    },
    {
      title: "Final inspection & stability check",
      desc: "We recheck alignment and confirm the support system is stable and secure.",
    },
  ];

  return (
    <section className="border-y border-border bg-muted/25 py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Our process
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase text-foreground md:text-4xl">
            Our Support System Process
          </h2>
        </div>
        <div className="mx-auto mt-14 max-w-3xl">
          {steps.map((s, i) => (
            <div key={s.title} className="flex gap-5 pb-12 last:pb-0 md:gap-8">
              <div className="relative flex w-11 shrink-0 flex-col items-center md:w-12">
                {i < steps.length - 1 ? (
                  <div
                    className="absolute left-1/2 top-[2.5rem] bottom-0 w-0.5 -translate-x-1/2 bg-primary/25 md:top-[2.75rem]"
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
                <p className="mt-2 text-sm text-muted-foreground md:text-base">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NoSalesPressure() {
  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-8 text-center shadow-sm md:p-10">
          <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-foreground md:text-3xl">
            Structural Support Without The Sales Pressure
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-foreground/85 md:text-lg">
            We focus on practical support solutions designed specifically for manufactured homes —
            addressing real structural concerns without unnecessary upsells or oversized repair
            recommendations.
          </p>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const photos: { src: string; alt: string; caption: string }[] = [
    {
      src: imgGallery01,
      alt: "Wide crawlspace shot with support layout",
      caption: "Wide crawlspace layout with pads and supports",
    },
    {
      src: imgGallery02,
      alt: "Support pads and framing details",
      caption: "Support pad placement and stable bearing points",
    },
    {
      src: imgGallery03,
      alt: "Encapsulated crawlspace with adjustable tripod piers on reinforced pads supporting red steel chassis beams over a white vapor barrier",
      caption: "Encapsulated crawlspace with piers on pads and chassis beam support",
    },
    {
      src: imgGallery04,
      alt: "Crawlspace support system after stabilization",
      caption: "Stabilized support grid after corrections",
    },
  ];
  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Crawlspace work
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase text-foreground md:text-4xl">
            Pads &amp; Support System Gallery
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Representative crawlspace support work — pads, piers, blocking, leveling adjustments,
            and reinforcement installations.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {photos.map((p, idx) => (
            <figure
              key={`${p.caption}-${idx}`}
              className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm"
            >
              <div className="aspect-square overflow-hidden">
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

function Benefits() {
  const items: { icon: LucideIcon; title: string }[] = [
    { icon: ShieldCheck, title: "Improved structural stability" },
    { icon: Ruler, title: "Reduced floor movement" },
    { icon: Layers, title: "Longer-lasting leveling performance" },
    { icon: Shovel, title: "Better protection against settling" },
    { icon: HardHat, title: "Safer crawlspace conditions" },
    { icon: Building2, title: "Reduced stress on the home structure" },
  ];
  return (
    <section className="border-t border-border bg-gradient-to-b from-muted/40 to-background py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Benefits
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase text-foreground md:text-4xl">
            Benefits of Updated Support Systems
          </h2>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <div
              key={it.title}
              className="flex items-start gap-3 rounded-xl border border-border bg-card p-5 shadow-sm"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                <it.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="font-display text-sm font-bold uppercase tracking-wide text-foreground">
                  {it.title}
                </div>
              </div>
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
      q: "How do I know if my support system is failing?",
      a: "Common signs include increasing floor movement, new door and window alignment issues, visible pad cracking or pier tilt, and repeated leveling symptoms returning quickly. A crawlspace inspection confirms what’s actually happening.",
    },
    {
      q: "Can sinking pads be repaired without replacing everything?",
      a: "Often, yes. If the problem is localized, we can rebuild or stabilize specific bearing points rather than replacing the entire support system. The right approach depends on soil conditions and how widespread the settlement is.",
    },
    {
      q: "What causes supports to shift over time?",
      a: "Soil moisture cycles, erosion, poor drainage, undersized pads, and compressed shims are common causes. Over time, even small changes under the home can compound into noticeable interior symptoms.",
    },
    {
      q: "How often should supports be inspected?",
      a: "A periodic crawlspace check every few years is a good baseline, especially after heavy rains, drainage changes, or if you notice new interior movement. The best schedule depends on your lot and soil type.",
    },
    {
      q: "Do unstable supports affect leveling?",
      a: "Yes. Leveling adjustments won’t last if the support system underneath is unstable. Correcting failing pads, piers, or shimming is often required for long-term stability.",
    },
    {
      q: "Can damaged pads lead to structural damage?",
      a: "They can. When load isn’t carried evenly, framing and connections experience stress — which can show up as uneven floors, drywall cracks, and plumbing strain over time.",
    },
  ];
  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto max-w-3xl px-4">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">FAQ</span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase text-foreground md:text-4xl">
            Pads &amp; Support FAQs
          </h2>
        </div>
        <Accordion
          type="single"
          collapsible
          className="mt-10 rounded-xl border border-border bg-card px-4 sm:px-6"
        >
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`ps-${i}`} className="border-border last:border-b-0">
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
    <section
      className="border-t border-border py-20"
      style={{ background: "var(--gradient-warm)" }}
    >
      <div className="container mx-auto flex flex-col items-center gap-5 px-4 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-primary">
          <Clock className="h-3.5 w-3.5" /> Stability-first recommendations
        </span>
        <h2 className="font-display text-3xl font-bold uppercase text-foreground md:text-5xl">
          Schedule a Mobile Home Foundation Support Inspection
        </h2>
        <p className="max-w-xl text-foreground/80 md:text-lg">
          Get a professional evaluation of your pads, piers, and support systems to help protect the
          long-term stability of your manufactured home.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="h-14 px-8 font-bold uppercase tracking-wide shadow-[var(--shadow-elegant)]"
          >
            <Link to="/contact">
              Schedule Service <ArrowRight className="ml-1 h-5 w-5" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-14 px-8 font-bold uppercase tracking-wide"
          >
            <a href={PHONE_HREF}>
              <Phone className="mr-1 h-5 w-5" /> Call Now
            </a>
          </Button>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Also see{" "}
          <Link
            to="/services/mobile-home-leveling"
            className="font-semibold text-primary hover:underline"
          >
            leveling
          </Link>
          ,{" "}
          <Link
            to="/services/foundation-repair"
            className="font-semibold text-primary hover:underline"
          >
            foundation repair
          </Link>
          , or our{" "}
          <Link to="/services" className="font-semibold text-primary hover:underline">
            full service list
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
