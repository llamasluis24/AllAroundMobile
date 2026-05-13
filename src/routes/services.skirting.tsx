import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Phone,
  ArrowRight,
  CloudSun,
  Sparkles,
  Bug,
  ShieldCheck,
  Droplets,
  Wind,
  AlertTriangle,
  PanelRight,
  Fence,
  Boxes,
  Fan,
  Palette,
  Clock,
  Home,
  CheckCircle2,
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
import imgSkirtingHero from "@/assets/skirting-hero-showcase.png";
import imgSkirtingWhyMatters from "@/assets/skirting-why-matters.png";
import imgSkirtingGallery01 from "@/assets/skirting-gallery-01.png";
import imgSkirtingGallery02 from "@/assets/skirting-gallery-02.png";
import imgSkirtingGallery03 from "@/assets/skirting-gallery-03.png";
import imgSkirtingGallery04 from "@/assets/skirting-gallery-04.png";

export const Route = createFileRoute("/services/skirting")({
  head: () => ({
    meta: [
      {
        title:
          "Mobile Home Skirting Installation & Repair in Southern California | All Around Mobile Home Services",
      },
      {
        name: "description",
        content:
          "Skirting installation and repair for manufactured homes: weather protection, curb appeal, ventilation, and durable vinyl, metal, and composite options across Southern California.",
      },
      {
        property: "og:title",
        content: "Mobile Home Skirting — Protection, Appearance & Efficiency",
      },
      {
        property: "og:description",
        content:
          "Professional skirting installation and repair that improves exterior appearance while protecting your home from moisture, pests, and weather.",
      },
      { property: "og:image", content: "/src/assets/skirting-hero-showcase.png" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/services/skirting") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Mobile Home Skirting Installation and Repair",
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
            "Skirting installation, repair, ventilation, and exterior finish work for manufactured and mobile homes.",
        }),
      },
    ],
  }),
  component: SkirtingPage,
});

