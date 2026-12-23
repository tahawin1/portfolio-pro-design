import { createFileRoute, notFound } from "@tanstack/react-router";

import { LandingPageView } from "@/components/site/LandingPage";
import { CITY_PAGES } from "@/lib/city-pages";
import { landingHead } from "@/lib/seo-pages";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const page = CITY_PAGES.find((p) => p.slug === params.slug);
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData }) => (loaderData ? landingHead(loaderData) : {}),
  component: () => <LandingPageView page={Route.useLoaderData()} lang="fr" pages={CITY_PAGES} />,
});
