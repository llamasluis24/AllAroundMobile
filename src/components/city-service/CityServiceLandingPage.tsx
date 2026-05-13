import { Link } from "@tanstack/react-router";
import { ArrowRight, Phone, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PHONE, PHONE_HREF } from "@/components/site/Header";
import type { CityServicePageConfig } from "@/data/cityServicePageTypes";
import { CityServiceLeadForm } from "@/components/city-service/CityServiceLeadForm";
import { NativeFaqList } from "@/components/seo/NativeFaqList";
import {
  cityServiceIntroSemanticClose,
  cityServiceWhyChooseSemanticLead,
  cityServiceNearbySemanticAddon,
  cityServiceFinalCtaSemanticLine,
  enrichCityServiceFaqAnswer,
} from "@/lib/cityServiceSemanticEnhancements";

export type CityServiceLandingPageProps = {
  data: CityServicePageConfig;
};

export function CityServiceLandingPage({ data }: CityServiceLandingPageProps) {
  return (
    <>
      <CityServiceHero data={data} />
      <LocalTrustBar data={data} />
      <LocalIntro data={data} />
      <CommonProblems data={data} />
      <WhatWeDo data={data} />
      <WhyChoose data={data} />
      <NearbyAreas data={data} />
      <FaqSection data={data} />
      <CityServiceLeadForm data={data} />
      <FinalLocalCta data={data} />
    </>
  );
}

