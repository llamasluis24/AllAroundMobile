import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import type { ServicesHubRegionCity } from "@/data/servicesHubPageContent";

export type ServicesHubRegionSectionProps = {
  cities: ServicesHubRegionCity[];
};

export function ServicesHubRegionSection({ cities }: ServicesHubRegionSectionProps) {
  return (
    <section className="border-y border-border bg-background py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Local hubs
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-foreground md:text-4xl">
            Mobile Home Services Across Southern California
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Jump to a city hub for localized service pages, internal linking, and neighborhood
            context — each hub links to all nine service lines in that area.
          </p>
        </div>
        <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3 md:gap-4">
          {cities.map((c) => (
            <li key={c.citySlug}>
              <Link
                to="/locations/$citySlug"
                params={{ citySlug: c.citySlug }}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground shadow-sm transition-colors hover:border-primary/50 hover:text-primary"
              >
                <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden />
                {c.label}, CA
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
