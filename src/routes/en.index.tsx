import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, HeartHandshake, Phone, Users, Zap, Gem } from "lucide-react";

import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { PageShell } from "@/components/site/PageShell";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CITY_PAGES_EN } from "@/lib/city-pages-en";
import { EN_CATEGORY, EN_FAQ, EN_SERVICES, EN_VALUES } from "@/lib/en-content";
import { guidesFor } from "@/lib/guides";
import { pageHead } from "@/lib/seo";
import { BRAND, PROJECTS } from "@/lib/site-data";

const TITLE = "MedStudio | Graphic Designer & Web Developer, Casablanca";
const DESCRIPTION =
  "MedStudio, Casablanca: brand identity, logo, print and packaging design, and custom websites. A graphic designer and a web developer, one project. Free quote.";

export const Route = createFileRoute("/en/")({
  head: () => {
    const base = pageHead({ title: TITLE, description: DESCRIPTION, path: "/en", lang: "en" });
    return {
      ...base,
      scripts: [
        ...base.scripts,
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage: "en",
            mainEntity: EN_FAQ.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
          }),
        },
      ],
    };
  },
  component: EnHome,
});

const tel = (p: string) => `tel:${p.replace(/[^\d+]/g, "")}`;
const ICONS = [Users, Zap, Gem, HeartHandshake];
const SELECTED = ["volt", "eclats-de-reves", "luno-food-industry", "balea", "pressing-zerktouni", "hotel-ryad"];

