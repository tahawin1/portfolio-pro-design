import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";

import { IntroSketch } from "@/components/site/IntroSketch";
import { PageShell } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { WorksTrack } from "@/components/site/WorksTrack";
import { BRAND, PROCESS_STEPS, PROJECTS, SERVICES, STATS } from "@/lib/site-data";

const TITLE = "Infographiste & Développeur Freelance à Casablanca | Med Design Studio";
const DESCRIPTION =
  "Mohamed Nassik, infographiste, webdesigner et développeur freelance à Casablanca depuis 10 ans : identité visuelle, print, sites web sur mesure.";
const BAND_IMAGE = "https://hdesign.ma/style/images/art/freelance_maroc.jpg";
const HERO_IMAGE = "https://hdesign.ma/style/images/art/freelance_maroc.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: HERO_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: HERO_IMAGE },
    ],
  }),
  component: Index,
});

const tel = (n: string) => `tel:${n.replace(/\s/g, "")}`;

/** Full-bleed photo whose image drifts slower than the page; fades into the page colour. */
function ParallaxBand({ src, alt, children }: { src: string; alt: string; children: React.ReactNode }) {
  const wrap = useRef<HTMLDivElement | null>(null);
  const img = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const w = wrap.current;
      const i = img.current;
      if (!w || !i) return;
      const r = w.getBoundingClientRect();
      const t = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
      i.style.transform = `translate3d(0,${t * -12}%,0) scale(1.2)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={wrap} className="relative h-[85vh] min-h-[480px] overflow-hidden">
      <img ref={img} src={src} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[30%_88%] will-change-transform" />
      <div aria-hidden className="absolute inset-0 bg-[oklch(0.5_0.085_50)] mix-blend-multiply opacity-70" />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, var(--background) 0%, transparent 22%, transparent 55%, var(--background) 100%)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 px-6 pb-14 sm:px-12">{children}</div>
    </div>
  );
}


function Index() {
  const [introKey, setIntroKey] = useState(0);

  return (
    <PageShell flush>
      {/* Intro / hero */}
      <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-36 pb-24 text-center">
        <div key={introKey} className="w-full">
          <IntroSketch />
          <h1 className="fade-up mt-10 text-2xl tracking-[0.22em] sm:text-5xl sm:tracking-[0.3em]" style={{ "--d": "3.2s" } as React.CSSProperties}>
            {BRAND.name}
          </h1>
          <p className="fade-up tracked mt-4 text-[11px] opacity-80 sm:text-xs" style={{ "--d": "3.5s" } as React.CSSProperties}>
            Infographiste &amp; développeur · {BRAND.city}
          </p>
          <a
            href="#bienvenue"
            aria-label="Défiler vers le contenu"
            className="fade-up mx-auto mt-8 block w-fit"
            style={{ "--d": "3.9s" } as React.CSSProperties}
          >
            <svg viewBox="0 0 24 48" className="bob h-12 w-6" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M12 2v42M4 36l8 9 8-9" />
            </svg>
          </a>
        </div>
        <button
          onClick={() => setIntroKey((k) => k + 1)}
          className="tracked absolute bottom-5 left-5 border border-border px-4 py-2.5 text-[10px] opacity-80 transition-opacity hover:opacity-100"
        >
          Rejouer l'intro
        </button>
      </section>

      {/* Welcome */}
      <section id="bienvenue" className="mx-auto grid max-w-6xl gap-10 px-6 py-24 sm:py-32 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="tracked text-[11px] opacity-75">Bienvenue</p>
          <h2 className="mt-4 text-3xl leading-[1.25] sm:text-5xl">
            Des marques et des sites,
            <br />
            conçus avec soin.
          </h2>
        </Reveal>
        <Reveal delay={150} className="lg:pt-10">
          <p className="max-w-lg text-lg leading-relaxed font-light">
            {BRAND.owner}, infographiste, webdesigner et développeur freelance à {BRAND.city}.
            Identité visuelle, print et sites web sur mesure : un seul interlocuteur, de la première idée à la mise en ligne.
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label}>
                <dt className="font-display text-3xl">{s.value}</dt>
                <dd className="tracked mt-2 text-[10px] leading-relaxed opacity-75">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* Atmosphere band */}
      <ParallaxBand src={BAND_IMAGE} alt="Palette de peinture, pinceaux et tubes : l'atelier créatif">
        <Reveal>
          <h2 className="max-w-3xl text-2xl leading-snug sm:text-4xl">
            Une identité forte,
            <br />
            des supports qui prennent leur temps.
          </h2>
        </Reveal>
      </ParallaxBand>

      {/* Signatures: services */}
      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <Reveal>
          <p className="tracked text-[11px] opacity-75">Signatures</p>
        </Reveal>
        <ul className="mt-8 divide-y divide-border border-y border-border">
          {SERVICES.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={i * 90}>
              <Link
                to="/services"
                className="group grid items-center gap-4 py-8 sm:grid-cols-[1fr_1.2fr_auto] sm:gap-10"
              >
                <h3 className="text-2xl transition-transform duration-500 group-hover:translate-x-2 sm:text-3xl">
                  {s.title}
                </h3>
                <p className="max-w-md text-sm leading-relaxed text-muted-foreground">{s.short}</p>
                <span aria-hidden className="text-2xl transition-transform duration-500 group-hover:translate-x-2">
                  ⟶
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Works: pinned horizontal scroll */}
      <WorksTrack projects={PROJECTS} />

      {/* Process */}
      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <Reveal>
          <p className="tracked text-[11px] opacity-75">Méthode</p>
          <h2 className="mt-4 max-w-2xl text-3xl leading-[1.25] sm:text-5xl">Comment ça se passe.</h2>
        </Reveal>
        <div className="mt-14 grid gap-px overflow-hidden rounded-[2rem] border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, i) => (
            <Reveal key={step.title} delay={i * 100} className="bg-background p-8">
              <span className="font-display text-4xl opacity-60">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 text-lg">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="mx-auto max-w-6xl px-6 pb-28 sm:pb-36">
        <Reveal className="glass rounded-[2.5rem] px-8 py-16 text-center sm:px-16 sm:py-24">
          <p className="tracked text-[11px] opacity-75">Contact</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl leading-[1.25] sm:text-5xl">
            Parlons de votre projet.
          </h2>
          <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
            Un logo, une refonte, un site e-commerce ou une campagne print ? Décrivez votre besoin, je reviens vers vous avec une proposition claire et un délai précis.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="btn-gradient rounded-full px-8 py-3.5 text-xs font-medium">
              Demander un devis
            </Link>
            <a
              href={`https://wa.me/${BRAND.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="tracked inline-flex items-center gap-2 rounded-full border border-border px-8 py-3.5 text-xs transition-colors hover:bg-secondary"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 text-sm sm:flex-row sm:gap-10">
            <a href={tel(BRAND.phoneDesign)} className="inline-flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span className="tracked text-[10px] opacity-75">Infographiste</span>
              <span className="font-medium">{BRAND.phoneDesign}</span>
            </a>
            <a href={tel(BRAND.phoneDev)} className="inline-flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span className="tracked text-[10px] opacity-75">Développeur</span>
              <span className="font-medium">{BRAND.phoneDev}</span>
            </a>
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}
