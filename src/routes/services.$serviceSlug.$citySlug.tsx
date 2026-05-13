import type { CityServicePageConfig } from "@/data/cityServicePageTypes";
import { cityServicePageHead } from "@/lib/cityServicePageHead";
import { getCityServicePageConfig } from "@/data/cityServicePageRegistry";
import { CityServiceLandingPage } from "@/components/city-service/CityServiceLandingPage";
import { createFileRoute, notFound } from "@tanstack/react-router";

/**
 * Dynamic local SEO landing pages: `/services/:serviceSlug/:citySlug`
 * Config lookup is in `cityServicePageRegistry`. Unknown pairs → 404.
 */
export const Route = createFileRoute("/services/$serviceSlug/$citySlug")({
  loader: ({ params }) => {
    const page = getCityServicePageConfig(params.serviceSlug, params.citySlug);
    if (!page) throw notFound();
    return { page };
  },
  head: ({ loaderData }) => {
    if (!loaderData?.page) return {};
    return cityServicePageHead(loaderData.page);
  },
  component: CityServiceSlugPage,
});

function CityServiceSlugPage() {
  const { page } = Route.useLoaderData();
  return <CityServiceLandingPage data={page} />;
}