function EnHome() {
  const works = SELECTED.map((s) => PROJECTS.find((p) => p.slug === s)).filter((p) => !!p);
  return (
    <PageShell flush>
      {/* Hero */}
      <section className="surface-deep relative overflow-hidden px-5 pt-44 pb-24 text-center">
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(600px 320px at 50% 0%, oklch(0.73 0.15 40 / 0.22), transparent), radial-gradient(700px 400px at 90% 100%, oklch(0.7 0.1 195 / 0.25), transparent)" }} />
        <div className="relative mx-auto max-w-4xl">
          <img src="/logo-medstudio-light.png" alt="MedStudio – Graphic design" width={1200} height={340} className="mx-auto h-auto w-[min(80vw,520px)]" />
          <h1 className="mt-10 text-3xl font-extrabold leading-tight sm:text-5xl">Graphic designer &amp; web developer in Casablanca, Morocco</h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {BRAND.designer}, graphic designer, and {BRAND.developer}, web developer, build brand identities, printed materials and secure websites for businesses in Morocco and abroad. One brief, one consistent image, from the first sketch to the final screen.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link to="/en/contact" className="btn-gradient rounded-full px-8 py-3.5 text-xs font-medium">Get a free quote</Link>
            <a href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 text-xs font-medium tracking-[0.16em] uppercase">
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp
            </a>
          </div>
          <p className="mt-6 text-xs tracking-[0.18em] text-muted-foreground uppercase">We work in French and English</p>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-3xl font-bold sm:text-4xl">What we do</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {EN_SERVICES.map((s) => (
            <article key={s.key} className="surface-card flex flex-col rounded-lg p-7">
              <h3 className="text-xl font-bold">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
              <ul className="mt-5 space-y-2">
                {s.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link to="/en/services/$slug" params={{ slug: s.landing }} className="mt-6 inline-block text-sm font-semibold underline underline-offset-4">
                Learn more
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Why us */}
      <section className="surface-deep fade-edges [--edge-top:var(--page-bg)] [--edge-bottom:var(--page-bg)]">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">Why MedStudio: one studio, two experts, one project</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {EN_VALUES.map((v, i) => {
              const Icon = ICONS[i] ?? Users;
              return (
                <div key={v.title} className="h-full rounded-3xl border border-border bg-card p-6 backdrop-blur">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--coral)] text-[oklch(0.2_0.045_207)]"><Icon className="h-5 w-5" /></span>
                  <h3 className="mt-4 text-lg font-bold">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Selected work */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-3xl font-bold sm:text-4xl">Selected work</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">Brand identity, packaging, catalogues and websites for companies in food, cosmetics, hospitality, healthcare and retail. Case studies are written in French.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {works.map((p) => (
            <Link key={p.slug} to="/portfolio/$slug" params={{ slug: p.slug }} className="surface-card group overflow-hidden rounded-lg transition-transform hover:-translate-y-1">
              <img src={p.cover} alt={`${p.name} — ${EN_CATEGORY[p.category] ?? p.category}`} loading="lazy" className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="p-4">
                <p className="font-semibold">{p.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">{EN_CATEGORY[p.category] ?? p.category}</p>
              </div>
            </Link>
          ))}
        </div>
        <Link to="/portfolio" className="mt-8 inline-block text-sm font-semibold underline underline-offset-4">See the full portfolio (French)</Link>
      </section>

      {/* Landing pages */}
      <section className="fade-edges [--edge-top:var(--page-bg)] [--edge-bottom:var(--page-bg)] bg-secondary/40">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-3xl font-bold sm:text-4xl">Our services in Casablanca</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CITY_PAGES_EN.map((c) => (
              <Link key={c.slug} to="/en/services/$slug" params={{ slug: c.slug }} className="surface-card rounded-lg p-6 transition-transform hover:-translate-y-1">
                <p className="text-xs tracking-[0.2em] text-primary uppercase">{c.kicker}</p>
                <p className="mt-2 text-lg font-bold">{c.label}</p>
                <p className="mt-2 text-sm text-muted-foreground">{c.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Guides */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-3xl font-bold sm:text-4xl">Practical guides</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {guidesFor("en").slice(0, 3).map((g) => (
            <article key={g.slug} className="surface-card rounded-lg p-6">
              <p className="text-xs tracking-[0.2em] text-primary uppercase">{g.readMin} min read</p>
              <h3 className="mt-2 text-lg font-bold"><Link to="/en/guides/$slug" params={{ slug: g.slug }}>{g.h1}</Link></h3>
              <p className="mt-2 text-sm text-muted-foreground">{g.description}</p>
            </article>
          ))}
        </div>
        <Link to="/en/guides" className="mt-8 inline-block text-sm font-semibold underline underline-offset-4">All guides</Link>
      </section>

      {/* FAQ */}
      <section className="fade-edges [--edge-top:var(--page-bg)] [--edge-bottom:var(--page-bg)] bg-secondary/60">
        <div className="mx-auto max-w-3xl px-5 py-20">
          <h2 className="text-3xl font-bold sm:text-4xl">Frequently asked questions</h2>
          <Accordion type="single" collapsible className="mt-8">
            {EN_FAQ.map((item) => (
              <AccordionItem key={item.question} value={item.question}>
                <AccordionTrigger className="text-left text-base font-semibold">{item.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Contact */}
      <section className="surface-deep fade-edges [--edge-top:var(--page-bg)]">
        <div className="mx-auto max-w-3xl px-5 py-20 text-center">
          <h2 className="text-3xl font-bold sm:text-5xl">Let's talk about your project</h2>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground">A logo, a redesign, an online store or a print campaign? Describe what you need and we will come back with a clear proposal and a precise timeline.</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/en/contact" className="btn-gradient rounded-full px-8 py-3.5 text-xs font-medium">Get a free quote</Link>
            <a href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 text-xs font-medium tracking-[0.16em] uppercase"><WhatsAppIcon className="h-4 w-4" /> WhatsApp</a>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm">
            <a href={tel(BRAND.phoneDesign)} className="inline-flex items-center gap-2"><Phone className="h-4 w-4" /> <span className="whitespace-nowrap font-medium">{BRAND.phoneDesign}</span> <span className="text-muted-foreground">· Mohamed, designer</span></a>
            <a href={tel(BRAND.phoneDev)} className="inline-flex items-center gap-2"><Phone className="h-4 w-4" /> <span className="whitespace-nowrap font-medium">{BRAND.phoneDev}</span> <span className="text-muted-foreground">· Najah, developer</span></a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
