import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";

import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { PageShell } from "@/components/site/PageShell";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { CityPage } from "@/lib/city-pages";
import { guidesFor } from "@/lib/guides";
import type { Lang } from "@/lib/i18n";
import { BRAND, PROJECTS } from "@/lib/site-data";

const tel = (p: string) => `tel:${p.replace(/[^\d+]/g, "")}`;

const T = {
  fr: {
    crumb: "Fil d'Ariane",
    home: "Accueil",
    services: "Services",
    quote: "Demander un devis gratuit",
    what: `Ce que nous faisons à ${BRAND.city}`,
    how: "Comment ça se passe",
    examples: "Exemples de réalisations",
    faq: "Questions fréquentes",
    talk: `Parlons de votre projet à ${BRAND.city}`,
    talkSub: "Devis gratuit, réponse rapide. Décrivez votre besoin par téléphone ou par WhatsApp.",
    designer: "infographiste",
    developer: "développeur",
    others: `Nos autres services à ${BRAND.city}`,
    guides: "Guides utiles",
    note: "",
  },
  en: {
    crumb: "Breadcrumb",
    home: "Home",
    services: "Services",
    quote: "Get a free quote",
    what: `What we do in ${BRAND.city}`,
    how: "How it works",
    examples: "Examples of our work",
    faq: "Frequently asked questions",
    talk: `Let's talk about your project in ${BRAND.city}`,
    talkSub: "Free quote, fast reply. Describe your needs by phone or on WhatsApp. We work in French and English.",
    designer: "graphic designer",
    developer: "developer",
    others: `Our other services in ${BRAND.city}`,
    guides: "Useful guides",
    note: " (case study in French)",
  },
} as const;

const CATEGORY_EN: Record<string, string> = { "Identité visuelle": "Brand identity", Impression: "Print", "Site web": "Website" };

/** Shared landing page (French and English). */
export function LandingPageView({ page, lang, pages }: { page: CityPage; lang: Lang; pages: CityPage[] }) {
  const t = T[lang];
  const projects = page.projects.map((s) => PROJECTS.find((p) => p.slug === s)).filter((p) => !!p);
  const others = pages.filter((p) => p.slug !== page.slug);
  const guides = guidesFor(lang);
  const related = [...guides.filter((g) => g.landing === page.slug), ...guides.filter((g) => g.landing !== page.slug)].slice(0, 3);
  const en = lang === "en";

  return (
    <PageShell>
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <nav aria-label={t.crumb} className="mb-6 text-xs text-muted-foreground">
            {en ? <Link to="/en" className="hover:text-foreground">{t.home}</Link> : <Link to="/" className="hover:text-foreground">{t.home}</Link>} /{" "}
            {en ? <Link to="/en/services" className="hover:text-foreground">{t.services}</Link> : <Link to="/services" className="hover:text-foreground">{t.services}</Link>} / {page.label}
          </nav>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">{page.kicker}</p>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] sm:text-5xl">{page.h1}</h1>
          <div className="mt-6 max-w-2xl space-y-4 leading-relaxed text-muted-foreground">
            {page.intro.map((x) => (
              <p key={x}>{x}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {en ? (
              <Link to="/en/contact" className="btn-gradient rounded-full px-6 py-3 text-sm font-semibold shadow-[var(--shadow-ember)] transition-transform hover:-translate-y-0.5">{t.quote}</Link>
            ) : (
              <Link to="/contact" className="btn-gradient rounded-full px-6 py-3 text-sm font-semibold shadow-[var(--shadow-ember)] transition-transform hover:-translate-y-0.5">{t.quote}</Link>
            )}
            <a href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:bg-secondary">
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <h2 className="text-3xl font-bold sm:text-4xl">{t.what}</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {page.offers.map((o) => (
            <div key={o.title} className="surface-card rounded-lg p-6">
              <h3 className="text-lg font-bold">{o.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{o.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="fade-edges [--edge-top:var(--page-bg)] [--edge-bottom:var(--page-bg)] bg-secondary/40">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <h2 className="text-3xl font-bold sm:text-4xl">{t.how}</h2>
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
        <h2 className="text-3xl font-bold sm:text-4xl">{t.examples}</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((p) => (
            <Link key={p.slug} to="/portfolio/$slug" params={{ slug: p.slug }} className="surface-card group overflow-hidden rounded-lg transition-transform hover:-translate-y-1">
              <img src={p.cover} alt={`${p.name} — ${en ? (CATEGORY_EN[p.category] ?? p.category) : p.category}`} loading="lazy" className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="p-4">
                <p className="text-sm font-semibold">{p.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {en ? (CATEGORY_EN[p.category] ?? p.category) : p.category}
                  {t.note}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="fade-edges [--edge-top:var(--page-bg)] [--edge-bottom:var(--page-bg)] bg-secondary/60">
        <div className="mx-auto max-w-3xl px-5 py-16 md:py-20">
          <h2 className="text-3xl font-bold sm:text-4xl">{t.faq}</h2>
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
        <div className="grid gap-10 lg:grid-cols-3">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">{t.talk}</h2>
            <p className="mt-4 text-muted-foreground">{t.talkSub}</p>
            <div className="mt-6 space-y-3 text-sm">
              <a href={tel(BRAND.phoneDesign)} className="flex items-center gap-2 font-semibold">
                <Phone className="h-4 w-4" /> {BRAND.phoneDesign} <span className="font-normal text-muted-foreground">· {BRAND.designer}, {t.designer}</span>
              </a>
              <a href={tel(BRAND.phoneDev)} className="flex items-center gap-2 font-semibold">
                <Phone className="h-4 w-4" /> {BRAND.phoneDev} <span className="font-normal text-muted-foreground">· {BRAND.developer}, {t.developer}</span>
              </a>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">{t.others}</h2>
            <ul className="mt-4 space-y-2">
              {others.map((o) => (
                <li key={o.slug}>
                  {en ? (
                    <Link to="/en/services/$slug" params={{ slug: o.slug }} className="underline underline-offset-4 hover:text-primary">{o.label}</Link>
                  ) : (
                    <Link to="/services/$slug" params={{ slug: o.slug }} className="underline underline-offset-4 hover:text-primary">{o.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">{t.guides}</h2>
            <ul className="mt-4 space-y-2">
              {related.map((g) => (
                <li key={g.slug}>
                  {en ? (
                    <Link to="/en/guides/$slug" params={{ slug: g.slug }} className="underline underline-offset-4 hover:text-primary">{g.h1}</Link>
                  ) : (
                    <Link to="/guides/$slug" params={{ slug: g.slug }} className="underline underline-offset-4 hover:text-primary">{g.h1}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
