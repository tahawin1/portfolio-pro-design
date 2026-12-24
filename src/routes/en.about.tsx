import { createFileRoute, Link } from "@tanstack/react-router";

import { PageShell } from "@/components/site/PageShell";
import { EN_VALUES } from "@/lib/en-content";
import { abs, pageHead, SITE_URL } from "@/lib/seo";
import { BRAND } from "@/lib/site-data";

const TITLE = `About ${BRAND.owner} | ${BRAND.name}, Casablanca`;
const DESCRIPTION = "MedStudio: Mohamed Nassik, graphic designer, and Najah Taha, web developer and cybersecurity engineer, in Casablanca. From logo to secure website.";

export const Route = createFileRoute("/en/about")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/en/about",
      lang: "en",
      jsonLd: [{ "@context": "https://schema.org", "@type": "AboutPage", name: TITLE, url: abs("/en/about"), inLanguage: "en", about: { "@id": `${SITE_URL}/#business` } }],
    }),
  component: EnAbout,
});

const STEPS = [
  { title: "Discovery call", text: "A conversation to understand your business, goals and constraints, without jargon." },
  { title: "Approved mockup", text: "Logo, materials or website mockup: you approve the direction before any production." },
  { title: "Creation and development", text: "Each in their field: identity and print on the design side, a secure website on the development side." },
  { title: "Delivery and follow-up", text: "Print-ready files, a live website, then follow-up to keep a consistent image." },
];

function EnAbout() {
  return (
    <PageShell>
      <section className="border-b border-border">
        <div className="mx-auto max-w-4xl px-5 py-16 md:py-20">
          <p className="mb-4 inline-flex rounded-full border border-border px-3 py-1 text-xs tracking-[0.2em] text-muted-foreground uppercase">About</p>
          <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-5xl">A graphic designer and a developer, <span className="text-gradient-ember">one project</span></h1>
          <p className="mt-6 leading-relaxed text-muted-foreground">In {BRAND.city}, {BRAND.designer} and {BRAND.developer} support Moroccan brands end to end: from creating a logo to putting a website online, including all the printed materials you use every day.</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">One brief, one consistent identity from the first visual to the last screen, and a website built with the right security reflexes. We work in French and English.</p>
        </div>
      </section>
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-16 md:grid-cols-2">
          <article className="surface-card rounded-lg p-8">
            <p className="text-xs tracking-[0.2em] text-primary uppercase">Graphic designer</p>
            <h2 className="mt-3 text-2xl font-bold">{BRAND.designer}</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Brand identity, print and packaging. He gives each brand a consistent image, from the logo to the brand guidelines, from brochures to print-ready labels.</p>
            <a href={`tel:${BRAND.phoneDesign.replace(/\s/g, "")}`} className="mt-6 inline-block text-sm font-semibold">{BRAND.phoneDesign}</a>
          </article>
          <article className="surface-card rounded-lg p-8">
            <p className="text-xs tracking-[0.2em] text-primary uppercase">Web developer</p>
            <h2 className="mt-3 text-2xl font-bold">{BRAND.developer}</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Trained as a cybersecurity engineer, he builds showcase websites, online stores and custom applications, with HTTPS, protected forms and customer data handled carefully from the design stage.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <a href={`tel:${BRAND.phoneDev.replace(/\s/g, "")}`} className="font-semibold">{BRAND.phoneDev}</a>
              <a href={BRAND.developerSite} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">najahweb.ma</a>
            </div>
          </article>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-3xl font-bold sm:text-4xl">How we work</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <div key={s.title} className="surface-card rounded-lg p-6">
              <span className="font-display text-3xl font-extrabold text-gradient-ember">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="fade-edges [--edge-top:var(--page-bg)] [--edge-bottom:var(--page-bg)] bg-secondary/60">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-2xl font-bold sm:text-3xl">What guides our work</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {EN_VALUES.map((v) => (
              <div key={v.title}><h3 className="font-bold">{v.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p></div>
            ))}
          </div>
          <Link to="/en/contact" className="btn-gradient mt-10 inline-block rounded-full px-7 py-3 text-sm font-semibold">Discuss your project</Link>
        </div>
      </section>
    </PageShell>
  );
}
