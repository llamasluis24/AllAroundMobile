import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Phone,
  ArrowRight,
  ShieldCheck,
  Hammer,
  Sun,
  CloudRain,
  Paintbrush,
  Wrench,
  TriangleAlert,
  PanelsTopLeft,
  AppWindow,
  PanelTop,
  BadgeCheck,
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
import imgAwningHero from "@/assets/awning-hero-new.png";
import imgAwningWhy from "@/assets/awning-user-02.png";
import imgAwningGallery01 from "@/assets/awning-user-03.png";
import imgAwningGallery02 from "@/assets/awning-user-04.png";
import imgAwningGallery03 from "@/assets/awning-user-05.png";
import imgAwningGallery04 from "@/assets/awning-user-06.png";

export const Route = createFileRoute("/services/awnings")({
  head: () => ({
    meta: [
      {
        title:
          "Mobile Home Awning Installation & Repair in Southern California | All Around Mobile Home Services",
      },
      {
        name: "description",
        content:
          "Mobile home awning installation and repair: entry awnings, patio covers, window awnings, reinforcement, and weather-resistant materials across Southern California.",
      },
      {
        property: "og:title",
        content: "Mobile Home Awning Installation & Repair",
      },
      {
        property: "og:description",
        content:
          "Protect entryways, windows, patios, and walkways with durable awnings installed specifically for manufactured homes.",
      },
      { property: "og:image", content: "/src/assets/awning-hero-new.png" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/services/awnings") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Mobile Home Awning Installation and Repair",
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
            "Awning installation, repair, reinforcement, and replacement for manufactured and mobile homes.",
        }),
      },
    ],
  }),
  component: AwningsPage,
});

function AwningsPage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <WhyAwningsMatter />
      <CommonProblems />
      <AwningsOptions />
      <InstallationProcess />
      <NoSalesPressure />
      <Gallery />
      <Benefits />
      <FAQ />
      <ServiceAreasSection serviceSlug="awnings" />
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
              <span className="text-foreground/80">Awnings</span>
            </nav>

            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              Protection • Shade • Curb Appeal
            </span>

            <h1 className="mt-5 font-display text-4xl font-bold uppercase leading-[1.06] tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Mobile Home Awning
              <br />
              Installation &amp; Repair
            </h1>

            <p className="mt-5 max-w-2xl text-lg text-muted-foreground md:text-xl">
              Protect your entryways, windows, patios, and walkways with professionally installed
              mobile home awnings. We install durable aluminum and metal awnings designed to improve
              comfort, reduce weather exposure, and enhance the appearance of your home.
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
                src={imgAwningHero}
                alt="Manufactured home exterior with a clean awning over the entry"
                width={960}
                height={720}
                className="aspect-[4/3] h-auto w-full object-cover object-center sm:aspect-[16/10] lg:aspect-[5/4]"
                decoding="async"
                fetchPriority="high"
              />
              <figcaption className="border-t border-border bg-muted/20 px-4 py-3 text-center text-xs font-medium text-muted-foreground lg:text-left">
                Entry coverage that improves comfort and protects high-traffic areas.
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
    { icon: BadgeCheck, label: "Built for manufactured homes" },
    { icon: CloudRain, label: "Weather-resistant materials" },
    { icon: Wrench, label: "Repair & replacement services" },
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

