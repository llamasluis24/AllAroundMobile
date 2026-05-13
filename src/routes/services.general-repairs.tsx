import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Clock,
  Hammer,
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
import imgHero from "@/assets/general-repair-user-01.png";
import imgWhy from "@/assets/general-repair-user-02.png";
import imgServiceFloor from "@/assets/general-repair-user-03.png";
import imgServiceExterior from "@/assets/general-repair-user-04.png";
import imgServiceSkirting from "@/assets/general-repair-user-05.png";
import imgServiceSupport from "@/assets/general-repair-user-06.png";
import imgServiceMoisture from "@/assets/general-repair-user-07.png";
import imgServiceMaintenance from "@/assets/general-repair-user-08.png";
import imgGallery01 from "@/assets/general-repair-user-09.png";
import imgGallery02 from "@/assets/general-repair-user-10.png";
import imgGallery03 from "@/assets/general-repair-user-11.png";
import imgGallery04 from "@/assets/general-repair-user-12.png";

export const Route = createFileRoute("/services/general-repairs")({
  head: () => ({
    meta: [
      {
        title:
          "General Mobile Home Repair Services in Southern California | All Around Mobile Home Services",
      },
      {
        name: "description",
        content:
          "General mobile home repair services across Southern California: interior and exterior repairs, skirting fixes, moisture-related repairs, and practical maintenance — designed specifically for manufactured homes.",
      },
      {
        property: "og:title",
        content: "General Mobile Home Repair Services",
      },
      {
        property: "og:description",
        content:
          "From everyday wear to bigger concerns, get honest recommendations and mobile-home-specific repair solutions.",
      },
      { property: "og:image", content: "/src/assets/general-repair-user-01.png" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/services/general-repairs") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "General Mobile Home Repair Services",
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
            "General repair services for manufactured homes including interior and exterior repairs, skirting repairs, moisture-related corrections, and practical maintenance.",
        }),
      },
    ],
  }),
  component: GeneralRepairsPage,
});

