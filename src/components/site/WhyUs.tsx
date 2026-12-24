import { Link } from "@tanstack/react-router";
import { Gem, HeartHandshake, Users, Zap } from "lucide-react";

import { Magnetic } from "@/components/site/Magnetic";
import { Reveal } from "@/components/site/Reveal";
import { SplitText } from "@/components/site/SplitText";
import { VALUES } from "@/lib/site-data";

const ICONS = [Users, Zap, Gem, HeartHandshake];

/** "Why MedStudio": the four promises, on a deep teal band. */
export function WhyUs() {
  return (
    <section className="surface-deep fade-edges relative overflow-hidden [--edge-top:var(--pale-bg)] [--edge-bottom:var(--page-bg)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 85% 10%, oklch(0.73 0.15 40 / 0.22), transparent 70%), radial-gradient(55% 50% at 5% 95%, oklch(0.773 0.073 195.7 / 0.22), transparent 70%)",
        }}
      />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 py-24 sm:py-32 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <Reveal>
            <p className="tracked text-[11px] text-[color:var(--coral)]">Pourquoi MedStudio</p>
          </Reveal>
          <SplitText text={"Un studio, deux experts,\nun seul projet."} className="mt-4 text-3xl leading-[1.2] sm:text-5xl" />
          <Reveal delay={150}>
            <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
              Un infographiste et un développeur qui travaillent ensemble : votre identité, vos supports et votre site
              partagent la même image, du premier visuel à la mise en ligne.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Magnetic>
                <Link to="/contact" className="btn-gradient inline-block rounded-full px-8 py-3.5 text-xs">
                  Demander un devis
                </Link>
              </Magnetic>
              <Link to="/a-propos" className="tracked text-[11px] underline underline-offset-8 transition-opacity hover:opacity-70">
                Qui sommes-nous
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {VALUES.map((v, i) => {
            const Icon = ICONS[i % ICONS.length]!;
            return (
              <Reveal key={v.title} delay={i * 90}>
                <div className="h-full rounded-3xl border border-border bg-card p-7 backdrop-blur transition-colors duration-500 hover:bg-white/10">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[color:var(--coral)] text-[oklch(0.2_0.045_207)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-lg leading-snug">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