function SkirtingPage() {
  return (
    <>
      <Hero />
      <BenefitsBar />
      <WhySkirtingMatters />
      <CommonProblems />
      <SkirtingOptions />
      <InstallationProcess />
      <HonestPositioning />
      <SkirtingGallery />
      <UpdatedSkirtingBenefits />
      <FAQ />
      <ServiceAreasSection serviceSlug="mobile-home-skirting" />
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
              <span className="text-foreground/80">Skirting</span>
            </nav>
            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              <Home className="h-3.5 w-3.5" /> Exterior · protection · curb appeal
            </span>
            <h1 className="mt-5 font-display text-3xl font-bold uppercase leading-[1.08] tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-[2.75rem]">
              Mobile Home Skirting Installation &amp; Repair
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground md:text-xl">
              Protect your manufactured home from moisture, pests, debris, and weather exposure with
              durable skirting solutions designed to improve both appearance and function.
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
                src={imgSkirtingHero}
                alt="Mobile home skirting work: clean vinyl installs, vents and trim, lattice accents, and damaged panels before repair"
                width={960}
                height={720}
                className="aspect-[4/3] h-auto w-full object-cover object-center sm:aspect-[16/10] lg:aspect-[5/4]"
                decoding="async"
                fetchPriority="high"
              />
              <figcaption className="border-t border-border bg-muted/20 px-4 py-3 text-center text-xs font-medium text-muted-foreground lg:text-left">
                Real skirting projects — installs, vents, trim, and perimeter repairs (not a generic
                stock photo).
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

function BenefitsBar() {
  const items: { icon: LucideIcon; label: string }[] = [
    { icon: CloudSun, label: "Weather protection" },
    { icon: Sparkles, label: "Improved curb appeal" },
    { icon: Bug, label: "Pest & debris protection" },
    { icon: ShieldCheck, label: "Durable skirting solutions" },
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

function WhySkirtingMatters() {
  const bullets = [
    "Shields the underside of the home from wind-driven rain and splash-back",
    "Reduces moisture buildup that can affect insulation and floor edge components",
    "Supports better efficiency by limiting unconditioned air intrusion at the perimeter",
    "Blocks rodents, snakes, and small animals from nesting under the home",
    "Gives the home a finished, intentional look from the street",
    "Cuts down leaves, dust, and yard debris collecting in the crawlspace",
    "Helps protect exposed plumbing and utility lines from accidental bumps and UV",
  ];
  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto grid items-center gap-12 px-4 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 lg:order-1">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Why it matters
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-foreground md:text-4xl">
            Why Mobile Home Skirting Matters
          </h2>
          <p className="mt-5 text-foreground/85 md:text-lg">
            Skirting is the working perimeter of your home&apos;s exterior. When it&apos;s tight,
            vented correctly, and in good shape, you get a cleaner look and a more protected
            crawlspace. When panels fail, gaps appear, or ventilation is missing, the space
            underneath is exposed to avoidable wear.
          </p>
          <ul className="mt-8 space-y-3">
            {bullets.map((t) => (
              <li
                key={t.slice(0, 40)}
                className="flex gap-3 text-sm leading-relaxed text-foreground/90 md:text-base"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 rounded-xl border border-dashed border-primary/25 bg-primary/5 px-4 py-3 text-sm text-foreground/85">
            <strong className="font-display uppercase tracking-wide text-primary">Heads-up:</strong>{" "}
            Damaged or missing skirting can expose the crawlspace to long-term moisture, pests, and
            debris issues — often before you notice anything inside the home.
          </p>
        </div>
        <div className="order-1 lg:order-2">
          <div className="overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-card)]">
            <img
              src={imgSkirtingWhyMatters}
              alt="Mobile home exterior with fresh skirting and vents installed"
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
    { icon: PanelRight, t: "Cracked skirting panels" },
    { icon: Fence, t: "Loose or missing sections" },
    { icon: Droplets, t: "Water damage" },
    { icon: Wind, t: "Warping or sagging" },
    { icon: Bug, t: "Animal damage" },
    { icon: CloudSun, t: "Storm damage" },
    { icon: Fan, t: "Improper ventilation" },
    { icon: AlertTriangle, t: "Fading or aging material" },
  ];
  return (
    <section className="bg-muted/35 py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            What we see in the field
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase text-foreground md:text-4xl">
            Common Skirting Problems
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Spotting these early often means a smaller repair instead of a full perimeter redo.
          </p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

function SkirtingOptions() {
  const options: {
    title: string;
    icon: LucideIcon;
    durability: string;
    appearance: string;
    maintenance: string;
    uses: string;
  }[] = [
    {
      title: "Vinyl skirting",
      icon: PanelRight,
      durability: "Strong choice for most climates; resists rot.",
      appearance: "Even panels, wide color range, popular retail look.",
      maintenance: "Wash occasionally; replace individual panels if cracked.",
      uses: "Budget-friendly refreshes, HOA-friendly profiles, large communities.",
    },
    {
      title: "Metal skirting",
      icon: ShieldCheck,
      durability: "Tough against impact; long-lasting when installed correctly.",
      appearance: "Crisp, modern lines; reads “finished” from the curb.",
      maintenance: "Check for dents after storms; touch up scratches if needed.",
      uses: "Wind-prone areas, high-traffic yards, durability-first homeowners.",
    },
    {
      title: "Composite skirting",
      icon: Boxes,
      durability: "Engineered for weather; good rigidity when matched to frame.",
      appearance: "Substantial, low-profile texture options.",
      maintenance: "Inspect attachment points seasonally in expansion climates.",
      uses: "Homeowners who want a step up from basic vinyl aesthetics.",
    },
    {
      title: "Ventilated skirting systems",
      icon: Fan,
      durability: "Depends on material; airflow reduces trapped moisture.",
      appearance: "Looks like standard skirting with discreet vent placement.",
      maintenance: "Keep vents clear of landscape debris and storage.",
      uses: "Crawlspaces that need code-minded airflow without ugly gaps.",
    },
    {
      title: "Decorative trim options",
      icon: Palette,
      durability: "Trim is cosmetic — paired with solid panel material.",
      appearance: "Corners, access doors, and transitions look intentional.",
      maintenance: "Fast checks after wind events on corner pieces.",
      uses: "Resale polish, photo-ready exteriors, custom access layouts.",
    },
  ];
  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Choices that fit your home
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase text-foreground md:text-4xl">
            Skirting Options &amp; Materials
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            We help you match material, ventilation, and trim to how you use the home — not a
            one-size package.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-2 xl:gap-8">
          {options.map((o) => (
            <div
              key={o.title}
              className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] transition-all hover:border-primary/25 md:p-8"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <o.icon className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold uppercase tracking-tight text-foreground">
                    {o.title}
                  </h3>
                  <dl className="mt-4 space-y-3 text-sm">
                    <div>
                      <dt className="font-display text-[0.65rem] font-bold uppercase tracking-widest text-primary">
                        Durability
                      </dt>
                      <dd className="mt-1 text-muted-foreground">{o.durability}</dd>
                    </div>
                    <div>
                      <dt className="font-display text-[0.65rem] font-bold uppercase tracking-widest text-primary">
                        Appearance
                      </dt>
                      <dd className="mt-1 text-muted-foreground">{o.appearance}</dd>
                    </div>
                    <div>
                      <dt className="font-display text-[0.65rem] font-bold uppercase tracking-widest text-primary">
                        Maintenance
                      </dt>
                      <dd className="mt-1 text-muted-foreground">{o.maintenance}</dd>
                    </div>
                    <div>
                      <dt className="font-display text-[0.65rem] font-bold uppercase tracking-widest text-primary">
                        Common use cases
                      </dt>
                      <dd className="mt-1 text-muted-foreground">{o.uses}</dd>
                    </div>
                  </dl>
                </div>
              </div>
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
      title: "Inspect existing skirting & crawlspace exposure",
      desc: "We walk the perimeter, note gaps, venting, and damage, and check what’s exposed underneath.",
    },
    {
      title: "Measure perimeter & support areas",
      desc: "Accurate measurements and photos keep panel cuts clean and corners tight.",
    },
    {
      title: "Remove damaged materials if needed",
      desc: "We pull only what’s failing — not necessarily the whole run — unless replacement is the smart call.",
    },
    {
      title: "Install new skirting panels & ventilation",
      desc: "Panels, access points, and vents are placed for airflow, code-minded spacing, and a straight sight line.",
    },
    {
      title: "Secure trim & finishing details",
      desc: "Corners, top track, and transitions are finished so everything looks intentional up close.",
    },
    {
      title: "Final walkthrough & inspection",
      desc: "You’ll see what changed, where vents are, and how to care for the new perimeter.",
    },
  ];
  return (
    <section className="border-y border-border bg-muted/25 py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            How we work
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase text-foreground md:text-4xl">
            Our Skirting Installation Process
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Straightforward steps, plain language, and no mystery scopes.
          </p>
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

function HonestPositioning() {
  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-8 text-center shadow-sm md:p-10">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Our promise on scope
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold uppercase tracking-tight text-foreground md:text-3xl">
            Protection Without The Sales Pressure
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-foreground/85 md:text-lg">
            Some skirting only needs minor repairs. Other homes benefit from full replacement.
            We&apos;ll explain what we see and recommend the option that makes the most sense for
            your home and budget.
          </p>
        </div>
      </div>
    </section>
  );
}

function SkirtingGallery() {
  const photos: { src: string; alt: string; caption: string }[] = [
    {
      src: imgSkirtingGallery01,
      alt: "Residential exterior with defined landscaping and visible grade line along the home",
      caption: "Clean perimeter lines — finished detail from the sidewalk view",
    },
    {
      src: imgSkirtingGallery02,
      alt: "House exterior with yard and lower wall area at grade",
      caption: "Yard-facing elevations with balanced panel runs and access planning",
    },
    {
      src: imgSkirtingGallery03,
      alt: "Modern home facade with defined lower wall and entry area",
      caption: "Trim-forward details — corners and transitions that look intentional",
    },
    {
      src: imgSkirtingGallery04,
      alt: "Residential street view with roofline and foundation zone visible",
      caption: "Consistent street-side appearance after perimeter updates",
    },
  ];
  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Exterior portfolio
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase text-foreground md:text-4xl">
            Skirting Installation &amp; Repair Gallery
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Representative exterior work — fresh installs, replacements, vents, and trim.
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

function UpdatedSkirtingBenefits() {
  const items = [
    "Cleaner exterior appearance from every angle",
    "Better crawlspace protection from weather and pests",
    "Improved ventilation when panels and vents are spec’d correctly",
    "Reduced pest intrusion along the perimeter",
    "Added weather protection for plumbing and utility lines",
    "Improved insulation efficiency at the skirt line",
    "Helps preserve components you rarely see from inside",
    "Better long-term durability with quality materials",
  ];
  return (
    <section className="border-t border-border bg-gradient-to-b from-muted/40 to-background py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            After the install
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase text-foreground md:text-4xl">
            Benefits Of Updated Skirting
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            The payoff is visible outside — and practical underneath.
          </p>
        </div>
        <ul className="mx-auto mt-12 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((t) => (
            <li
              key={t}
              className="flex gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium leading-snug text-foreground shadow-sm"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    {
      q: "What does mobile home skirting do?",
      a: "Skirting closes the gap between the ground and your home’s frame. It improves appearance, blocks pests and debris, helps manage airflow under the home, and protects plumbing and utilities from casual exposure to the elements.",
    },
    {
      q: "Can damaged skirting cause problems underneath the home?",
      a: "Yes. Gaps or missing sections can invite animals, trap moisture differently than a vented system intends, and allow more dust and heat transfer at the perimeter. Fixing skirting early usually prevents bigger annoyances later.",
    },
    {
      q: "Do you repair small sections or only full replacements?",
      a: "Both. If a few panels or a corner bay are failing, we can often repair or replace targeted areas. If the system is brittle, poorly vented, or cosmetically exhausted, a full replacement may be the better value — we’ll show you why.",
    },
    {
      q: "What type of skirting materials do you install?",
      a: "We work with vinyl, metal, composite, and ventilated systems, plus trim packages that fit your home’s height, ground slope, and access needs.",
    },
    {
      q: "Does skirting help with insulation?",
      a: "Proper skirting reduces drafts and uncontrolled air movement at the perimeter, which supports your insulation’s job. It isn’t a substitute for floor insulation, but it helps the whole system perform more predictably.",
    },
    {
      q: "How long does skirting installation take?",
      a: "Perimeter size and material drive the timeline. Small repairs may finish quickly; full wraps take longer. You’ll get a clear day-range before we start.",
    },
    {
      q: "Do you install ventilation panels?",
      a: "Yes — ventilation is part of a healthy skirting plan. We place vents to support airflow goals without cutting unnecessary holes in your new panels.",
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
          <h2 className="mt-3 font-display text-3xl font-bold uppercase text-foreground md:text-4xl">
            Skirting FAQs
          </h2>
        </div>
        <Accordion
          type="single"
          collapsible
          className="mt-10 rounded-xl border border-border bg-card px-4 sm:px-6"
        >
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`sf-${i}`} className="border-border last:border-b-0">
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
          <Clock className="h-3.5 w-3.5" /> Exterior estimates available
        </span>
        <h2 className="font-display text-3xl font-bold uppercase text-foreground md:text-5xl">
          Schedule a Mobile Home Skirting Inspection
        </h2>
        <p className="max-w-xl text-foreground/80 md:text-lg">
          Protect your home&apos;s crawlspace while improving the appearance and durability of your
          manufactured home.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="h-14 px-8 font-bold uppercase tracking-wide shadow-[var(--shadow-elegant)]"
          >
            <Link to="/contact">
              Schedule Inspection <ArrowRight className="ml-1 h-5 w-5" />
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
          See also{" "}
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
