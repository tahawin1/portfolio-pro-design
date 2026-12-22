import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";

import { Counter } from "@/components/site/Counter";
import { Magnetic } from "@/components/site/Magnetic";
import { Marquee } from "@/components/site/Marquee";
import { SplitText } from "@/components/site/SplitText";

import { IntroSketch } from "@/components/site/IntroSketch";
import { PageShell } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { WebShowcase } from "@/components/site/WebShowcase";
import { WorksTrack } from "@/components/site/WorksTrack";
import { BRAND, PROCESS_STEPS, PROJECTS, REFERENCES, SERVICES, STATS } from "@/lib/site-data";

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
const BAND_WORDS = ["Identité visuelle", "Logo", "Print", "Packaging", "Site web", "E-commerce", "Branding"];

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
      <div aria-hidden className="absolute inset-0 bg-[oklch(0.5_0.085_50)] opacity-70 mix-blend-multiply" />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: "linear-gradient(to bottom, var(--background) 0%, transparent 22%, transparent 55%, var(--background) 100%)" }}
      />
      <div className="absolute inset-x-0 bottom-0 px-6 pb-14 sm:px-12">{children}</div>
    </div>
  );
}

/** Services as big rows; on desktop a preview image floats after the pointer. */
function ServiceList() {
  const [hover, setHover] = useState<number | null>(null);
  const float = useRef<HTMLDivElement | null>(null);
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let x = 0,
      y = 0,
      raf = 0;
    const move = (e: PointerEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
    };
    const loop = () => {
      x += (target.current.x - x) * 0.14;
      y += (target.current.y - y) * 0.14;
      if (float.current) float.current.style.transform = `translate3d(${x + 28}px,${y - 110}px,0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <ul className="mt-8 divide-y divide-border border-y border-border" onPointerLeave={() => setHover(null)}>
        {SERVICES.map((s, i) => (
          <Reveal as="li" key={s.slug} delay={i * 90}>
            <Link
              to="/services"
              data-cursor="Ouvrir"
              onPointerEnter={() => setHover(i)}
              className="group grid items-center gap-4 py-9 transition-opacity duration-500 sm:grid-cols-[auto_1fr_1.1fr_auto] sm:gap-10"
              style={{ opacity: hover === null || hover === i ? 1 : 0.35 }}
            >
              <span className="font-display text-sm tracking-[0.2em] opacity-60">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-2xl transition-transform duration-500 group-hover:translate-x-3 sm:text-4xl">{s.title}</h3>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">{s.short}</p>
              <span aria-hidden className="text-2xl transition-transform duration-500 group-hover:translate-x-2">
                ⟶
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
      <div
        ref={float}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[65] hidden md:block"
        style={{ opacity: hover === null ? 0 : 1, transition: "opacity .3s" }}
      >
        <div className="relative h-52 w-72 overflow-hidden rounded-3xl border border-border shadow-[var(--shadow-card)]">
          {SERVICES.map((s, i) => (
            <img
              key={s.slug}
              src={s.image}
              alt=""
              className="absolute h-52 w-72 object-cover transition-all duration-500"
              style={{ opacity: hover === i ? 1 : 0, transform: hover === i ? "scale(1)" : "scale(1.15)" }}
            />
          ))}
        </div>
      </div>
    </>
  );
}

function Index() {
  const [introKey, setIntroKey] = useState(0);
  const hero = useRef<HTMLElement | null>(null);
  const stage = useRef<HTMLDivElement | null>(null);

  const onHeroMove = (e: React.PointerEvent) => {
    const h = hero.current;
    const st = stage.current;
    if (!h || !st || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const r = h.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    h.style.setProperty("--mx", `${px * 100}%`);
    h.style.setProperty("--my", `${py * 100}%`);
    st.style.transform = `perspective(1100px) rotateY(${(px - 0.5) * 7}deg) rotateX(${(0.5 - py) * 5}deg)`;
  };
  const onHeroLeave = () => {
    if (stage.current) stage.current.style.transform = "";
  };

  return (
    <PageShell flush>
      {/* Intro / hero */}
      <section
        ref={hero}
        onPointerMove={onHeroMove}
        onPointerLeave={onHeroLeave}
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-36 pb-24 text-center"
      >
        {/* light that follows the pointer */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(520px circle at var(--mx,50%) var(--my,35%), oklch(0.85 0.09 65 / 0.28), transparent 65%)",
          }}
        />
        <div key={introKey} className="relative w-full">
          <div ref={stage} className="transition-transform duration-300 ease-out will-change-transform">
            <IntroSketch />
          </div>
          <h1 className="fade-up mt-10 text-2xl tracking-[0.22em] sm:text-5xl sm:tracking-[0.3em]" style={{ "--d": "3.2s" } as React.CSSProperties}>
            {BRAND.name}
          </h1>
          <p className="fade-up tracked mt-4 text-[11px] opacity-80 sm:text-xs" style={{ "--d": "3.5s" } as React.CSSProperties}>
            Infographiste &amp; développeur · {BRAND.city}
          </p>
          <div className="fade-up mt-8 flex flex-col items-center gap-6" style={{ "--d": "3.9s" } as React.CSSProperties}>
            <Magnetic>
              <Link to="/contact" className="btn-gradient inline-block rounded-full px-8 py-3.5 text-xs font-medium">
                Démarrer un projet
              </Link>
            </Magnetic>
            <a href="#bienvenue" aria-label="Défiler vers le contenu">
              <svg viewBox="0 0 24 48" className="bob h-12 w-6" fill="none" stroke="currentColor" strokeWidth="1.2">
                <path d="M12 2v42M4 36l8 9 8-9" />
              </svg>
            </a>
          </div>
        </div>

        {/* rotating availability badge */}
        <Link
          to="/contact"
          aria-label="Disponible pour de nouveaux projets : contactez-moi"
          data-cursor="Écrire"
          className="fade-up absolute right-6 bottom-10 hidden h-32 w-32 items-center justify-center sm:flex lg:right-14"
          style={{ "--d": "4.2s" } as React.CSSProperties}
        >
          <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 h-full w-full" aria-hidden>
            <defs>
              <path id="circ" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1 -92 0" />
            </defs>
            <text fontSize="9.5" letterSpacing="3.4" fill="currentColor" style={{ textTransform: "uppercase" }}>
              <textPath href="#circ">Disponible · nouveaux projets · Casablanca ·</textPath>
            </text>
          </svg>
          <span className="font-display text-2xl">⟶</span>
        </Link>

        <button
          onClick={() => setIntroKey((k) => k + 1)}
          className="tracked absolute bottom-5 left-5 border border-border px-4 py-2.5 text-[10px] opacity-80 transition-opacity hover:opacity-100"
        >
          Rejouer l'intro
        </button>
      </section>

      {/* Giant outlined ticker */}
      <Marquee className="border-y border-border py-6" speed={0.7}>
        {BAND_WORDS.map((w) => (
          <span key={w} className="flex items-center">
            <span className="outline-text font-display px-8 text-5xl tracking-[0.12em] whitespace-nowrap uppercase sm:text-7xl">{w}</span>
            <span aria-hidden className="text-3xl opacity-60">✦</span>
          </span>
        ))}
      </Marquee>

      {/* Welcome */}
      <section id="bienvenue" className="mx-auto grid max-w-6xl gap-10 px-6 py-24 sm:py-32 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <p className="tracked text-[11px] opacity-75">Bienvenue</p>
          </Reveal>
          <SplitText text={"Des marques et des sites,\nconçus avec soin."} className="mt-4 text-3xl leading-[1.25] sm:text-5xl" />
        </div>
        <Reveal delay={150} className="lg:pt-10">
          <p className="max-w-lg text-lg leading-relaxed font-light">
            {BRAND.owner}, infographiste, webdesigner et développeur freelance à {BRAND.city}.
            Identité visuelle, print et sites web sur mesure : un seul interlocuteur, de la première idée à la mise en ligne.
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label}>
                <dt className="font-display text-4xl">
                  <Counter value={s.value} />
                </dt>
                <dd className="tracked mt-2 text-[10px] leading-relaxed opacity-75">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* Atmosphere band */}
      <ParallaxBand src={BAND_IMAGE} alt="Palette de peinture, pinceaux et tubes : l'atelier créatif">
        <SplitText text={"Une identité forte,\ndes supports qui prennent leur temps."} className="max-w-3xl text-2xl leading-snug sm:text-4xl" />
      </ParallaxBand>

      {/* Signatures: services */}
      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <Reveal>
          <p className="tracked text-[11px] opacity-75">Signatures</p>
        </Reveal>
        <ServiceList />
      </section>

      {/* Works: pinned horizontal scroll */}
      <WorksTrack projects={PROJECTS.filter((p) => p.category !== "Site web")} />

      {/* Websites */}
      <WebShowcase projects={PROJECTS.filter((p) => p.category === "Site web")} />

      {/* Client logos */}
      <section className="py-20 sm:py-28">
        <Reveal className="px-6 text-center">
          <p className="tracked text-[11px] opacity-75">Ils m'ont fait confiance</p>
        </Reveal>
        <Marquee className="mt-10" speed={0.5}>
          {REFERENCES.map(([name, src]) => (
            <div
              key={name}
              className="mx-3 flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-3xl bg-[oklch(0.97_0.015_75)] p-3 opacity-80 grayscale transition duration-500 hover:scale-105 hover:opacity-100 hover:grayscale-0 sm:h-32 sm:w-32"
            >
              <img src={src} alt={`Logo ${name}`} loading="lazy" className="max-h-full w-full object-contain" />
            </div>
          ))}
        </Marquee>
      </section>

      {/* Process */}
      <section className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
        <Reveal>
          <p className="tracked text-[11px] opacity-75">Méthode</p>
        </Reveal>
        <SplitText text="Comment ça se passe." className="mt-4 max-w-2xl text-3xl leading-[1.25] sm:text-5xl" />
        <div className="mt-14 grid gap-px overflow-hidden rounded-[2rem] border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, i) => (
            <Reveal key={step.title} delay={i * 100} className="group bg-background p-8 transition-colors duration-500 hover:bg-card">
              <span className="font-display text-5xl opacity-40 transition-all duration-500 group-hover:-translate-y-1 group-hover:opacity-100">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 text-lg">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="mx-auto max-w-6xl px-6 pb-28 sm:pb-36">
        <Reveal className="glass relative overflow-hidden rounded-[2.5rem] px-8 py-16 text-center sm:px-16 sm:py-24">
          <span aria-hidden className="outline-text pointer-events-none absolute inset-x-0 -top-6 font-display text-[22vw] leading-none tracking-[0.05em] uppercase opacity-25 sm:text-[14rem]">
            Hello
          </span>
          <div className="relative">
            <p className="tracked text-[11px] opacity-75">Contact</p>
            <SplitText text="Parlons de votre projet." className="mx-auto mt-4 max-w-2xl text-3xl leading-[1.25] sm:text-5xl" />
            <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
              Un logo, une refonte, un site e-commerce ou une campagne print ? Décrivez votre besoin, je reviens vers vous avec une proposition claire et un délai précis.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Magnetic>
                <Link to="/contact" className="btn-gradient inline-block rounded-full px-8 py-3.5 text-xs font-medium">
                  Demander un devis
                </Link>
              </Magnetic>
              <Magnetic>
                <a
                  href={`https://wa.me/${BRAND.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="tracked inline-flex items-center gap-2 rounded-full border border-border px-8 py-3.5 text-xs transition-colors hover:bg-secondary"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
              </Magnetic>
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
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}
