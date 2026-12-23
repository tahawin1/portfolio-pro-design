import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { PageShell } from "@/components/site/PageShell";
import { CITY_PAGES } from "@/lib/city-pages";
import { CITY_PAGES_EN } from "@/lib/city-pages-en";
import { guidesFor, type Guide } from "@/lib/guides";
import type { Lang } from "@/lib/i18n";

const T = {
  fr: { home: "Accueil", guides: "Guides", min: "min de lecture", cta: "Besoin d'aide pour votre projet ?", ctaText: "Parlez-nous de votre projet : devis gratuit, réponse rapide.", ctaBtn: "Demander un devis gratuit", more: "À lire aussi", indexH1: "Guides pratiques : logo, print, site web et Google", indexIntro: "Des conseils concrets pour réussir votre identité visuelle, vos supports imprimés et votre site web. Rédigés par l'équipe MedStudio à Casablanca.", published: "Publié le", service: "Notre service associé" },
  en: { home: "Home", guides: "Guides", min: "min read", cta: "Need help with your project?", ctaText: "Tell us about your project: free quote, fast reply.", ctaBtn: "Get a free quote", more: "Keep reading", indexH1: "Practical guides: logo, print, website and Google", indexIntro: "Concrete advice to get your brand identity, printed materials and website right. Written by the MedStudio team in Casablanca.", published: "Published on", service: "Related service" },
} as const;

const fmt = (d: string, lang: Lang) => new Date(d).toLocaleDateString(lang === "en" ? "en-GB" : "fr-FR", { day: "numeric", month: "long", year: "numeric" });

export function GuidesIndexView({ lang }: { lang: Lang }) {
  const t = T[lang];
  const en = lang === "en";
  return (
    <PageShell>
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="mb-4 inline-flex rounded-full border border-border px-3 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">{t.guides}</p>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] sm:text-5xl">{t.indexH1}</h1>
          <p className="mt-6 max-w-2xl text-muted-foreground">{t.indexIntro}</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-6 sm:grid-cols-2">
          {guidesFor(lang).map((g) => (
            <article key={g.slug} className="surface-card rounded-lg p-6 transition-transform hover:-translate-y-1">
              <p className="text-xs uppercase tracking-[0.2em] text-primary">
                {g.readMin} {t.min}
              </p>
              <h2 className="mt-2 text-xl font-bold">
                {en ? <Link to="/en/guides/$slug" params={{ slug: g.slug }}>{g.h1}</Link> : <Link to="/guides/$slug" params={{ slug: g.slug }}>{g.h1}</Link>}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{g.description}</p>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

export function GuideView({ guide, lang }: { guide: Guide; lang: Lang }) {
  const t = T[lang];
  const en = lang === "en";
  const landing = (en ? CITY_PAGES_EN : CITY_PAGES).find((p) => p.slug === guide.landing);
  const more = guidesFor(lang).filter((g) => g.slug !== guide.slug).slice(0, 3);
  return (
    <PageShell>
      <article>
        <header className="border-b border-border">
          <div className="mx-auto max-w-3xl px-5 py-16 md:py-20">
            <nav className="mb-6 text-xs text-muted-foreground">
              {en ? <Link to="/en" className="hover:text-foreground">{t.home}</Link> : <Link to="/" className="hover:text-foreground">{t.home}</Link>} /{" "}
              {en ? <Link to="/en/guides" className="hover:text-foreground">{t.guides}</Link> : <Link to="/guides" className="hover:text-foreground">{t.guides}</Link>}
            </nav>
            <h1 className="text-4xl font-extrabold leading-[1.08] sm:text-5xl">{guide.h1}</h1>
            <p className="mt-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {t.published} {fmt(guide.date, lang)} · {guide.readMin} {t.min}
            </p>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{guide.intro}</p>
          </div>
        </header>
        <div className="mx-auto max-w-3xl px-5 py-14">
          {guide.sections.map((s) => (
            <section key={s.h2} className="mb-10">
              <h2 className="text-2xl font-bold sm:text-3xl">{s.h2}</h2>
              {s.paras.map((p) => (
                <p key={p} className="mt-4 leading-relaxed text-muted-foreground">{p}</p>
              ))}
              {s.bullets && (
                <ul className="mt-4 space-y-2">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <div className="surface-card mt-12 rounded-xl p-8">
            <h2 className="text-2xl font-bold">{t.cta}</h2>
            <p className="mt-3 text-muted-foreground">{t.ctaText}</p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              {en ? (
                <Link to="/en/contact" className="btn-gradient rounded-full px-6 py-3 text-sm font-semibold">{t.ctaBtn}</Link>
              ) : (
                <Link to="/contact" className="btn-gradient rounded-full px-6 py-3 text-sm font-semibold">{t.ctaBtn}</Link>
              )}
              {landing &&
                (en ? (
                  <Link to="/en/services/$slug" params={{ slug: landing.slug }} className="text-sm underline underline-offset-4">{t.service} : {landing.label}</Link>
                ) : (
                  <Link to="/services/$slug" params={{ slug: landing.slug }} className="text-sm underline underline-offset-4">{t.service} : {landing.label}</Link>
                ))}
            </div>
          </div>
          <div className="mt-12">
            <h2 className="text-xl font-bold">{t.more}</h2>
            <ul className="mt-4 space-y-2">
              {more.map((g) => (
                <li key={g.slug}>
                  {en ? <Link to="/en/guides/$slug" params={{ slug: g.slug }} className="underline underline-offset-4 hover:text-primary">{g.h1}</Link> : <Link to="/guides/$slug" params={{ slug: g.slug }} className="underline underline-offset-4 hover:text-primary">{g.h1}</Link>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </PageShell>
  );
}
