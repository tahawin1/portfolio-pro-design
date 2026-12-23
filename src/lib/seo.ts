import { CITY_PAGES } from "@/lib/city-pages";
import { CITY_PAGES_EN } from "@/lib/city-pages-en";
import { GUIDES } from "@/lib/guides";
import { alternatesFor, PAGE_PAIRS } from "@/lib/i18n";
import { BRAND, FAQ, PROJECTS, SERVICES } from "@/lib/site-data";

/**
 * Public address of the site. Change it here (or set VITE_SITE_URL) once the real
 * domain is connected: canonical links, sitemap, robots.txt and structured data follow.
 */
export const SITE_URL = ((import.meta.env["VITE_SITE_URL"] as string | undefined) || "https://hdesign-two.vercel.app").replace(/\/$/, "");

export const DEFAULT_OG_IMAGE = "/og-medstudio.png";

export const abs = (path: string) => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`);

type PageSeo = { title: string; description: string; path: string; image?: string; type?: "website" | "article"; jsonLd?: unknown[]; lang?: "fr" | "en" };

/** meta + canonical + Open Graph + Twitter + optional JSON-LD for one page. */
export function pageHead({ title, description, path, image = DEFAULT_OG_IMAGE, type = "website", jsonLd = [], lang = "fr" }: PageSeo) {
  const url = abs(path);
  const alt = alternatesFor(path);
  const hreflang = alt
    ? [
        { rel: "alternate", hrefLang: "fr", href: abs(alt.fr) },
        { rel: "alternate", hrefLang: "en", href: abs(alt.en) },
        { rel: "alternate", hrefLang: "x-default", href: abs(alt.fr) },
      ]
    : [];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { property: "og:locale", content: lang === "en" ? "en_US" : "fr_FR" },
      { property: "og:locale:alternate", content: lang === "en" ? "fr_FR" : "en_US" },
      { property: "og:site_name", content: BRAND.name },
      { property: "og:image", content: abs(image) },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: abs(image) },
    ],
    links: [{ rel: "canonical", href: url }, ...hreflang],
    scripts: jsonLd.map((data) => ({ type: "application/ld+json", children: JSON.stringify(data) })),
  };
}

const tel = (p: string) => p.replace(/[^\d+]/g, "");

/** Business-wide structured data (ProfessionalService + the two people + WebSite). */
export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BRAND.name,
        inLanguage: ["fr", "en"],
        publisher: { "@id": `${SITE_URL}/#business` },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#business`,
        name: BRAND.name,
        url: SITE_URL,
        logo: abs("/logo-medstudio.png"),
        image: abs(DEFAULT_OG_IMAGE),
        description:
          "Studio de création à Casablanca : identité visuelle, print et packaging, sites web sur mesure (vitrines, boutiques en ligne, blogs).",
        telephone: tel(BRAND.phoneDesign),
        areaServed: [
          { "@type": "City", name: BRAND.city },
          { "@type": "Country", name: BRAND.country },
        ],
        address: { "@type": "PostalAddress", addressLocality: BRAND.city, addressCountry: "MA" },
        contactPoint: [
          { "@type": "ContactPoint", contactType: "customer service", telephone: tel(BRAND.phoneDesign), areaServed: "MA", availableLanguage: ["fr", "en", "ar"] },
          { "@type": "ContactPoint", contactType: "sales", telephone: tel(BRAND.phoneDev), areaServed: "MA", availableLanguage: ["fr", "en", "ar"] },
        ],
        employee: [{ "@id": `${SITE_URL}/#mohamed` }, { "@id": `${SITE_URL}/#najah` }],
        knowsAbout: ["Identité visuelle", "Logo", "Packaging", "Design print", "Création de site web", "Boutique en ligne", "Cybersécurité web", "Brand identity", "Graphic design", "Web development", "E-commerce"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services",
          itemListElement: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.short } })),
        },
      },
      { "@type": "Person", "@id": `${SITE_URL}/#mohamed`, name: BRAND.designer, jobTitle: "Infographiste", telephone: tel(BRAND.phoneDesign), worksFor: { "@id": `${SITE_URL}/#business` } },
      { "@type": "Person", "@id": `${SITE_URL}/#najah`, name: BRAND.developer, jobTitle: "Développeur web", telephone: tel(BRAND.phoneDev), url: BRAND.developerSite, worksFor: { "@id": `${SITE_URL}/#business` } },
    ],
  };
}

export const faqJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
});

export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
});

export type SitemapEntry = { path: string; priority: string; images: string[]; alt?: { fr: string; en: string } | undefined };

/** All indexable URLs (French + English), with hreflang twins and images. */
export function sitemapEntries(): SitemapEntry[] {
  const twin = new Map<string, { fr: string; en: string }>();
  for (const [fr, en] of PAGE_PAIRS) {
    twin.set(fr, { fr, en });
    twin.set(en, { fr, en });
  }
  const e = (path: string, priority: string, images: string[] = []): SitemapEntry => ({ path, priority, images, alt: twin.get(path) });
  const entries: SitemapEntry[] = [
    e("/", "1.0", [DEFAULT_OG_IMAGE]),
    e("/en", "1.0", [DEFAULT_OG_IMAGE]),
    e("/services", "0.9"),
    e("/en/services", "0.9"),
    e("/portfolio", "0.9"),
    e("/a-propos", "0.7"),
    e("/en/about", "0.7"),
    e("/contact", "0.8"),
    e("/en/contact", "0.8"),
    e("/guides", "0.7"),
    e("/en/guides", "0.7"),
  ];
  for (const c of CITY_PAGES) entries.push(e(`/services/${c.slug}`, "0.9"));
  for (const c of CITY_PAGES_EN) entries.push(e(`/en/services/${c.slug}`, "0.9"));
  for (const g of GUIDES) entries.push(e(g.lang === "en" ? `/en/guides/${g.slug}` : `/guides/${g.slug}`, "0.6"));
  for (const p of PROJECTS) entries.push(e(`/portfolio/${p.slug}`, "0.6", [p.cover, ...(p.gallery ?? [])].slice(0, 8)));
  return entries;
}
