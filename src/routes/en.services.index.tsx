import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { PageShell } from "@/components/site/PageShell";
import { CITY_PAGES_EN } from "@/lib/city-pages-en";
import { EN_SERVICES } from "@/lib/en-content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/en/services/")({
  head: () =>
    pageHead({
      title: "Services: Branding, Web & Print in Casablanca | MedStudio",
      description: "Brand identity, logo, web design and development, online stores, print and packaging in Casablanca, Morocco. Three services, one team.",
      path: "/en/services",
      lang: "en",
    }),
  component: EnServices,
});

function EnServices() {
  return (
    <PageShell>
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="mb-4 inline-flex rounded-full border border-border px-3 py-1 text-xs tracking-[0.2em] text-muted-foreground uppercase">Services</p>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] sm:text-5xl">Three skills, <span className="text-gradient-ember">one point of contact</span></h1>
          <p className="mt-6 max-w-xl text-muted-foreground">Brand identity, web design and development, print and packaging: a graphic designer and a developer working on the same brief.</p>
        </div>
      </section>
      <div className="mx-auto max-w-6xl space-y-6 px-5 py-16">
        {EN_SERVICES.map((s) => (
          <section key={s.key} className="surface-card rounded-xl p-8">
            <h2 className="text-2xl font-bold sm:text-3xl">{s.title}</h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">{s.description}</p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {s.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><span>{f}</span></li>
              ))}
            </ul>
            <Link to="/en/services/$slug" params={{ slug: s.landing }} className="mt-6 inline-block text-sm font-semibold underline underline-offset-4">See this service in Casablanca</Link>
          </section>
        ))}
      </div>
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <h2 className="text-3xl font-bold sm:text-4xl">Our services in Casablanca</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {CITY_PAGES_EN.map((c) => (
            <Link key={c.slug} to="/en/services/$slug" params={{ slug: c.slug }} className="surface-card rounded-lg p-6 transition-transform hover:-translate-y-1">
              <p className="text-xs tracking-[0.2em] text-primary uppercase">{c.kicker}</p>
              <p className="mt-2 text-lg font-bold">{c.label}</p>
              <p className="mt-2 text-sm text-muted-foreground">{c.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
