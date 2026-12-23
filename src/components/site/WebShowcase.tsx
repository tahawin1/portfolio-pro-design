import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Magnetic } from "@/components/site/Magnetic";
import { Reveal } from "@/components/site/Reveal";
import { SplitText } from "@/components/site/SplitText";
import { Tilt } from "@/components/site/Tilt";
import type { Project } from "@/lib/site-data";

/** Home section: website projects in browser frames. A swipeable row on phones, a grid on larger screens. */
export function WebShowcase({ projects }: { projects: Project[] }) {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);
  const [atEnd, setAtEnd] = useState(false);

  const step = () => {
    const row = rowRef.current;
    const card = row?.firstElementChild as HTMLElement | null;
    return card ? card.offsetWidth + parseFloat(getComputedStyle(row!).columnGap || "0") : 0;
  };
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const onScroll = () => {
      setActive(Math.min(projects.length - 1, Math.round(row.scrollLeft / Math.max(1, step()))));
      setAtEnd(row.scrollLeft + row.clientWidth >= row.scrollWidth - 4);
    };
    onScroll();
    row.addEventListener("scroll", onScroll, { passive: true });
    return () => row.removeEventListener("scroll", onScroll);
  }, [projects.length]);
  const [btnTop, setBtnTop] = useState<number | string>("30%");
  useEffect(() => {
    const measure = () => {
      const img = rowRef.current?.querySelector("img");
      const wrap = rowRef.current?.parentElement;
      if (!img || !wrap) return;
      const r = img.getBoundingClientRect();
      const w = wrap.getBoundingClientRect();
      if (r.height) setBtnTop(r.top - w.top + r.height / 2);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [projects.length]);
  const go = (dir: 1 | -1) => rowRef.current?.scrollBy({ left: dir * step(), behavior: "smooth" });

  return (
    <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <Reveal>
        <p className="tracked text-[11px] opacity-75">Sites web</p>
      </Reveal>
      <SplitText
        text={"Des sites qui se visitent,\nse commandent, se réservent."}
        className="mt-4 max-w-3xl text-3xl leading-[1.2] sm:text-5xl"
      />
      <Reveal delay={120}>
        <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
          Sites vitrines, boutiques en ligne et blogs, pensés pour le mobile. Ouvrez un projet pour le voir en détail, ou visitez directement le site.
        </p>
      </Reveal>

      <div className="relative">
      <div className="pointer-events-none absolute inset-x-0 z-20 flex -translate-y-1/2 items-center justify-between px-0 lg:-mx-6 lg:px-0" style={{ top: btnTop }}>
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={active === 0}
            aria-label="Site précédent"
            data-cursor="Précédent"
            className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background/75 shadow-lg backdrop-blur transition hover:scale-105 hover:bg-background disabled:pointer-events-none disabled:opacity-0"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            disabled={atEnd}
            aria-label="Site suivant"
            data-cursor="Suivant"
            className="btn-gradient pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full shadow-lg transition hover:scale-105 disabled:pointer-events-none disabled:opacity-0"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      <div
        ref={rowRef}
        className="-mx-6 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-6 pb-4 [scrollbar-width:none] sm:mx-0 sm:gap-8 sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 100} className="w-[80vw] max-w-[22rem] shrink-0 snap-start sm:w-[calc((100%-2rem)/2)] sm:max-w-none lg:w-[calc((100%-4rem)/3)]">
            <Link to="/portfolio/$slug" params={{ slug: p.slug }} data-cursor="Voir" className="group block">
              <Tilt className="overflow-hidden rounded-2xl border border-border bg-card shadow-lg" max={5}>
                <div className="flex items-center gap-1.5 border-b border-border px-3 py-2" aria-hidden>
                  <span className="h-2 w-2 rounded-full bg-[#ff5f56]" />
                  <span className="h-2 w-2 rounded-full bg-[#ffbd2e]" />
                  <span className="h-2 w-2 rounded-full bg-[#27c93f]" />
                  {p.url && (
                    <span className="ml-3 truncate rounded bg-secondary px-2 py-0.5 text-[10px] text-muted-foreground">
                      {p.url.replace(/^https?:\/\//, "")}
                    </span>
                  )}
                </div>
                <img
                  src={p.cover}
                  alt={`Site web ${p.name}`}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                />
              </Tilt>
              <h3 className="font-display mt-4 text-lg tracking-[0.12em] uppercase">{p.name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
            </Link>
          </Reveal>
        ))}
      </div>
      </div>

      <div className="mt-6 flex items-center gap-4">
        <span className="tracked text-[11px]">
          {String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <Reveal className="mt-12 text-center">
        <Magnetic>
          <Link
            to="/portfolio"
            hash="sites-web"
            className="tracked inline-flex items-center gap-2 rounded-full border border-border px-8 py-3.5 text-xs transition-colors hover:bg-secondary"
          >
            Tous les sites web <ArrowRight className="h-4 w-4" />
          </Link>
        </Magnetic>
      </Reveal>
    </section>
  );
}
