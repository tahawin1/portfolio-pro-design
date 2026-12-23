import { CITY_PAGES } from "@/lib/city-pages";
import { CITY_PAGES_EN } from "@/lib/city-pages-en";
import { GUIDES } from "@/lib/guides";

export type Lang = "fr" | "en";

/** The English version lives under /en. */
export const langOf = (pathname: string): Lang => (pathname === "/en" || pathname.startsWith("/en/") ? "en" : "fr");

export const NAV_EN = [
  { label: "Home", to: "/en" },
  { label: "Services", to: "/en/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Guides", to: "/en/guides" },
  { label: "About", to: "/en/about" },
  { label: "Contact", to: "/en/contact" },
] as const;

/** Every French page that has an English twin: [fr, en]. */
export const PAGE_PAIRS: [string, string][] = [
  ["/", "/en"],
  ["/services", "/en/services"],
  ["/a-propos", "/en/about"],
  ["/contact", "/en/contact"],
  ["/guides", "/en/guides"],
  ...CITY_PAGES.map((p): [string, string] => [`/services/${p.slug}`, `/en/services/${p.alt}`]),
  ...GUIDES.filter((g) => g.lang === "fr").map((g): [string, string] => [`/guides/${g.slug}`, `/en/guides/${g.alt}`]),
];

const clean = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);

/** Path of the same page in the other language (falls back to the other language's home). */
export function altPath(pathname: string): string {
  const p = clean(pathname);
  for (const [fr, en] of PAGE_PAIRS) {
    if (p === fr) return en;
    if (p === en) return fr;
  }
  return langOf(p) === "en" ? "/" : "/en";
}

/** {fr, en} URLs for a page, when it has a twin. */
export function alternatesFor(pathname: string): { fr: string; en: string } | undefined {
  const p = clean(pathname);
  const pair = PAGE_PAIRS.find(([fr, en]) => fr === p || en === p);
  return pair ? { fr: pair[0], en: pair[1] } : undefined;
}

export { CITY_PAGES_EN };
