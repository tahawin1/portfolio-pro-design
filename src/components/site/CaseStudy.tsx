import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useMemo, useState } from "react";

import { Counter } from "@/components/site/Counter";
import { Lightbox, type LightboxItem } from "@/components/site/Lightbox";
import { Magnetic } from "@/components/site/Magnetic";
import { Reveal } from "@/components/site/Reveal";
import { SplitText } from "@/components/site/SplitText";
import { Tilt } from "@/components/site/Tilt";
import type { Project, ProjectStory, StoryImage } from "@/lib/site-data";

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

/** Long-form project "dossier": hero, brief, key figures, chapters and a zoomable gallery. */
export function CaseStudy({ project, story, next }: { project: Project; story: ProjectStory; next: Project }) {
  const items: LightboxItem[] = useMemo(
    () => story.chapters.flatMap((c) => c.images).map((i) => ({ src: i.src, alt: i.alt, title: i.title, caption: i.caption })),
    [story],
  );
  const [open, setOpen] = useState<number | null>(null);
  const indexOf = (img: StoryImage) => items.findIndex((i) => i.src === img.src);

  const Shot = ({ img, className = "", ratio = true }: { img: StoryImage; className?: string; ratio?: boolean }) => (
    <button
      type="button"
      data-cursor="Agrandir"
      onClick={() => setOpen(indexOf(img))}
      aria-label={`Agrandir : ${img.title ?? img.alt}`}
      className={`group block w-full text-left ${className}`}
    >
      <Tilt className="overflow-hidden rounded-[1.75rem] border border-border" max={5}>
        <img
          src={img.src}
          alt={img.alt}
          width={img.w}
          height={img.h}
          loading="lazy"
          style={ratio ? { aspectRatio: `${img.w} / ${img.h}` } : undefined}
          className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]"
        />
      </Tilt>
      {(img.title || img.caption) && (
        <div className="mt-4">
          {img.title && <p className="font-display text-base tracking-[0.16em] uppercase">{img.title}</p>}
          {img.caption && <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted-foreground">{img.caption}</p>}
        </div>
      )}
    </button>
  );

  return (
    <>
      {/* Hero */}
      <section className="on-photo relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-6 pb-14 sm:px-12">
        <img src={project.cover} alt={`${project.name} : visuel principal`} className="absolute inset-0 h-full w-full scale-105 object-cover" />
        <div aria-hidden className="absolute inset-0 bg-[oklch(0.3_0.06_205)] opacity-25" />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, oklch(0.2 0.045 205 / 0.5) 0%, transparent 30%, transparent 40%, oklch(0.2 0.045 205 / 0.88) 100%)" }}
        />
        <div className="relative">
          <Link
            to="/portfolio"
            className="fade-up tracked mb-10 inline-flex items-center gap-2 text-[11px] opacity-85 transition-opacity hover:opacity-100"
            style={delay(0.1)}
          >
            <ArrowLeft className="h-4 w-4" /> Portfolio
          </Link>
          <p className="fade-up tracked text-[11px] opacity-85" style={delay(0.25)}>
            {project.url ? "Site web" : `Étude de cas · ${project.category}`}
          </p>
          <h1
            className={`fade-up font-display mt-3 leading-[0.9] tracking-[0.04em] ${
              project.name.length > 7 ? "text-[13vw] sm:text-[9rem]" : "text-[26vw] sm:text-[16rem]"
            }`}
            style={delay(0.4)}
          >
            {project.name}
          </h1>
          <p className="fade-up mt-6 max-w-xl text-lg font-light sm:text-2xl" style={delay(0.7)}>
            {story.tagline}
          </p>
          {project.url && (
            <div className="fade-up mt-8" style={delay(0.9)}>
              <Magnetic>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="Ouvrir"
                  className="btn-gradient inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-xs font-medium"
                >
                  Visiter le site <ArrowUpRight className="h-4 w-4" />
                </a>
              </Magnetic>
            </div>
          )}
        </div>
      </section>

      {/* Meta strip */}
      <section className="mx-auto max-w-6xl px-6 pt-6">
        <dl className="grid grid-cols-2 gap-x-8 gap-y-6 border-y border-border py-8 lg:grid-cols-4">
          {[
            ["Client", story.client],
            ["Secteur", story.sector],
            ["Lieu", story.place],
            ["Livrables", story.services.join(" · ")],
          ].map(([k, v]) => (
            <Reveal key={k}>
              <dt className="tracked text-[10px] opacity-70">{k}</dt>
              <dd className="mt-2 text-sm leading-relaxed">{v}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* Brief */}
      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-24 sm:py-32 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="tracked text-[11px] opacity-75">Le projet</p>
          </Reveal>
          <SplitText text={story.heading} className="mt-4 text-3xl leading-[1.2] sm:text-5xl" />
        </div>
        <div className="space-y-6 lg:pt-10">
          {story.intro.map((p, i) => (
            <Reveal key={i} delay={i * 120}>
              <p className="max-w-xl text-lg leading-relaxed font-light">{p}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Key figures */}
      <section className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
        <div className="grid gap-px overflow-hidden rounded-[2rem] border border-border bg-border sm:grid-cols-3">
          {story.facts.map((f, i) => (
            <Reveal key={f.label} delay={i * 100} className="bg-background p-8 sm:p-10">
              <p className="font-display text-5xl sm:text-6xl">{/^\d+\+?$/.test(f.value) ? <Counter value={f.value} /> : f.value}</p>
              <p className="tracked mt-4 text-[10px] leading-relaxed opacity-75">{f.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Chapters */}
      {story.chapters.map((c) => (
        <section key={c.eyebrow} className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
          <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <div>
              <Reveal>
                <p className="tracked text-[11px] opacity-75">{c.eyebrow}</p>
              </Reveal>
              <SplitText text={c.title} className="mt-4 text-2xl leading-[1.25] sm:text-4xl" />
            </div>
            <Reveal delay={150}>
              <p className="max-w-xl leading-relaxed text-muted-foreground lg:pt-8">{c.text}</p>
            </Reveal>
          </div>

          <div className="mt-12">
            {c.layout === "duo" && (
              <div className="grid gap-8 sm:grid-cols-2 sm:gap-10">
                {c.images.map((img, i) => (
                  <Reveal key={img.src} delay={i * 120} className={i === 1 ? "sm:mt-24" : ""}>
                    <Shot img={img} />
                  </Reveal>
                ))}
              </div>
            )}
            {c.layout === "wide" && (
              <div className={`grid gap-8 sm:gap-10 ${c.images.length > 1 ? "lg:grid-cols-2" : ""}`}>
                {c.images.map((img, i) => (
                  <Reveal key={img.src} delay={i * 120}>
                    <Shot img={img} />
                  </Reveal>
                ))}
              </div>
            )}
            {c.layout === "trio" && (
              <div className="grid gap-8 md:grid-cols-3">
                {c.images.map((img, i) => (
                  <Reveal key={img.src} delay={i * 120}>
                    <Shot img={img} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </section>
      ))}

      {/* Next + CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-28 sm:pb-36">
        <Reveal className="glass rounded-[2.5rem] px-8 py-16 text-center sm:px-16 sm:py-20">
          <p className="tracked text-[11px] opacity-75">Et vous ?</p>
          <SplitText text="Un projet de cette ampleur en tête ?" className="mx-auto mt-4 max-w-2xl text-3xl leading-[1.25] sm:text-5xl" />
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Magnetic>
              <Link to="/contact" className="btn-gradient inline-block rounded-full px-8 py-3.5 text-xs font-medium">
                Demander un devis
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                to="/portfolio/$slug"
                params={{ slug: next.slug }}
                className="tracked inline-flex items-center gap-2 rounded-full border border-border px-8 py-3.5 text-xs transition-colors hover:bg-secondary"
              >
                Projet suivant : {next.name} <ArrowRight className="h-4 w-4" />
              </Link>
            </Magnetic>
          </div>
        </Reveal>
      </section>

      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </>
  );
}
