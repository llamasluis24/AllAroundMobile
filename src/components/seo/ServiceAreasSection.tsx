import { Link } from "@tanstack/react-router";
import { getAllCityServicePageConfigs } from "@/data/cityServicePageRegistry";
import { servicesHubRegionCities } from "@/data/servicesHubPageContent";

type ServiceAreasSectionProps = {
  /** Must match `CityServicePageConfig.serviceSlug` in the registry. */
  serviceSlug: string;
};

const CITY_SLUG_ORDER = servicesHubRegionCities.map((c) => c.citySlug);

function sortByMainServiceCityOrder(
  pages: ReturnType<typeof getAllCityServicePageConfigs>,
): ReturnType<typeof getAllCityServicePageConfigs> {
  return [...pages].sort((a, b) => {
    const ia = CITY_SLUG_ORDER.indexOf(a.citySlug);
    const ib = CITY_SLUG_ORDER.indexOf(b.citySlug);
    const sa = ia === -1 ? 999 : ia;
    const sb = ib === -1 ? 999 : ib;
    if (sa !== sb) return sa - sb;
    return a.cityName.localeCompare(b.cityName);
  });
}

export function ServiceAreasSection({ serviceSlug }: ServiceAreasSectionProps) {
  const pages = sortByMainServiceCityOrder(
    getAllCityServicePageConfigs().filter((p) => p.serviceSlug === serviceSlug),
  );
  if (pages.length === 0) return null;

  const serviceName = pages[0].serviceName;
  const heading = `${serviceName} Service Areas`;
  const supporting =
    "Choose your city to view local service details, nearby availability, and service-specific information.";

  return (
    <section className="border-t border-border bg-muted/30 py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            SERVICE AREAS
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-foreground md:text-4xl">
            {heading}
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">{supporting}</p>
        </div>
        <ul className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {pages.map((p) => (
            <li key={p.citySlug}>
              <Link
                to="/services/$serviceSlug/$citySlug"
                params={{ serviceSlug: p.serviceSlug, citySlug: p.citySlug }}
                className="flex h-full min-h-[4.25rem] items-center rounded-xl border border-border bg-card p-5 text-left shadow-sm transition-colors hover:border-primary/40 hover:shadow-[var(--shadow-card)]"
              >
                <span className="font-display text-base font-bold tracking-tight text-foreground">
                  {p.cityName}, {p.state}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
