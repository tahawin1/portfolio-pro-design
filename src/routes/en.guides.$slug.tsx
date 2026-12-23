import { createFileRoute, notFound } from "@tanstack/react-router";

import { GuideView } from "@/components/site/GuidePages";
import { GUIDES } from "@/lib/guides";
import { guideHead } from "@/lib/seo-pages";

export const Route = createFileRoute("/en/guides/$slug")({
  loader: ({ params }) => {
    const g = GUIDES.find((x) => x.slug === params.slug && x.lang === "en");
    if (!g) throw notFound();
    return g;
  },
  head: ({ loaderData }) => (loaderData ? guideHead(loaderData) : {}),
  component: () => <GuideView guide={Route.useLoaderData()} lang="en" />,
});
