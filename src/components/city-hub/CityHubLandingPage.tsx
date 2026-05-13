import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  MapPin,
  Phone,
  Shield,
  ClipboardList,
  Home,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { NativeFaqList } from "@/components/seo/NativeFaqList";
import { PHONE_HREF } from "@/components/site/Header";
import type { CityHubPageModel } from "@/data/cityHubPages";

export type CityHubLandingPageProps = {
  hub: CityHubPageModel;
};

export function CityHubLandingPage({ hub }: CityHubLandingPageProps) {
  return (
    <>
      <HubHero hub={hub} />
      <ServicesGrid hub={hub} />
      <WhyChoose hub={hub} />
      <CommonIssues hub={hub} />
      <NearbyHubs hub={hub} />
      <HubFaq hub={hub} />
      <FinalCta hub={hub} />
    </>
  );
}

function HubHero({ hub }: CityHubLandingPageProps) {
  return (
    <section className="border-b border-border bg-gradient-to-b from-muted/60 via-background to-background">
      <div className="container mx-auto px-4 py-14 md:py-20 lg:py-24">
        <nav aria-label="Breadcrumb" className="text-xs font-medium text-muted-foreground">
          <Link to="/" className="transition-colors hover:text-primary">
            Home
          </Link>
          <span className="mx-2 text-border" aria-hidden>
            /
          </span>
          <span className="text-foreground/80">Locations</span>
          <span className="mx-2 text-border" aria-hidden>
            /
          </span>
          <span className="text-foreground/80">
            {hub.cityName}, {hub.state}
          </span>
        </nav>
        <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
          {hub.heroEyebrow}
        </span>
        <h1 className="mt-5 max-w-4xl font-display text-4xl font-bold uppercase leading-[1.08] tracking-tight text-foreground sm:text-5xl md:text-6xl">
          {hub.heroHeadline}
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground md:text-xl">
          {hub.heroSupporting}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            asChild
            size="lg"
            className="h-14 px-8 text-base font-bold uppercase tracking-wide shadow-[var(--shadow-elegant)]"
          >
            <Link to="/contact">
              Schedule Service <ArrowRight className="ml-1 h-5 w-5" />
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
    </section>
  );
}

function ServicesGrid({ hub }: CityHubLandingPageProps) {
  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-center font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
          Manufactured Home Services in {hub.cityName}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground md:text-lg">
          Explore locally written pages for each service line — structured for homeowners who want
          crawlspace reality before major spend.
        </p>
        <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {hub.serviceLinks.map((s) => (
            <article
              key={s.href}
              className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)] transition-colors hover:border-primary/35"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                <Building2 className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold uppercase tracking-tight text-foreground">
                {s.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {s.description}
              </p>
              <Link
                to={s.href}
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline"
              >
                {s.title} in {hub.cityName} <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChoose({ hub }: CityHubLandingPageProps) {
  return (
    <section className="border-y border-border bg-muted/25 py-16 md:py-20">
      <div className="container mx-auto px-4">
        <h2 className="mx-auto max-w-3xl text-center font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
          {hub.whyChooseHeading}
        </h2>
        <div className="mx-auto mt-10 grid max-w-6xl gap-5 sm:grid-cols-2">
          {hub.whyChooseItems.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold uppercase tracking-tight text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CommonIssues({ hub }: CityHubLandingPageProps) {
  return (
    <section className="bg-background py-16 md:py-20">
      <div className="container mx-auto max-w-3xl px-4">
        <h2 className="text-center font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
          {hub.commonIssuesHeading}
        </h2>
        {hub.commonIssuesParagraphs.map((p, i) => (
          <p key={i} className="mt-6 text-foreground/85 md:text-lg">
            {p}
          </p>
        ))}
        <p className="mt-6 text-foreground/85 md:text-lg">{hub.localIntro}</p>
      </div>
    </section>
  );
}

function NearbyHubs({ hub }: CityHubLandingPageProps) {
  if (hub.nearbyCities.length === 0) return null;
  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-center font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
          Nearby Service Areas
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground md:text-lg">
          Browse local hubs for neighboring communities — each links into city-specific service
          pages.
        </p>
        <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3 md:gap-4">
          {hub.nearbyCities.map((c) => (
            <li key={c.citySlug}>
              <Link
                to="/locations/$citySlug"
                params={{ citySlug: c.citySlug }}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground shadow-sm transition-colors hover:border-primary/50 hover:text-primary"
              >
                <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden />
                {c.cityName}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function HubFaq({ hub }: CityHubLandingPageProps) {
  return (
    <section className="bg-muted/40 py-16 md:py-20">
      <div className="container mx-auto max-w-3xl px-4">
        <h2 className="text-center font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
          {hub.faqSectionHeading}
        </h2>
        <NativeFaqList items={hub.faqs} />
      </div>
    </section>
  );
}

function FinalCta({ hub }: CityHubLandingPageProps) {
  return (
    <section className="py-20" style={{ background: "var(--gradient-warm)" }}>
      <div className="container mx-auto flex flex-col items-center gap-5 px-4 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-primary">
          <Shield className="h-3.5 w-3.5" /> {hub.cityName}, {hub.state}
        </span>
        <h2 className="font-display text-3xl font-bold uppercase md:text-5xl">
          {hub.finalCtaHeadline}
        </h2>
        <p className="max-w-xl text-foreground/80 md:text-lg">{hub.finalCtaSupporting}</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="h-14 px-8 font-bold uppercase tracking-wide shadow-[var(--shadow-elegant)]"
          >
            <Link to="/contact">
              Get Started <ArrowRight className="ml-1 h-5 w-5" />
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
        <p className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
          <Link
            to="/services"
            className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
          >
            <Home className="h-4 w-4" /> All services
          </Link>
          <span className="hidden sm:inline" aria-hidden>
            ·
          </span>
          <Link
            to="/inspections"
            className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
          >
            <ClipboardList className="h-4 w-4" /> Inspector hub
          </Link>
        </p>
      </div>
    </section>
  );
}
