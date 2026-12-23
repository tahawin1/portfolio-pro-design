import { createFileRoute } from "@tanstack/react-router";

import { GuidesIndexView } from "@/components/site/GuidePages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/en/guides/")({
  head: () => pageHead({ title: "Practical Guides: Logo, Print, Website and Google | MedStudio", description: "Practical guides to choose a logo, prepare print files, build a fast and secure website and set up your Google Business Profile.", path: "/en/guides", lang: "en" }),
  component: () => <GuidesIndexView lang="en" />,
});
