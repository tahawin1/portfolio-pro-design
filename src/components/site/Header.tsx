import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";

import { altPath, langOf, NAV_EN } from "@/lib/i18n";
import { BRAND, NAV_LINKS } from "@/lib/site-data";
import { Logo } from "@/components/site/Logo";

const tel = (n: string) => `tel:${n.replace(/\s/g, "")}`;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const lang = langOf(pathname);
  const en = lang === "en";
  const links = en ? NAV_EN : NAV_LINKS;
  const homePath = en ? "/en" : "/";
  const other = altPath(pathname);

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
        <div className="pointer-events-auto flex items-center gap-5 rounded-full border border-[oklch(0.22_0.045_205/0.15)] bg-[oklch(0.975_0.018_190/0.94)] py-3 pr-3 pl-6 text-[oklch(0.22_0.045_205)] shadow-[0_14px_40px_-16px_oklch(0.15_0.04_205/0.55)] backdrop-blur-md sm:gap-8 sm:pl-7">
          <Link to={en ? "/en" : "/"} aria-label={BRAND.name}>
            <Logo />
          </Link>
          <span aria-hidden className="hidden h-4 w-px bg-border md:block" />
          <nav className="hidden items-center gap-7 md:flex">
            {links.filter((l) => l.to !== homePath).map((link) => {
              const active = pathname.startsWith(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`tracked border-b-2 pb-0.5 text-[12.5px] font-medium transition-colors hover:border-[var(--coral)] ${active ? "border-[var(--coral)]" : "border-transparent"}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <span aria-hidden className="hidden h-4 w-px bg-border md:block" />
          <a
            href={other}
            hrefLang={en ? "fr" : "en"}
            lang={en ? "fr" : "en"}
            aria-label={en ? "Voir ce site en français" : "View this site in English"}
            className="hidden rounded-full border border-[oklch(0.22_0.045_205/0.25)] px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] transition-colors hover:border-[var(--coral)] md:block"
          >
            {en ? "FR" : "EN"}
          </a>
          <Link
            to={en ? "/en/contact" : "/contact"}
            className="btn-gradient hidden rounded-full px-5 py-2.5 text-xs md:block"
          >
            {en ? "Quote" : "Devis"}
          </Link>
          <button
            aria-label={en ? "Open menu" : "Ouvrir le menu"}
            onClick={() => setOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[oklch(0.22_0.045_205/0.25)] md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        <div
          className={`pointer-events-auto mt-3 hidden flex-wrap items-center justify-center gap-x-5 gap-y-1 rounded-full bg-[oklch(0.2_0.045_207/0.82)] px-6 py-2 text-[12.5px] tracking-[0.14em] text-[oklch(0.97_0.02_190)] uppercase shadow-[0_10px_30px_-14px_oklch(0.1_0.03_205/0.6)] backdrop-blur-md transition-all duration-500 md:flex ${scrolled ? "-translate-y-2 opacity-0" : "opacity-100"}`}
          aria-hidden={scrolled}
        >
          <a href={tel(BRAND.phoneDesign)} className="hover:opacity-100" tabIndex={scrolled ? -1 : 0}>
            {en ? "Mohamed, designer" : "Mohamed, infographiste"} · <span className="font-bold text-[color:var(--coral)]">{BRAND.phoneDesign}</span>
          </a>
          <span aria-hidden>/</span>
          <a href={tel(BRAND.phoneDev)} className="hover:opacity-100" tabIndex={scrolled ? -1 : 0}>
            {en ? "Najah, developer" : "Najah, développeur"} · <span className="font-bold text-[color:var(--coral)]">{BRAND.phoneDev}</span>
          </a>
        </div>
      </header>

      {/* Full-screen mobile menu */}
      <div
        className={`fixed inset-0 z-50 flex flex-col bg-background px-8 py-6 transition-all duration-500 md:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <div className="flex items-center justify-between">
          <Logo />
          <button
            aria-label={en ? "Close menu" : "Fermer le menu"}
            onClick={() => setOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <nav className="mt-14 flex flex-col gap-6">
          {links.map((link, i) => (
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
          <a href={other} hrefLang={en ? "fr" : "en"} lang={en ? "fr" : "en"} className="tracked inline-block rounded-full border border-border px-4 py-1.5 text-[11px] font-semibold">
            {en ? "Français" : "English"}
          </a>
          <a href={tel(BRAND.phoneDesign)} className="flex items-center gap-3">
            <Phone className="h-4 w-4" />
            <span className="tracked text-[11px] opacity-75">{en ? "Mohamed · Designer" : "Mohamed · Infographiste"}</span>
            <span className="font-medium">{BRAND.phoneDesign}</span>
          </a>
          <a href={tel(BRAND.phoneDev)} className="flex items-center gap-3">
            <Phone className="h-4 w-4" />
            <span className="tracked text-[11px] opacity-75">{en ? "Najah · Developer" : "Najah · Développeur"}</span>
            <span className="font-medium">{BRAND.phoneDev}</span>
          </a>
        </div>
      </div>
    </>
  );
}
