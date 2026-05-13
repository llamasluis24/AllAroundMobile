import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Phone,
  ShieldCheck,
  Wrench,
  Hammer,
  Home,
  Camera,
  FileCheck,
  ArrowRight,
  Search,
  ClipboardList,
  ListChecks,
  CalendarCheck,
  Star,
  CheckCircle2,
  Users,
  Award,
  Eye,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import heroImg from "@/assets/hero-inspection.jpg";
import workLeveling from "@/assets/work-leveling.avif";
import workUnderhome from "@/assets/work-underhome.jpg";
import workSkirting from "@/assets/work-skirting.jpg";
import workFoundation from "@/assets/work-foundation.jpg";
import { PHONE, PHONE_HREF } from "@/components/site/Header";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mobile Home Leveling, Foundation Repair & Inspections | All Around" },
      {
        name: "description",
        content:
          "Honest mobile home leveling, foundation repair, inspections, and certifications. Family-owned. Accurate on-site estimates. Call today.",
      },
      { property: "og:title", content: "Mobile Home Leveling & Repairs Done Right" },
      {
        property: "og:description",
        content: "Honest inspections, accurate on-site estimates, and work you can trust.",
      },
    ],
  }),
  component: Home_,
});

function Home_() {
  return (
    <>
      <Hero />
      <TrustBar />
      <HowWeWork />
      <Services />
      <WhyUs />
      <Inspections />
      <Gallery />
      <Testimonials />
      <FinalCTA />
    </>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <img
        src={heroImg}
        alt="Well-maintained Southern California mobile home at golden hour"
        width={1920}
        height={1080}
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-hero)" }} />
      <div className="container mx-auto px-4 py-32 md:py-44">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white backdrop-blur">
            <ShieldCheck className="h-3.5 w-3.5" /> Family-Owned · Decades of Experience
          </span>
          <h1 className="mt-6 font-display text-4xl font-bold uppercase leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Trusted Mobile Home Specialists{" "}
            <span className="text-white/95">— Done Right the First Time</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/90 md:text-xl">
            Honest inspections, accurate on-site estimates, and craftsmanship Southern California
            families have trusted for decades.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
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
              className="h-14 border-white/50 bg-white/10 px-8 text-base font-bold uppercase tracking-wide text-white backdrop-blur hover:bg-white hover:text-secondary"
            >
              <a href={PHONE_HREF}>
                <Phone className="mr-1 h-5 w-5" /> {PHONE}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const items = [
    { icon: Users, label: "Family-Owned & Operated" },
    { icon: Award, label: "Decades of Experience" },
    { icon: ShieldCheck, label: "Licensed & Insured" },
    { icon: Eye, label: "Hands-On Inspections" },
  ];
  return (
    <section className="border-b border-border bg-muted/40">
      <div className="container mx-auto grid grid-cols-2 gap-6 px-4 py-10 md:grid-cols-4">
        {items.map((it) => (
          <div key={it.label} className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
              <it.icon className="h-5 w-5" />
            </div>
            <span className="text-sm font-semibold text-foreground md:text-base">{it.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span
        className={`text-xs font-bold uppercase tracking-[0.25em] ${light ? "text-primary" : "text-primary"}`}
      >
        {eyebrow}
      </span>
      <h2
        className={`mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl lg:text-5xl ${light ? "text-white" : "text-foreground"}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base md:text-lg ${light ? "text-white/75" : "text-muted-foreground"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

function HowWeWork() {
  const steps = [
    {
      icon: Search,
      title: "On-Site Inspection",
      desc: "We come out, get under the home, and look at what's actually going on.",
    },
    {
      icon: ClipboardList,
      title: "Detailed Estimate",
      desc: "Clean, professional written estimate delivered on the spot — never handwritten.",
    },
    {
      icon: ListChecks,
      title: "Clear Scope of Work",
      desc: "We explain exactly what your home needs and why — no upselling.",
    },
    {
      icon: CalendarCheck,
      title: "Schedule & Complete",
      desc: "We schedule the work and complete it on time, the right way.",
    },
  ];
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="How We Work"
          title="Straightforward From Start to Finish"
          subtitle="A simple, honest process built around clarity and respect for your time."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className="group relative rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-[var(--shadow-card)]"
            >
              <div className="absolute -top-3 right-4 rounded-md border border-border bg-background px-2 py-0.5 font-display text-xs font-bold text-primary shadow-sm">
                STEP {i + 1}
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold uppercase tracking-tight">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const list = [
    {
      icon: Home,
      title: "Mobile Home Leveling",
      desc: "Restore your home to level — floors, doors, and windows working right again.",
    },
    {
      icon: Hammer,
      title: "Foundation Repair",
      desc: "Piers, supports, and structural fixes done with the right materials.",
    },
    {
      icon: Wrench,
      title: "Skirting",
      desc: "Durable, clean skirting installation and repair to protect your home.",
    },
    {
      icon: Home,
      title: "Awnings",
      desc: "Awning installation and repair for shade and curb appeal.",
    },
    {
      icon: ShieldCheck,
      title: "Pads & Supports",
      desc: "New pads and properly spaced supports to keep your home stable.",
    },
    {
      icon: Wrench,
      title: "General Repairs",
      desc: "Mobile-home-specific repairs from a team that knows these structures.",
    },
  ];
  return (
    <section className="bg-muted/30 py-20 md:py-28">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="What We Do"
          title="Mobile Home Services"
          subtitle="Specialized work — not a general contractor doing mobile homes on the side."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => (
            <div
              key={s.title}
              className="rounded-xl border border-border bg-card p-7 transition-all hover:border-primary hover:shadow-[var(--shadow-card)]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-md border border-border bg-background text-primary shadow-sm">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold uppercase">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild variant="outline" size="lg">
            <Link to="/services">
              View All Services <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const items = [
    "We actually go underneath your home to inspect",
    "We don’t recommend unnecessary work",
    "Clear, honest assessments — every time",
    "Professional, printed estimates (never handwritten)",
    "Deep experience with mobile home structures",
    "Family-owned reputation we protect every day",
  ];
  return (
    <section className="relative py-24 md:py-32" style={{ background: "var(--gradient-warm)" }}>
      <div className="container mx-auto grid items-center gap-14 px-4 lg:grid-cols-2">
        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-accent/60 blur-2xl" />
          <img
            src={workUnderhome}
            alt="Under-home inspection of mobile home foundation"
            loading="lazy"
            width={1024}
            height={1024}
            className="rounded-2xl shadow-[var(--shadow-elegant)]"
          />
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-card p-6 shadow-[var(--shadow-elegant)] ring-1 ring-border md:block">
            <div className="font-display text-4xl font-bold text-primary">20+</div>
            <div className="mt-1 text-sm font-semibold uppercase tracking-wide text-foreground/80">
              Years of hands-on experience
            </div>
          </div>
        </div>
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            <ShieldCheck className="h-3.5 w-3.5" /> Our Promise
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
            We Don't Sell You Work <span className="text-primary">You Don't Need.</span>
          </h2>
          <p className="mt-6 text-lg text-foreground/75">
            A lot of contractors hand you a vague quote and disappear under the home for five
            minutes. We do it differently — we take the time to look, really look, and tell you the
            truth about what your home needs.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {items.map((t) => (
              <li
                key={t}
                className="flex items-start gap-3 rounded-xl bg-card/70 p-3 ring-1 ring-border/60"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span className="text-sm font-medium text-foreground">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Inspections() {
  return (
    <section className="relative isolate overflow-hidden bg-muted/40 py-20 md:py-28">
      <div className="container mx-auto grid items-center gap-12 px-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Inspections & Certifications
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-foreground md:text-5xl">
            Mobile Home Inspections & Certifications for Real Estate Transactions
          </h2>
          <p className="mt-5 max-w-2xl text-muted-foreground md:text-lg">
            We help you understand exactly what your home needs and provide the documentation
            required to move forward with confidence.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              { icon: Eye, t: "Full under-home inspections" },
              { icon: Camera, t: "Photo documentation" },
              { icon: ClipboardList, t: "Clear explanation of findings" },
              { icon: FileCheck, t: "Foundation certifications for financing" },
            ].map((i) => (
              <li key={i.t} className="flex items-start gap-3">
                <i.icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span className="text-foreground/90">{i.t}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-14 px-8 font-bold uppercase tracking-wide">
              <Link to="/contact">
                Request Inspection <ArrowRight className="ml-1 h-5 w-5" />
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
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
            <h3 className="font-display text-xl font-bold uppercase text-primary">
              Working with Realtors
            </h3>
            <p className="mt-3 text-sm text-muted-foreground">
              Closing a mobile home transaction? We provide the foundation certifications and
              documentation lenders, buyers, and sellers need — fast, accurate, and professionally
              formatted.
            </p>
            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" /> HUD-style foundation
                certifications
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" /> Quick turnaround for closings
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" /> Direct communication with agents
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const photos = [
    { src: workLeveling, alt: "Mobile home being leveled with hydraulic jacks" },
    { src: workFoundation, alt: "New foundation piers under mobile home" },
    { src: workSkirting, alt: "Completed mobile home with new skirting" },
  ];
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Real Work"
          title="Before, Under, & After"
          subtitle="A look at the kind of work we do every day — no stock photos."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {photos.map((p) => (
            <div key={p.alt} className="group relative aspect-square overflow-hidden rounded-xl">
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                width={1024}
                height={1024}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const REVIEWS = [
  {
    name: "Lara Silla",
    text: "He was the 4th quote I got for leveling my manufactured home. Other companies wanted to charge 3-4K to replace things, add fancy sounding things that felt unnecessary. Tom was the only one who said nothing needed to be done, but he did catch some major leaks and issues with my water heater. He got his crew in in less than a week. Crew was professional at all times. Leaks fixed, water heater replaced, and they even tightened up and leveled things for free. I HIGHLY recommend.",
  },
  {
    name: "Frank Carpino",
    text: "As others have mentioned, Tom did a great job for a fair price. He inspected the 30 year old modular home I recently purchased and found some items that were missing with my pier supports, the vapor barrier was missing and an issue with a sagging floor. We agreed on the price and scheduled the work. His crew came and found a few other items that they took the time to fix without any additional charge. Tom came back and did his final inspection and even gave me some advice on an issue I was having with my AC. Thanks All Around Mobile!",
  },
  {
    name: "Marjorie Sotero",
    text: "I am the owner of 2 mobile homes. One is my primary residence, and the other I rent. All Around Mobile Home Service is whom I always call for any and all needs I have with my homes. Tom Warren and his employees are professional, courteous and of the highest integrity. I have been 100% satisfied with all of their work. Call All Around Mobile Home Service for all your home's needs. You won't regret it!",
  },
  {
    name: "Don H.",
    text: "We were having problems closing doors and with a musty grey water smell under our modular home and did not know who to call. After talking to Tom on the telephone, my wife liked his answers and decided to use his services even though we live in Ventura County. He performed the inspection and found leaking grey water pipes, corroded jacks, and rotted piers under one side of the house. Tom discussed our options with a written estimate that was more than acceptable. His crew repaired the support and plumbing damage, fixed the vapor barrier, and leveled the complete home all in one day. Tom is honest, friendly, and easy to deal with.",
  },
  {
    name: "Stephen V. Hennenfent",
    text: "All Around Mobile Home Service provides a great experience when you are in need of repairs, additions, setups, or skirting. They do excellent work, very professional, fairly priced, and very timely. You can definitely rely on them to do a great job.",
  },
  {
    name: "Debra Neally",
    text: "I can't even speak highly enough of this company. Tom is absolutely wonderful and knowledgeable. His team that came to do the work are some of the nicest, personable people I have ever met. The work is excellent and they go above and beyond what is necessary.",
  },
  {
    name: "Christina West",
    text: "If I could give this company a 10, I would. They did an awesome job and even stayed after dark to get the job done. I highly recommend them to anyone needing a re-pipe done on their home.",
  },
  {
    name: "Linda M.",
    text: "They actually crawled under my home and showed me photos. Other companies just gave me a price. I felt informed for the first time.",
  },
  {
    name: "Mark T.",
    text: "Fast turnaround on the foundation certification. My buyer's lender accepted everything the first time. I'll keep using them.",
  },
  {
    name: "Carol & Jim",
    text: "Honest people. They told us a few things didn't need replacing — saved us thousands. That's rare.",
  },
];

function ReviewCard({ text, name }: { text: string; name: string }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = text.length > 220;
  const preview = isLong && !expanded ? text.slice(0, 220).trimEnd() + "…" : text;
  return (
    <div className="flex h-full flex-col rounded-2xl border border-border bg-[#FFFDF8] p-7 shadow-[var(--shadow-card)]">
      <div className="flex gap-0.5" style={{ color: "#7B1324" }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-current" />
        ))}
      </div>
      <p className="mt-4 flex-1 text-foreground/90 leading-relaxed">"{preview}"</p>
      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-3 self-start text-sm font-semibold uppercase tracking-wide text-primary hover:underline"
        >
          {expanded ? "Show Less" : "Read More"}
        </button>
      )}
      <div className="mt-6 border-t border-border pt-4">
        <div className="font-display font-bold uppercase tracking-wide">{name}</div>
        <div className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Verified Customer
        </div>
      </div>
    </div>
  );
}

function Testimonials() {
  const autoplay = useRef(
    Autoplay({ delay: 6000, stopOnInteraction: false, stopOnMouseEnter: true }),
  );
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" }, [autoplay.current]);
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    setSnaps(emblaApi.scrollSnapList());
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", () => {
      setSnaps(emblaApi.scrollSnapList());
      onSelect();
    });
  }, [emblaApi]);

  return (
    <section className="bg-muted/30 py-20 md:py-28">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Homeowners Are Saying"
          subtitle="Trusted for honest inspections, fair pricing, and quality mobile home repairs."
        />

        <div className="relative mt-14">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {REVIEWS.map((r) => (
                <div
                  key={r.name}
                  className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/3"
                >
                  <ReviewCard {...r} />
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={scrollPrev}
            aria-label="Previous review"
            className="absolute -left-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-primary shadow-[var(--shadow-card)] transition hover:bg-primary hover:text-primary-foreground md:flex lg:-left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={scrollNext}
            aria-label="Next review"
            className="absolute -right-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-primary shadow-[var(--shadow-card)] transition hover:bg-primary hover:text-primary-foreground md:flex lg:-right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-8 flex items-center justify-center gap-3 md:hidden">
          <button
            onClick={scrollPrev}
            aria-label="Previous review"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-primary"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={scrollNext}
            aria-label="Next review"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-primary"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {snaps.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => scrollTo(i)}
              aria-label={`Go to review ${i + 1}`}
              className={cn(
                "h-2.5 rounded-full transition-all",
                selected === i ? "w-6 bg-primary" : "w-2.5 bg-border hover:bg-primary/40",
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-muted/40 py-20 md:py-28">
      <div className="absolute inset-0 -z-10 opacity-10">
        <img
          src={heroImg}
          alt=""
          width={1920}
          height={1280}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="container mx-auto px-4 text-center">
        <h2 className="mx-auto max-w-3xl font-display text-3xl font-bold uppercase tracking-tight text-foreground md:text-5xl lg:text-6xl">
          Get a Professional Inspection <span className="text-primary">You Can Trust</span>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-muted-foreground md:text-lg">
          Know exactly what your home needs before making a decision.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild size="lg" className="h-14 px-8 font-bold uppercase tracking-wide">
            <Link to="/contact">Schedule Inspection</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-14 px-8 font-bold uppercase tracking-wide"
          >
            <a href={PHONE_HREF}>
              <Phone className="mr-1 h-5 w-5" /> {PHONE}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
