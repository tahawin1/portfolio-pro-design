import { createFileRoute, Link } from "@tanstack/react-router";

import { PageShell } from "@/components/site/PageShell";
import { abs, pageHead, SITE_URL } from "@/lib/seo";
import { BRAND, PROJECTS, STATS, VALUES } from "@/lib/site-data";

const DESCRIPTION =
  "MedStudio : Mohamed Nassik, infographiste, et Najah Taha, développeur web et ingénieur en cybersécurité, à Casablanca. Du logo au site sécurisé.";
const PORTRAIT_IMAGE = "/projects/eclats/couverture-2024-verte.jpg";

export const Route = createFileRoute("/a-propos")({
  head: () => {
    const title = `À propos — ${BRAND.owner} | ${BRAND.name}`;
    return pageHead({
      title,
      description: DESCRIPTION,
      path: "/a-propos",
      jsonLd: [{ "@context": "https://schema.org", "@type": "AboutPage", name: title, url: abs("/a-propos"), about: { "@id": `${SITE_URL}/#business` } }],
    });
  },
  component: AboutPage,
});

const timeline = [
  {
    title: "Appel découverte",
    text: "Un échange pour comprendre votre activité, vos objectifs et vos contraintes, sans jargon.",
  },
  {
    title: "Maquette validée",
    text: "Logo, supports ou maquette du site : vous validez la direction avant toute production.",
  },
  {
    title: "Création et développement",
    text: "Chacun dans son domaine : identité et print côté infographie, site sécurisé côté développement.",
  },
  {
    title: "Livraison et suivi",
    text: "Fichiers prêts à imprimer, site en ligne, puis un suivi pour garder une image cohérente.",
  },
];

const skills = [
  "Illustrator",
  "Photoshop",
  "InDesign",
  "Figma",
  "HTML / CSS",
  "React",
  "WordPress",
  "SEO on-page",
];

function AboutPage() {
  return (
    <PageShell>
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:py-20 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              À propos
            </p>
            <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-5xl">
              Un infographiste et un développeur, <span className="text-gradient-ember">un seul projet</span>
            </h1>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              À {BRAND.city}, {BRAND.designer} et {BRAND.developer} accompagnent les marques marocaines
              de bout en bout : de la création d'un logo à la mise en ligne d'un site web, en passant par
              tous les supports imprimés du quotidien.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Un brief unique, une identité cohérente du premier visuel au dernier écran, et un site
              construit avec les bons réflexes de sécurité.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="btn-gradient rounded-full px-6 py-3 text-sm font-semibold shadow-[var(--shadow-ember)] transition-transform hover:-translate-y-0.5"
              >
                Discutons de votre projet
              </Link>
              <Link
                to="/portfolio"
                className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                Voir le portfolio
              </Link>
            </div>
          </div>
          <img
            src={PORTRAIT_IMAGE}
            alt={`Studio ${BRAND.name} à ${BRAND.city}`}
            className="surface-card w-full rounded-lg object-cover"
          />
        </div>
      </section>

      {/* Team */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-16 md:grid-cols-2">
          <article className="surface-card rounded-lg p-8">
            <p className="text-xs uppercase tracking-[0.2em] text-primary">Infographiste</p>
            <h2 className="mt-3 text-2xl font-bold">{BRAND.designer}</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Identité visuelle, print et packaging. Il donne à chaque marque une image cohérente, du logo
              à la charte graphique, des brochures aux étiquettes prêtes à imprimer.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2 text-xs">
              {["Logo & charte", "Print", "Packaging", "Mockups"].map((t) => (
                <li key={t} className="rounded-full border border-border px-3 py-1">{t}</li>
              ))}
            </ul>
            <a href={`tel:${BRAND.phoneDesign.replace(/\s/g, "")}`} className="mt-6 inline-block text-sm font-semibold">
              {BRAND.phoneDesign}
            </a>
          </article>
          <article className="surface-card rounded-lg p-8">
            <p className="text-xs uppercase tracking-[0.2em] text-primary">Développeur web</p>
            <h2 className="mt-3 text-2xl font-bold">{BRAND.developer}</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Ingénieur en cybersécurité de formation, il crée des sites vitrines, des boutiques en ligne et
              des applications sur mesure, avec HTTPS, formulaires protégés et données clients traitées avec
              rigueur dès la conception.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2 text-xs">
              {["Sites vitrines", "Boutiques en ligne", "Applications", "Cybersécurité"].map((t) => (
                <li key={t} className="rounded-full border border-border px-3 py-1">{t}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <a href={`tel:${BRAND.phoneDev.replace(/\s/g, "")}`} className="font-semibold">
                {BRAND.phoneDev}
              </a>
              <a href={BRAND.developerSite} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                najahweb.ma
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* Stats */}
      <section className="fade-edges [--edge-top:var(--page-bg)] [--edge-bottom:var(--page-bg)] bg-secondary/40">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-14 sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <dt className="font-display text-3xl font-bold text-gradient-ember">{s.value}</dt>
              <dd className="mt-1 text-xs text-muted-foreground">{s.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-3xl font-bold sm:text-4xl">Comment nous travaillons</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {timeline.map((step, i) => (
            <div key={step.title} className="surface-card rounded-lg p-6">
              <span className="font-display text-3xl font-extrabold text-gradient-ember">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-lg font-bold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values + skills */}
      <section className="fade-edges [--edge-top:var(--page-bg)] [--edge-bottom:var(--page-bg)] bg-secondary/60">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Ce qui guide notre travail</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {VALUES.map((v) => (
                <div key={v.title}>
                  <h3 className="font-bold">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Outils & compétences</h2>
            <div className="mt-8 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="surface-card rounded-full px-4 py-2 text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recent work teaser */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-3xl font-bold sm:text-4xl">Quelques réalisations</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PROJECTS.slice(0, 3).map((p) => (
            <Link
              key={p.slug}
              to="/portfolio/$slug"
              params={{ slug: p.slug }}
              className="surface-card group overflow-hidden rounded-lg transition-transform hover:-translate-y-1"
            >
              <img
                src={p.cover}
                alt={p.name}
                loading="lazy"
                className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <p className="p-4 text-sm font-semibold">{p.name}</p>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
