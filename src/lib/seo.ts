import { CITY_PAGES } from "@/lib/city-pages";
import { BRAND, FAQ, PROJECTS, SERVICES } from "@/lib/site-data";

/**
 * Public address of the site. Change it here (or set VITE_SITE_URL) once the real
 * domain is connected: canonical links, sitemap, robots.txt and structured data follow.
 */
export const SITE_URL = ((import.meta.env["VITE_SITE_URL"] as string | undefined) || "https://hdesign-two.vercel.app").replace(/\/$/, "");

export const DEFAULT_OG_IMAGE = "/og-medstudio.png";

export const abs = (path: string) => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`);

type PageSeo = { title: string; description: string; path: string; image?: string; type?: "website" | "article"; jsonLd?: unknown[] };

/** meta + canonical + Open Graph + Twitter + optional JSON-LD for one page. */
export function pageHead({ title, description, path, image = DEFAULT_OG_IMAGE, type = "website", jsonLd = [] }: PageSeo) {
  const url = abs(path);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { property: "og:image", content: abs(image) },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: abs(image) },
    ],
    links: [{ rel: "canonical", href: url }],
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
        inLanguage: "fr-MA",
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
          { "@type": "ContactPoint", contactType: "customer service", telephone: tel(BRAND.phoneDesign), areaServed: "MA", availableLanguage: ["fr", "ar"] },
          { "@type": "ContactPoint", contactType: "sales", telephone: tel(BRAND.phoneDev), areaServed: "MA", availableLanguage: ["fr", "ar"] },
        ],
        employee: [{ "@id": `${SITE_URL}/#mohamed` }, { "@id": `${SITE_URL}/#najah` }],
        knowsAbout: ["Identité visuelle", "Logo", "Packaging", "Design print", "Création de site web", "Boutique en ligne", "Cybersécurité web"],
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

/** All indexable URLs, with images for the image sitemap. */
export function sitemapEntries() {
  const pages = [
    { path: "/", priority: "1.0", images: [DEFAULT_OG_IMAGE] },
    { path: "/services", priority: "0.9", images: [] as string[] },
    { path: "/portfolio", priority: "0.9", images: [] as string[] },
    { path: "/a-propos", priority: "0.7", images: [] as string[] },
    { path: "/contact", priority: "0.8", images: [] as string[] },
  ];
  const cityPages = CITY_PAGES.map((c) => ({ path: `/services/${c.slug}`, priority: "0.9", images: [] as string[] }));
  const projects = PROJECTS.map((p) => ({
    path: `/portfolio/${p.slug}`,
    priority: "0.6",
    images: [p.cover, ...(p.gallery ?? [])].slice(0, 8),
  }));
  return [...pages, ...cityPages, ...projects];
}