function CityServiceHero({ data }: CityServiceLandingPageProps) {
  return (
    <section className="border-b border-border bg-gradient-to-b from-muted/60 via-background to-background">
      <div className="container mx-auto px-4 py-14 md:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-12 xl:gap-16">
          <div className="min-w-0 max-w-xl lg:max-w-none">
            <nav aria-label="Breadcrumb" className="text-xs font-medium text-muted-foreground">
              {data.breadcrumbs.map((crumb, i) => (
                <span key={`${crumb.label}-${i}`}>
                  {i > 0 ? (
                    <span className="mx-2 text-border" aria-hidden>
                      /
                    </span>
                  ) : null}
                  {crumb.href ? (
                    <Link to={crumb.href} className="transition-colors hover:text-primary">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-foreground/80">{crumb.label}</span>
                  )}
                </span>
              ))}
            </nav>
            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              {data.heroEyebrow}
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold uppercase leading-[1.08] tracking-tight text-foreground sm:text-5xl md:text-6xl">
              {data.headline}
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground md:text-xl">
              {data.heroSupporting}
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
            <figure className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]">
              <img
                src={data.heroImageSrc}
                alt={data.heroImageAlt}
                width={960}
                height={720}
                className="aspect-[4/3] h-auto w-full object-cover sm:aspect-[16/10] lg:aspect-[5/4]"
                decoding="async"
                fetchPriority="high"
              />
              <figcaption className="border-t border-border bg-muted/30 px-4 py-3 text-center text-xs font-medium text-muted-foreground lg:text-left">
                {data.heroCaption}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

function LocalTrustBar({ data }: CityServiceLandingPageProps) {
  return (
    <section className="border-y border-border bg-background">
      <div className="container mx-auto grid grid-cols-2 gap-6 px-4 py-8 md:grid-cols-4">
        {data.trustBarItems.map((it) => (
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

function LocalIntro({ data }: CityServiceLandingPageProps) {
  const [p1, p2] = data.localIntroParagraphs;
  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto max-w-3xl px-4">
        <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-foreground md:text-4xl">
          {data.localIntroHeading}
        </h2>
        <p className="mt-6 text-foreground/85 md:text-lg">{p1}</p>
        <p className="mt-4 text-foreground/85 md:text-lg">{p2}</p>
        <p className="mt-4 text-foreground/85 md:text-lg">{cityServiceIntroSemanticClose(data)}</p>
        <p className="mt-4 text-sm text-muted-foreground md:text-base">{data.serviceSummary}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8">
          <Link
            to={data.primaryServicePageUrl}
            className="text-sm font-semibold text-primary underline-offset-4 hover:underline md:text-base"
          >
            Learn more about our {data.serviceName} service
          </Link>
          <Link
            to={data.futureCityHubUrl}
            className="text-sm font-semibold text-primary underline-offset-4 hover:underline md:text-base"
          >
            View all mobile home services in {data.cityName}
          </Link>
        </div>
      </div>
    </section>
  );
}

function CommonProblems({ data }: CityServiceLandingPageProps) {
  return (
    <section className="bg-muted/40 py-16 md:py-20">
      <div className="container mx-auto px-4">
        <h2 className="mx-auto max-w-2xl text-center font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
          {data.commonIssuesHeading}
        </h2>
        <div className="mx-auto mt-10 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.commonIssues.map((item) => (
            <div
              key={item.text}
              className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-sm transition-all hover:border-primary/35"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                <item.icon className="h-5 w-5" />
              </div>
              <p className="text-sm font-semibold leading-snug text-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhatWeDo({ data }: CityServiceLandingPageProps) {
  const mid = Math.ceil(data.whatWeDoItems.length / 2);
  const colA = data.whatWeDoItems.slice(0, mid);
  const colB = data.whatWeDoItems.slice(mid);
  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-center font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
          {data.whatWeDoHeading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground md:text-lg">
          {data.whatWeDoIntro}
        </p>
        <div className="mx-auto mt-10 grid max-w-4xl gap-8 md:grid-cols-2 md:gap-12">
          <ul className="space-y-3">
            {colA.map((t) => (
              <li key={t} className="flex gap-3 text-sm leading-snug text-foreground md:text-base">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <ul className="space-y-3">
            {colB.map((t) => (
              <li key={t} className="flex gap-3 text-sm leading-snug text-foreground md:text-base">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="mx-auto mt-10 max-w-3xl rounded-xl border border-dashed border-primary/30 bg-muted/20 px-5 py-4 text-center text-sm text-foreground/90 md:text-base">
          {data.whatWeDoNote}
        </p>
      </div>
    </section>
  );
}

function WhyChoose({ data }: CityServiceLandingPageProps) {
  return (
    <section className="border-y border-border bg-muted/25 py-16 md:py-20">
      <div className="container mx-auto px-4">
        <h2 className="mx-auto max-w-3xl text-center font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
          {data.whyChooseHeading}
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-center text-muted-foreground md:text-lg">
          {cityServiceWhyChooseSemanticLead(data)}
        </p>
        <div className="mx-auto mt-10 grid max-w-6xl gap-5 sm:grid-cols-2">
          {data.whyChooseItems.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                <item.icon className="h-5 w-5" />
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

function NearbyAreas({ data }: CityServiceLandingPageProps) {
  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-center font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
          {data.nearbySectionHeading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground md:text-lg">
          {data.nearbySectionLead}
          {cityServiceNearbySemanticAddon(data)}
        </p>
        <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3 md:gap-4">
          {data.nearbyCities.map((c) => (
            <li key={c.href}>
              <Link
                to={c.href}
                className="inline-flex rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground shadow-sm transition-colors hover:border-primary/50 hover:text-primary"
              >
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function FaqSection({ data }: CityServiceLandingPageProps) {
  return (
    <section className="bg-muted/40 py-16 md:py-20">
      <div className="container mx-auto max-w-3xl px-4">
        <h2 className="text-center font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
          {data.faqSectionHeading}
        </h2>
        <NativeFaqList
          items={data.faqs}
          getAnswer={(f, i) => enrichCityServiceFaqAnswer(f.answer, data, i)}
        />
      </div>
    </section>
  );
}

function FinalLocalCta({ data }: CityServiceLandingPageProps) {
  return (
    <section className="py-16 md:py-20" style={{ background: "var(--gradient-warm)" }}>
      <div className="container mx-auto flex flex-col items-center gap-5 px-4 text-center">
        <h2 className="font-display text-3xl font-bold uppercase md:text-4xl">
          {data.finalCtaHeadline}
        </h2>
        <p className="max-w-xl text-foreground/80 md:text-lg">
          {data.finalCtaSupporting}
          {cityServiceFinalCtaSemanticLine(data)}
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
            size="lg"
            variant="outline"
            className="h-14 px-8 font-bold uppercase tracking-wide"
          >
            <a href={PHONE_HREF}>
              <Phone className="mr-1 h-5 w-5" /> Call Now
            </a>
          </Button>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          Main service hub:{" "}
          <Link
            to={data.primaryServicePageUrl}
            className="font-semibold text-primary hover:underline"
          >
            {data.serviceName}
          </Link>{" "}
          ·{" "}
          <a href={PHONE_HREF} className="font-semibold text-primary hover:underline">
            {PHONE}
          </a>
        </p>
      </div>
    </section>
  );
}
