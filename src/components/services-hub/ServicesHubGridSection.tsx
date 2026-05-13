import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ServicesHubServiceLine } from "@/data/servicesHubPageContent";
import { servicesHubThumbnails } from "@/data/servicesHubThumbnails";

export type ServicesHubGridSectionProps = {
  services: ServicesHubServiceLine[];
};

export function ServicesHubGridSection({ services }: ServicesHubGridSectionProps) {
  return (
    <section className="bg-muted/25 py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            What we do
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-foreground md:text-4xl">
            Mobile Home Services
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Nine dedicated lines — each with local pages across our Southern California hubs when
            you want city-specific context.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-2">
          {services.map((s) => (
            <article
              key={s.id}
              className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-colors hover:border-primary/35 hover:shadow-[var(--shadow-card)]"
            >
              <div className="grid gap-0 sm:grid-cols-[minmax(0,1fr)_140px] sm:items-stretch">
                <div className="flex flex-col p-6 sm:p-7">
                  <h3 className="font-display text-xl font-bold uppercase tracking-tight text-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {s.description}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-border pt-4">
                    {s.bullets.map((b) => (
                      <li key={b} className="text-xs font-medium text-foreground/90 md:text-sm">
                        <span className="mr-2 text-primary" aria-hidden>
                          ·
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <Button
                      asChild
                      className="h-11 w-full font-bold uppercase tracking-wide sm:w-auto"
                    >
                      <Link to={s.route}>
                        Learn more <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
                <div className="relative h-44 border-t border-border bg-muted/40 sm:h-auto sm:border-l sm:border-t-0">
                  <img
                    src={servicesHubThumbnails[s.thumbnailId]}
                    alt={s.thumbnailAlt}
                    width={280}
                    height={200}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
