import type { CityPage } from "@/lib/city-pages";
import type { Guide } from "@/lib/guides";
import { abs, breadcrumbJsonLd, pageHead, SITE_URL } from "@/lib/seo";
import { BRAND } from "@/lib/site-data";

export function landingHead(page: CityPage) {
  const en = page.lang === "en";
  const path = en ? `/en/services/${page.slug}` : `/services/${page.slug}`;
  return pageHead({
    title: page.title,
    description: page.description,
    path,
    lang: page.lang,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: page.h1,
        serviceType: page.serviceType,
        description: page.description,
        url: abs(path),
        inLanguage: page.lang,
        provider: { "@id": `${SITE_URL}/#business` },
        areaServed: { "@type": "City", name: BRAND.city },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        inLanguage: page.lang,
        mainEntity: page.faq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
      },
      breadcrumbJsonLd([
        { name: en ? "Home" : "Accueil", path: en ? "/en" : "/" },
        { name: "Services", path: en ? "/en/services" : "/services" },
        { name: page.label, path },
      ]),
    ],
  });
}

export function guideHead(g: Guide) {
  const en = g.lang === "en";
  const path = en ? `/en/guides/${g.slug}` : `/guides/${g.slug}`;
  return pageHead({
    title: g.title,
    description: g.description,
    path,
    lang: g.lang,
    type: "article",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: g.h1,
        description: g.description,
        inLanguage: g.lang,
        datePublished: g.date,
        dateModified: g.date,
        mainEntityOfPage: abs(path),
        image: abs("/og-medstudio.png"),
        author: { "@id": `${SITE_URL}/#business` },
        publisher: { "@id": `${SITE_URL}/#business` },
      },
      breadcrumbJsonLd([
        { name: en ? "Home" : "Accueil", path: en ? "/en" : "/" },
        { name: "Guides", path: en ? "/en/guides" : "/guides" },
        { name: g.h1, path },
      ]),
    ],
  });
}