function WhyAwningsMatter() {
  const bullets = [
    "Helps reduce heat and sun exposure",
    "Protects entry doors and stairs from rain",
    "Reduces fading on siding and windows",
    "Adds shade to patios and sitting areas",
    "Improves curb appeal and exterior appearance",
    "Helps prevent slippery entryways during storms",
    "Creates more usable outdoor space",
  ];

  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto grid items-center gap-12 px-4 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 lg:order-1">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Why it matters
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-foreground md:text-4xl">
            Why Mobile Home Awnings Matter
          </h2>
          <p className="mt-5 text-foreground/85 md:text-lg">
            Awnings do more than improve appearance — they help protect doors, windows, patios, and
            walkways from sun, rain, and long-term weather exposure. Properly installed awnings can
            extend the life of exterior surfaces while making everyday access safer and more
            comfortable.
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
            <strong className="font-display uppercase tracking-wide text-primary">Heads-up:</strong>{" "}
            Loose or damaged awnings can become safety hazards during strong winds and storms if not
            properly secured.
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-card)]">
            <img
              src={imgAwningWhy}
              alt="Residential entry with awning providing shaded coverage"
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
    { icon: PanelsTopLeft, t: "Loose or sagging awnings" },
    { icon: TriangleAlert, t: "Rust or corrosion damage" },
    { icon: Hammer, t: "Bent aluminum framing" },
    { icon: CloudRain, t: "Roof leaks near mounting points" },
    { icon: TriangleAlert, t: "Storm or wind damage" },
    { icon: Sun, t: "Faded or outdated awning panels" },
  ];
  return (
    <section className="bg-muted/35 py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Common issues
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase text-foreground md:text-4xl">
            Common Awning Issues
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

function AwningsOptions() {
  const options: { icon: LucideIcon; title: string; bullets: string[] }[] = [
    {
      icon: PanelTop,
      title: "Aluminum awnings",
      bullets: [
        "Lightweight",
        "Rust-resistant",
        "Popular for entryways",
        "Long-lasting exterior protection",
      ],
    },
    {
      icon: PanelsTopLeft,
      title: "Patio awnings",
      bullets: [
        "Shade for outdoor seating",
        "Great for larger exterior spaces",
        "Helps reduce heat buildup",
      ],
    },
    {
      icon: AppWindow,
      title: "Window awnings",
      bullets: [
        "Helps block direct sunlight",
        "Improves interior cooling efficiency",
        "Adds exterior detail",
      ],
    },
    {
      icon: Hammer,
      title: "Metal support systems",
      bullets: ["Reinforced framing", "Better wind resistance", "Increased structural stability"],
    },
    {
      icon: Paintbrush,
      title: "Custom color & trim options",
      bullets: ["Match siding colors", "Decorative trim selections", "Improved curb appeal"],
    },
  ];

  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Options
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase text-foreground md:text-4xl">
            Awning Options &amp; Materials
          </h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {options.map((o) => (
            <div
              key={o.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] transition-all hover:border-primary/25"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <o.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-sm font-bold uppercase tracking-wide text-foreground">
                {o.title}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {o.bullets.map((b) => (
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

function InstallationProcess() {
  const steps = [
    {
      title: "On-site inspection & measurements",
      desc: "We confirm coverage goals and take precise measurements for a clean fit.",
    },
    {
      title: "Material & awning style selection",
      desc: "We match the awning type to your entry, patio, or window needs.",
    },
    {
      title: "Mounting surface preparation",
      desc: "We prep attachment points so the install is secure and weather-ready.",
    },
    {
      title: "Frame installation & reinforcement",
      desc: "We set the frame and add reinforcement where wind loads demand it.",
    },
    {
      title: "Awning panel installation",
      desc: "Panels are installed straight and finished for a clean exterior appearance.",
    },
    {
      title: "Final inspection & cleanup",
      desc: "We check alignment, fastening, and finish details — then leave the site tidy.",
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
            Our Awning Installation Process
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
            Protection Without The Sales Pressure
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-foreground/85 md:text-lg">
            We focus on practical awning solutions designed specifically for manufactured homes — no
            upsells, no unnecessary replacements, and no confusing pricing.
          </p>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const photos: { src: string; alt: string; caption: string }[] = [
    {
      src: imgAwningHero,
      alt: "Entry awning on a manufactured home",
      caption: "Front-entry awning coverage for stairs and doors",
    },
    {
      src: imgAwningGallery01,
      alt: "Covered patio area with an awning",
      caption: "Covered patio shade to expand usable outdoor space",
    },
    {
      src: imgAwningGallery02,
      alt: "Technician-style reinforcement and support work",
      caption: "Bracket and support reinforcement for stability",
    },
    {
      src: imgAwningGallery03,
      alt: "Awning detail over windows",
      caption: "Window awnings that reduce direct sun and exterior wear",
    },
    {
      src: imgAwningGallery04,
      alt: "Aluminum awning cover installed over a walkway or patio",
      caption: "Shade coverage that improves comfort and weather protection",
    },
  ];

  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Exterior work
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase text-foreground md:text-4xl">
            Awning Installation &amp; Repair Gallery
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Representative exterior work — entry awnings, patio covers, repairs, reinforcements, and
            shade systems.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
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
    { icon: Sun, title: "Improved shade & comfort" },
    { icon: CloudRain, title: "Better weather protection" },
    { icon: Paintbrush, title: "Enhanced curb appeal" },
    { icon: PanelsTopLeft, title: "Reduced exterior wear" },
    { icon: BadgeCheck, title: "Safer entry access during rain" },
    { icon: ShieldCheck, title: "Long-lasting low-maintenance materials" },
  ];
  return (
    <section className="border-t border-border bg-gradient-to-b from-muted/40 to-background py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Benefits
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase text-foreground md:text-4xl">
            Benefits of Updated Awnings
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
      q: "What types of awnings work best for mobile homes?",
      a: "Most homeowners choose aluminum entry awnings and patio covers for durability and low maintenance. Window awnings are also popular for sun control and exterior detail.",
    },
    {
      q: "Can damaged awnings be repaired instead of replaced?",
      a: "Often, yes. If the frame is solid, we can repair brackets, replace panels, reseal mounting points, or reinforce supports. If corrosion or bending is widespread, replacement may be safer and more cost-effective.",
    },
    {
      q: "Do awnings help reduce heat inside the home?",
      a: "They can. By shading doors and windows, awnings reduce direct sun and help keep adjacent interior areas cooler — especially during peak afternoon hours.",
    },
    {
      q: "How long do aluminum awnings last?",
      a: "With proper installation and secure fastening, aluminum awnings can last many years. Lifespan depends on wind exposure, moisture, and how well mounting points are maintained.",
    },
    {
      q: "Can awnings withstand strong winds and storms?",
      a: "Well-installed awnings with proper support and reinforcement are much more storm-resistant. We’ll tell you if yours needs additional bracing or if damage makes it unsafe.",
    },
    {
      q: "Do you install patio and window awnings too?",
      a: "Yes. We install entry, patio, and window awnings, and we can match style and color for a cohesive exterior look.",
    },
  ];

  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto max-w-3xl px-4">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">FAQ</span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase text-foreground md:text-4xl">
            Awning FAQs
          </h2>
        </div>
        <Accordion
          type="single"
          collapsible
          className="mt-10 rounded-xl border border-border bg-card px-4 sm:px-6"
        >
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`aw-${i}`} className="border-border last:border-b-0">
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
          <Clock className="h-3.5 w-3.5" /> Shade and weather coverage
        </span>
        <h2 className="font-display text-3xl font-bold uppercase text-foreground md:text-5xl">
          Schedule a Mobile Home Awning Inspection
        </h2>
        <p className="max-w-xl text-foreground/80 md:text-lg">
          Get professional recommendations for awning installation, repair, reinforcement, or
          replacement tailored to your manufactured home.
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
      </div>
    </section>
  );
}
