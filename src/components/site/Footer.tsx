import { Link, useRouterState } from "@tanstack/react-router";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { Phone, MapPin } from "lucide-react";

import { CITY_PAGES } from "@/lib/city-pages";
import { CITY_PAGES_EN } from "@/lib/city-pages-en";
import { altPath, langOf, NAV_EN } from "@/lib/i18n";
import { BRAND, NAV_LINKS } from "@/lib/site-data";
import { Logo } from "@/components/site/Logo";

export function Footer({ fade = true }: { fade?: boolean }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const en = langOf(pathname) === "en";
  const nav = en ? [...NAV_EN, { label: "Français", to: altPath(pathname) }] : [...NAV_LINKS, { label: "Guides", to: "/guides" }, { label: "English", to: altPath(pathname) }];
  return (
    <>
    {fade && <div aria-hidden className="h-24 bg-gradient-to-b from-transparent to-[var(--deep)]" />}
    <footer className="surface-deep">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to={en ? "/en" : "/"} aria-label={BRAND.name}>
            <Logo tone="light" className="h-14 sm:h-14" />
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            {en
              ? `${BRAND.designer}, graphic designer, and ${BRAND.developer}, web developer, in ${BRAND.city}, Morocco. Brand identity, print and websites, one project.`
              : `${BRAND.designer}, infographiste, et ${BRAND.developer}, développeur web, à ${BRAND.city}. Identité visuelle, print et sites web, un seul projet.`}
          </p>
        </div>

        <div>
          <h3 className="tracked text-xs">{en ? "Navigation" : "Navigation"}</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {nav.map((link) => (
              <li key={link.to + link.label}>
                {link.label === "English" || link.label === "Français" ? (
                  <a href={link.to} hrefLang={link.label === "English" ? "en" : "fr"} lang={link.label === "English" ? "en" : "fr"} className="transition-colors hover:text-foreground">
                    {link.label}
                  </a>
                ) : (
                  <Link to={link.to as "/"} className="transition-colors hover:text-foreground">
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="tracked text-xs">Services</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {(en ? CITY_PAGES_EN : CITY_PAGES).map((c) => (
              <li key={c.slug}>
                {en ? (
                  <Link to="/en/services/$slug" params={{ slug: c.slug }} className="transition-colors hover:text-foreground">
                    {c.label}
                  </Link>
                ) : (
                  <Link to="/services/$slug" params={{ slug: c.slug }} className="transition-colors hover:text-foreground">
                    {c.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="tracked text-xs">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0" /> {BRAND.phoneDesign}
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0" /> {BRAND.phoneDev}
            </li>
            <li className="flex items-center gap-2">
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <a href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noreferrer" className="hover:text-foreground">
                WhatsApp
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0" /> {BRAND.city}, {en ? "Morocco" : BRAND.country}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND.name} — {BRAND.owner}, {BRAND.city}.
          </p>
          <p>{en ? "Brand identity · Print · Web" : "Identité visuelle · Print · Web"}</p>
        </div>
      </div>
    </footer>
    </>
  );
}