function GeneralRepairsPage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <WhySpecializedRepairs />
      <CommonProblems />
      <RepairServices />
      <Process />
      <NoSalesPressure />
      <Gallery />
      <Benefits />
      <FAQ />
      <ServiceAreasSection serviceSlug="general-mobile-home-repairs" />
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
              <span className="text-foreground/80">General repairs</span>
            </nav>

            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              REPAIRS • MAINTENANCE • MANUFACTURED HOMES
            </span>

            <h1 className="mt-5 font-display text-4xl font-bold uppercase leading-[1.06] tracking-tight text-foreground sm:text-5xl md:text-6xl">
              General Mobile Home
              <br />
              Repair Services
            </h1>

            <p className="mt-5 max-w-2xl text-lg text-muted-foreground md:text-xl">
              From structural concerns to exterior repairs and everyday wear, we provide honest
              mobile home repair services designed specifically for manufactured homes throughout
              Southern California.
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
                alt="Manufactured home with gloved hands holding repair tools around it — general mobile home repairs"
                className="h-full w-full object-cover"
                width={1200}
                height={820}
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
              <figcaption className="border-t border-border/70 bg-card px-5 py-3 text-xs text-muted-foreground">
                Practical repairs for real manufactured homes — inspected first, explained clearly.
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
      icon: HardHat,
      title: "Manufactured Home Specialists",
      desc: "Repairs built for how mobile homes are constructed.",
    },
    {
      icon: ShieldCheck,
      title: "Honest Repair Recommendations",
      desc: "Clear findings, practical options, no pressure.",
    },
    {
      icon: Wrench,
      title: "Interior & Exterior Repairs",
      desc: "Flooring, trim, skirting, wear, and more.",
    },
    {
      icon: BadgeCheck,
      title: "Licensed & Insured",
      desc: "Professional work with safe jobsite practices.",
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

function WhySpecializedRepairs() {
  const bullets = [
    "Repairs designed specifically for manufactured homes",
    "Interior and exterior repair solutions",
    "Helps prevent long-term structural wear",
    "Improves safety and comfort",
    "Protects property value",
    "Addresses damage before it worsens",
    "Experienced with older and newer manufactured homes",
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-2 lg:items-center lg:gap-12">
        <div className="min-w-0">
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Why Mobile Homes Need Specialized Repairs
          </h2>
          <p className="mt-4 text-muted-foreground">
            Manufactured homes experience many of the same issues as traditional homes — but their
            construction methods, support systems, and materials require repair approaches designed
            specifically for mobile homes.
          </p>
          <p className="mt-4 text-muted-foreground">
            From flooring movement and skirting damage to doors, trim, moisture issues, and support
            concerns, small problems can become larger repairs if left untreated.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span className="text-sm text-foreground/90">{b}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-2xl border border-border bg-muted/40 p-6">
            <div className="flex items-start gap-3">
              <div className="rounded-lg border border-amber-500/20 bg-amber-500/10 p-2 text-amber-700">
                <TriangleAlert className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold uppercase tracking-wide">
                  A practical heads-up
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Small repair issues underneath or around the home can gradually affect flooring,
                  support systems, insulation, and overall stability if ignored.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="min-w-0">
          <figure className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[var(--shadow-soft)] ring-1 ring-primary/5">
            <img
              src={imgWhy}
              alt="Hands using a screwdriver to fasten hardware into wood during a repair"
              className="h-full w-full object-cover"
              width={1200}
              height={840}
              loading="lazy"
              decoding="async"
            />
            <figcaption className="border-t border-border/70 bg-card px-5 py-3 text-xs text-muted-foreground">
              Repairs start with a clear assessment — visible issues and what’s happening
              underneath.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function CommonProblems() {
  const items = [
    { title: "Soft or uneven flooring", icon: Layers },
    { title: "Damaged skirting panels", icon: Hammer },
    { title: "Doors that stick or won’t close", icon: Wrench },
    { title: "Water intrusion or moisture damage", icon: TriangleAlert },
    { title: "Loose trim or siding issues", icon: Hammer },
    { title: "Sagging supports or piers", icon: Layers },
    { title: "Exterior wear & weather damage", icon: ShieldCheck },
    { title: "Aging or deteriorating materials", icon: HardHat },
  ];

  return (
    <section className="border-t border-border bg-muted/20 py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            COMMON MOBILE HOME REPAIR PROBLEMS
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Common Mobile Home Repair Issues
          </h2>
          <p className="mt-4 text-muted-foreground">
            If something feels “off,” these are some of the most common problem areas we evaluate.
          </p>
        </header>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <div
              key={it.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]"
            >
              <div className="inline-flex rounded-xl border border-primary/15 bg-primary/5 p-2 text-primary">
                <it.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-base font-bold uppercase tracking-wide">
                {it.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                We look for the cause, explain what’s driving it, and recommend the right level of
                repair.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RepairServices() {
  const services: {
    title: string;
    bullets: string[];
    image: string;
    alt: string;
  }[] = [
    {
      title: "Floor Repairs",
      bullets: ["Soft spots", "Uneven flooring", "Subfloor concerns"],
      image: imgServiceFloor,
      alt: "Damaged parquet wood floor with buckled tiles and missing slats exposing the subfloor",
    },
    {
      title: "Exterior Repairs",
      bullets: ["Siding", "Trim", "Minor exterior damage"],
      image: imgServiceExterior,
      alt: "Roof and gutter maintenance — hand lifting gutter guard on shingles with debris in the gutter",
    },
    {
      title: "Skirting Repairs",
      bullets: ["Missing panels", "Damaged vents", "Perimeter repairs"],
      image: imgServiceSkirting,
      alt: "Technician installing white vinyl skirting panels along the base of a manufactured home",
    },
    {
      title: "Support Adjustments",
      bullets: ["Minor support corrections", "Stability evaluations", "Pad inspections"],
      image: imgServiceSupport,
      alt: "Technician applying sealant to an interior staircase with a caulking gun",
    },
    {
      title: "Moisture-Related Repairs",
      bullets: [
        "Water-damaged materials",
        "Crawlspace moisture concerns",
        "Ventilation improvements",
      ],
      image: imgServiceMoisture,
      alt: "Pliers adjusting a chrome sink drain trap under a cabinet",
    },
    {
      title: "General Maintenance Repairs",
      bullets: ["Wear-and-tear fixes", "Exterior touch-ups", "Functional repair work"],
      image: imgServiceMaintenance,
      alt: "Technician using a cordless drill to install a white louvered exterior vent on siding",
    },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            GENERAL REPAIR SERVICES
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Repair Services We Provide
          </h2>
          <p className="mt-4 text-muted-foreground">
            A versatile “catch-all” service for homeowners who need real answers and practical
            repairs — not guesswork.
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
                  className="h-full w-full object-cover"
                  width={1200}
                  height={750}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-7">
                <h3 className="font-display text-lg font-bold uppercase tracking-wide">
                  {s.title}
                </h3>
                <ul className="mt-4 grid gap-2">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm text-muted-foreground">
                  We’ll recommend the right fix for your home’s condition — from simple corrections
                  to more involved repairs.
                </p>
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
      title: "On-site inspection & assessment",
      body: "We evaluate the issue you’re noticing and look for related conditions around and underneath the home.",
    },
    {
      title: "Identify visible and underlying issues",
      body: "We check common problem areas so you don’t miss what’s driving the symptoms.",
    },
    {
      title: "Explain repair recommendations clearly",
      body: "You’ll get straightforward options — what matters now, what can wait, and why.",
    },
    {
      title: "Perform repair work safely & efficiently",
      body: "Work is completed with manufactured-home-specific methods and materials when applicable.",
    },
    {
      title: "Inspect completed repairs",
      body: "We re-check function, alignment, and support where relevant.",
    },
    {
      title: "Final walkthrough with homeowner",
      body: "We review what was done and what to watch for next.",
    },
  ];

  return (
    <section className="border-t border-border bg-muted/20 py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            OUR REPAIR PROCESS
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Our Mobile Home Repair Process
          </h2>
          <p className="mt-4 text-muted-foreground">
            A clear, homeowner-friendly process — inspection first, then the right level of repair.
          </p>
        </header>

        <div className="mx-auto mt-12 grid max-w-5xl gap-4">
          {steps.map((s, idx) => (
            <div
              key={s.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/5 font-display text-sm font-bold text-primary">
                  {String(idx + 1).padStart(2, "0")}
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-bold uppercase tracking-wide">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
                </div>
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
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl rounded-2xl border border-border bg-card p-9 text-center shadow-[var(--shadow-soft)]">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            HONEST REPAIRS WITHOUT THE SALES PRESSURE
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Honest Repairs Without The Sales Pressure
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-muted-foreground">
            Some homes need major repairs. Others only need minor corrections and preventative
            maintenance. We focus on practical solutions designed around the actual condition of
            your home.
          </p>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const items = [
    {
      src: imgGallery01,
      alt: "Sealant being applied along a window frame during repair",
      caption: "Weather sealing, trim, and window-related corrections.",
    },
    {
      src: imgGallery02,
      alt: "Cordless drill boring into a textured interior wall",
      caption: "Interior wall repairs, anchors, and functional fixes.",
    },
    {
      src: imgGallery03,
      alt: "Technician using a cordless drill on interior door hardware",
      caption: "Doors, hardware, and everyday wear repairs.",
    },
    {
      src: imgGallery04,
      alt: "Technician with a pipe wrench and loaded tool belt",
      caption: "Prepared, professional repair work from plumbing to general maintenance.",
    },
  ];

  return (
    <section className="border-t border-border bg-muted/20 py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            MOBILE HOME REPAIR GALLERY
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Mobile Home Repair Gallery
          </h2>
          <p className="mt-4 text-muted-foreground">
            Representative repair work — flooring repairs, exterior maintenance, skirting repairs,
            crawlspace corrections, and general manufactured home improvements.
          </p>
        </header>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {items.map((it) => (
            <figure
              key={it.alt}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-muted/30">
                <img
                  src={it.src}
                  alt={it.alt}
                  className="h-full w-full object-cover"
                  width={1200}
                  height={750}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="p-6 text-sm text-muted-foreground">{it.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  const items = [
    { title: "Improved home safety", icon: ShieldCheck },
    { title: "Better long-term stability", icon: Layers },
    { title: "Prevention of larger repair costs", icon: BadgeCheck },
    { title: "Improved comfort & appearance", icon: Hammer },
    { title: "Protection from moisture & weather", icon: TriangleAlert },
    { title: "Extended lifespan of the home", icon: HardHat },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            BENEFITS OF PROFESSIONAL MOBILE HOME REPAIRS
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Benefits of Professional Repairs
          </h2>
          <p className="mt-4 text-muted-foreground">
            The right repairs improve daily livability — and help protect the home long-term.
          </p>
        </header>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <div
              key={it.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]"
            >
              <div className="inline-flex rounded-xl border border-primary/15 bg-primary/5 p-2 text-primary">
                <it.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-base font-bold uppercase tracking-wide">
                {it.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Practical improvements that reduce stress on the home and help prevent future
                issues.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const items = [
    {
      q: "What types of mobile home repairs do you handle?",
      a: "We handle a wide range of mobile-home-specific repairs, including common interior and exterior issues, skirting fixes, support-related corrections, and moisture-related repairs.",
    },
    {
      q: "Do you inspect underneath the home before recommending repairs?",
      a: "When it’s relevant to the issue, yes. Many symptoms (like uneven floors or sticking doors) can be tied to conditions underneath the home, so we inspect what we need to diagnose correctly.",
    },
    {
      q: "Can small repair issues become larger problems over time?",
      a: "They can. Minor moisture intrusion, loosened materials, or small support concerns may gradually affect flooring, insulation, and stability if left unaddressed.",
    },
    {
      q: "Do you work on older manufactured homes?",
      a: "Yes. We’re experienced with both older and newer manufactured homes and tailor recommendations to the home’s construction, age, and current condition.",
    },
    {
      q: "Can you repair both interior and exterior issues?",
      a: "Yes. We can address many common interior and exterior repair needs, and we’ll tell you upfront what’s within scope and what’s not.",
    },
    {
      q: "How do I know what repairs my home actually needs?",
      a: "That’s exactly what an inspection is for. We’ll identify what’s driving the symptoms and explain repair priorities clearly — including what’s urgent and what can wait.",
    },
    {
      q: "Do you provide written estimates?",
      a: "Yes. We provide clear, written recommendations and pricing for the repair work we propose.",
    },
    {
      q: "Do you service Southern California?",
      a: "Yes. We serve homeowners across Southern California, including Riverside, San Diego, Orange, Ventura, and the Inland Empire.",
    },
  ];

  return (
    <section className="border-t border-border bg-muted/20 py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">FAQ</p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
            Mobile Home Repair FAQs
          </h2>
          <p className="mt-4 text-muted-foreground">
            Straight answers for homeowners who aren’t sure where to start.
          </p>
        </header>

        <div className="mx-auto mt-10 max-w-3xl">
          <Accordion type="single" collapsible className="space-y-3">
            {items.map((it) => (
              <AccordionItem
                key={it.q}
                value={it.q}
                className="rounded-2xl border border-border bg-card px-6 shadow-[var(--shadow-card)]"
              >
                <AccordionTrigger className="py-5 text-left font-display text-sm font-bold uppercase tracking-wide">
                  {it.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-sm text-muted-foreground">
                  {it.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="overflow-hidden rounded-2xl border border-border bg-muted/30 shadow-[var(--shadow-soft)]">
          <div className="grid gap-8 p-10 md:grid-cols-2 md:items-center md:gap-10">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                SCHEDULE A MOBILE HOME REPAIR INSPECTION
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
                Start With An Honest Inspection
              </h2>
              <p className="mt-4 text-muted-foreground">
                Get honest recommendations and professional repair solutions designed specifically
                for your manufactured home.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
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

            <div className="min-w-0">
              <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg border border-primary/15 bg-primary/5 p-2 text-primary">
                    <Wrench className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold uppercase tracking-wide">
                      A versatile, homeowner-first service
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      If you’re not sure what category your problem falls under, we’ll help you
                      identify it — then recommend the right fix for your home.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
