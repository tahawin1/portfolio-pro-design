import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Tilt } from "@/components/site/Tilt";
import type { Project } from "@/lib/site-data";

/**
 * Scroll-driven horizontal gallery: the section is tall, the stage stays pinned,
 * and vertical scroll slides the row of project cards sideways.
 */
export function WorksTrack({ projects }: { projects: Project[] }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;
      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      const progress = Math.min(1, Math.max(0, -rect.top / Math.max(1, scrollable)));
      const max = Math.max(0, track.scrollWidth - window.innerWidth);
      track.style.transform = `translate3d(${-progress * max}px,0,0)`;
      setActive(Math.min(projects.length - 1, Math.round(progress * (projects.length - 1))));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [projects.length]);

  const [btnTop, setBtnTop] = useState<number | string>("40%");
  useEffect(() => {
    const measure = () => {
      const img = trackRef.current?.querySelector("img");
      const wrap = trackRef.current?.parentElement;
      if (!img || !wrap) return;
      const r = img.getBoundingClientRect();
      const w = wrap.getBoundingClientRect();
      if (r.height) setBtnTop(r.top - w.top + r.height / 2);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [projects.length]);

  /** Scroll the page to the position where project `i` is in front. */
  const goTo = (i: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const n = projects.length;
    const clamped = Math.min(n - 1, Math.max(0, i));
    const top = section.getBoundingClientRect().top + window.scrollY;
    const scrollable = section.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (clamped / Math.max(1, n - 1)) * scrollable + 2, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: `${Math.max(2, projects.length) * 42 + 55}vh` }}
      aria-label="Réalisations"
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-24 sm:pt-20">
        <div className="px-6 sm:px-12">
          <p className="tracked text-[11px] opacity-75">Réalisations</p>
          <h2 className="mt-3 text-3xl leading-tight sm:text-5xl">
            Des marques, des supports,
            <br />
            des projets livrés.
          </h2>
        </div>

        <div className="relative">
        <div className="pointer-events-none absolute inset-x-0 z-20 flex -translate-y-1/2 items-center justify-between px-2 sm:px-4" style={{ top: btnTop }}>
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label="Projet précédent"
            data-cursor="Précédent"
            className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background/75 shadow-lg backdrop-blur transition hover:scale-105 hover:bg-background disabled:pointer-events-none disabled:opacity-0"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            disabled={active >= projects.length - 1}
            aria-label="Projet suivant"
            data-cursor="Suivant"
            className="btn-gradient pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full shadow-lg transition hover:scale-105 disabled:pointer-events-none disabled:opacity-0"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
        <div ref={trackRef} className="mt-10 flex w-max gap-6 px-6 will-change-transform sm:gap-10 sm:px-12">
          {projects.map((p, i) => (
            <Link
              key={p.slug}
              to="/portfolio/$slug"
              params={{ slug: p.slug }}
              data-cursor="Voir"
              className="group relative block w-[78vw] shrink-0 sm:w-[44vw] lg:w-[32vw]"
            >
              <Tilt className="aspect-[4/3] overflow-hidden rounded-[2rem] border border-border">
                <img
                  src={p.cover}
                  alt={`Projet ${p.name}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
                />
              </Tilt>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="text-xl sm:text-2xl">{p.name}</h3>
                <span className="tracked text-[10px] whitespace-nowrap opacity-75">{p.category}</span>
              </div>
              <p className="mt-2 line-clamp-2 max-w-md text-sm leading-relaxed text-muted-foreground">{p.text}</p>
            </Link>
          ))}
        </div>
        </div>

        <div className="mt-8 flex items-center gap-4 px-6 sm:px-12">
          <span className="tracked text-[11px]">
            {String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
          <span className="h-px flex-1 bg-border" />
        </div>
      </div>
    </section>
  );
}
