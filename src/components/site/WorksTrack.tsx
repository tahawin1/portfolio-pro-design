import { Link } from "@tanstack/react-router";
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

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: `${Math.max(2, projects.length) * 55 + 60}vh` }}
      aria-label="Réalisations"
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-24 sm:pt-20">
        <div className="px-6 sm:px-12">
          <p className="tracked text-[11px] opacity-75">Réalisations</p>
          <h2 className="mt-3 text-3xl leading-tight sm:text-5xl">
            Des marques, des supports,
            <br />
            des sites livrés.
          </h2>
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

        <div className="mt-10 flex items-center gap-4 px-6 sm:px-12">
          <span className="tracked text-[11px]">
            {String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
          <span className="h-px flex-1 bg-border" />
          <span className="tracked hidden text-[11px] opacity-75 sm:block">Défilez pour avancer</span>
        </div>
      </div>
    </section>
  );
}
