import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";

import { BRAND, NAV_LINKS } from "@/lib/site-data";

const tel = (n: string) => `tel:${n.replace(/\s/g, "")}`;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex flex-col items-center px-4 pt-4">
        <div className="glass pointer-events-auto flex items-center gap-5 rounded-full py-2.5 pr-3 pl-6 sm:gap-8 sm:pl-7">
          <Link to="/" className="font-display text-sm tracking-[0.3em] whitespace-nowrap uppercase">
            Hdesign
          </Link>
          <span aria-hidden className="hidden h-4 w-px bg-border md:block" />
          <nav className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.filter((l) => l.to !== "/").map((link) => {
              const active = pathname.startsWith(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`tracked text-[11px] transition-opacity hover:opacity-100 ${active ? "opacity-100" : "opacity-75"}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <span aria-hidden className="hidden h-4 w-px bg-border md:block" />
          <Link
            to="/contact"
            className="btn-gradient hidden rounded-full px-4 py-2 text-[11px] font-medium md:block"
          >
            Devis
          </Link>
          <button
            aria-label="Ouvrir le menu"
            onClick={() => setOpen(true)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border md:hidden"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>

        <div
          className={`pointer-events-auto mt-3 hidden flex-wrap items-center justify-center gap-x-6 gap-y-1 text-[11px] tracking-[0.18em] uppercase transition-all duration-500 md:flex ${scrolled ? "-translate-y-2 opacity-0" : "opacity-85"}`}
          aria-hidden={scrolled}
        >
          <a href={tel(BRAND.phoneDesign)} className="hover:opacity-100" tabIndex={scrolled ? -1 : 0}>
            Infographiste · <span className="font-medium">{BRAND.phoneDesign}</span>
          </a>
          <span aria-hidden>/</span>
          <a href={tel(BRAND.phoneDev)} className="hover:opacity-100" tabIndex={scrolled ? -1 : 0}>
            Développeur · <span className="font-medium">{BRAND.phoneDev}</span>
          </a>
        </div>
      </header>

      {/* Full-screen mobile menu */}
      <div
        className={`fixed inset-0 z-50 flex flex-col bg-background px-8 py-6 transition-all duration-500 md:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <div className="flex items-center justify-between">
          <span className="font-display text-sm tracking-[0.3em] uppercase">Hdesign</span>
          <button
            aria-label="Fermer le menu"
            onClick={() => setOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <nav className="mt-14 flex flex-col gap-6">
          {NAV_LINKS.map((link, i) => (
            <Link
              key={link.to}
              to={link.to}
              className="font-display text-3xl tracking-[0.18em] uppercase"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto space-y-3 border-t border-border pt-6 text-sm">
          <a href={tel(BRAND.phoneDesign)} className="flex items-center gap-3">
            <Phone className="h-4 w-4" />
            <span className="tracked text-[11px] opacity-75">Infographiste</span>
            <span className="font-medium">{BRAND.phoneDesign}</span>
          </a>
          <a href={tel(BRAND.phoneDev)} className="flex items-center gap-3">
            <Phone className="h-4 w-4" />
            <span className="tracked text-[11px] opacity-75">Développeur</span>
            <span className="font-medium">{BRAND.phoneDev}</span>
          </a>
        </div>
      </div>
    </>
  );
}
