import { createFileRoute, notFound } from "@tanstack/react-router";

import { LandingPageView } from "@/components/site/LandingPage";
import { CITY_PAGES_EN } from "@/lib/city-pages-en";
import { landingHead } from "@/lib/seo-pages";

export const Route = createFileRoute("/en/services/$slug")({
  loader: ({ params }) => {
    const page = CITY_PAGES_EN.find((p) => p.slug === params.slug);
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData }) => (loaderData ? landingHead(loaderData) : {}),
  component: () => <LandingPageView page={Route.useLoaderData()} lang="en" pages={CITY_PAGES_EN} />,
});
