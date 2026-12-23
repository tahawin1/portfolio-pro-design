import { createFileRoute } from "@tanstack/react-router";

import { GuidesIndexView } from "@/components/site/GuidePages";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/guides/")({
  head: () => pageHead({ title: "Guides pratiques : logo, print, site web et Google | MedStudio", description: "Guides pratiques pour choisir un logo, préparer vos fichiers d'impression, créer un site rapide et sécurisé et configurer votre fiche Google.", path: "/guides", lang: "fr" }),
  component: () => <GuidesIndexView lang="fr" />,
});
