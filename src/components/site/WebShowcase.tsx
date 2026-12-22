import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Magnetic } from "@/components/site/Magnetic";
import { Reveal } from "@/components/site/Reveal";
import { SplitText } from "@/components/site/SplitText";
import { Tilt } from "@/components/site/Tilt";
import type { Project } from "@/lib/site-data";

/** Home section: website projects in browser frames. A swipeable row on phones, a grid on larger screens. */
export function WebShowcase({ projects }: { projects: Project[] }) {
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

      <div className="-mx-6 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-8 sm:overflow-visible sm:px-0 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 100} className="w-[80vw] max-w-[22rem] shrink-0 snap-center sm:w-auto sm:max-w-none">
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
