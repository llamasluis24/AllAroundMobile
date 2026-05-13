import { CityHubLandingPage } from "@/components/city-hub/CityHubLandingPage";
import { getCityHubPage } from "@/data/cityHubPages";
import { cityHubPageHead } from "@/lib/cityHubPageHead";
import { createFileRoute, notFound } from "@tanstack/react-router";

export const Route = createFileRoute("/locations/$citySlug")({
  loader: ({ params }) => {
    const hub = getCityHubPage(params.citySlug);
    if (!hub) throw notFound();
    return { hub };
  },
  head: ({ loaderData }) => {
    if (!loaderData?.hub) return {};
    return cityHubPageHead(loaderData.hub);
  },
  component: CityHubRoute,
});

function CityHubRoute() {
  const { hub } = Route.useLoaderData();
  return <CityHubLandingPage hub={hub} />;
}
