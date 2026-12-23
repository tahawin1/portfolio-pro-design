import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { MessageCircle, Phone } from "lucide-react";

import { PageShell } from "@/components/site/PageShell";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CITY_PAGES } from "@/lib/city-pages";
import { abs, breadcrumbJsonLd, pageHead, SITE_URL } from "@/lib/seo";
import { BRAND, PROJECTS } from "@/lib/site-data";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const page = CITY_PAGES.find((p) => p.slug === params.slug);
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const path = `/services/${loaderData.slug}`;
    return pageHead({
      title: loaderData.title,
      description: loaderData.description,
      path,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: loaderData.h1,
          serviceType: loaderData.serviceType,
          description: loaderData.description,
          url: abs(path),
          provider: { "@id": `${SITE_URL}/#business` },
          areaServed: { "@type": "City", name: BRAND.city },
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: loaderData.faq.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        },
        breadcrumbJsonLd([
          { name: "Accueil", path: "/" },
          { name: "Services", path: "/services" },
          { name: loaderData.label, path },
        ]),
      ],
    });
  },
  component: CityPageView,
});

const tel = (p: string) => `tel:${p.replace(/[^\d+]/g, "")}`;

function CityPageView() {
  const page = Route.useLoaderData();
  const projects = page.projects.map((s) => PROJECTS.find((p) => p.slug === s)).filter((p) => !!p);
  const others = CITY_PAGES.filter((p) => p.slug !== page.slug);

  return (
    <PageShell>
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <nav aria-label="Fil d'Ariane" className="mb-6 text-xs text-muted-foreground">
            <Link to="/" className="hover:text-foreground">Accueil</Link> / <Link to="/services" className="hover:text-foreground">Services</Link> / {page.label}
          </nav>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {page.kicker}
          </p>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] sm:text-5xl">{page.h1}</h1>
          <div className="mt-6 max-w-2xl space-y-4 leading-relaxed text-muted-foreground">
            {page.intro.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="btn-gradient rounded-full px-6 py-3 text-sm font-semibold shadow-[var(--shadow-ember)] transition-transform hover:-translate-y-0.5"
            >
              Demander un devis gratuit
            </Link>
            <a
              href={`https://wa.me/${BRAND.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:bg-secondary"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <h2 className="text-3xl font-bold sm:text-4xl">Ce que nous faisons à {BRAND.city}</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {page.offers.map((o) => (
            <div key={o.title} className="surface-card rounded-lg p-6">
              <h3 className="text-lg font-bold">{o.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{o.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <h2 className="text-3xl font-bold sm:text-4xl">Comment ça se passe</h2>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {page.steps.map((s, i) => (
              <li key={s.title} className="surface-card rounded-lg p-6">
                <span className="font-display text-3xl font-extrabold text-gradient-ember">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <h2 className="text-3xl font-bold sm:text-4xl">Exemples de réalisations</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((p) => (
            <Link
              key={p.slug}
              to="/portfolio/$slug"
              params={{ slug: p.slug }}
              className="surface-card group overflow-hidden rounded-lg transition-transform hover:-translate-y-1"
            >
              <img
                src={p.cover}
                alt={`${p.name} — ${p.category}`}
                loading="lazy"
                className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="p-4">
                <p className="text-sm font-semibold">{p.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">{p.category}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-secondary/60">
        <div className="mx-auto max-w-3xl px-5 py-16 md:py-20">
          <h2 className="text-3xl font-bold sm:text-4xl">Questions fréquentes</h2>
          <Accordion type="single" collapsible className="mt-8">
            {page.faq.map((item) => (
              <AccordionItem key={item.question} value={item.question}>
                <AccordionTrigger className="text-left text-base font-semibold">{item.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Parlons de votre projet à {BRAND.city}</h2>
            <p className="mt-4 text-muted-foreground">
              Devis gratuit, réponse rapide. Décrivez votre besoin par téléphone ou par WhatsApp.
            </p>
            <div className="mt-6 space-y-3 text-sm">
              <a href={tel(BRAND.phoneDesign)} className="flex items-center gap-2 font-semibold">
                <Phone className="h-4 w-4" /> {BRAND.phoneDesign} <span className="font-normal text-muted-foreground">· {BRAND.designer}, infographiste</span>
              </a>
              <a href={tel(BRAND.phoneDev)} className="flex items-center gap-2 font-semibold">
                <Phone className="h-4 w-4" /> {BRAND.phoneDev} <span className="font-normal text-muted-foreground">· {BRAND.developer}, développeur</span>
              </a>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Nos autres services à {BRAND.city}</h2>
            <ul className="mt-4 space-y-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link to="/services/$slug" params={{ slug: o.slug }} className="underline underline-offset-4 hover:text-primary">
                    {o.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
