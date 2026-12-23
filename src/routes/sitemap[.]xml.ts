import { createFileRoute } from "@tanstack/react-router";

import { abs, sitemapEntries } from "@/lib/seo";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const lastmod = new Date().toISOString().slice(0, 10);
        const urls = sitemapEntries()
          .map(
            (e) =>
              `  <url>\n    <loc>${esc(abs(e.path))}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${e.priority}</priority>\n${e.alt ? [["fr", e.alt.fr], ["en", e.alt.en], ["x-default", e.alt.fr]].map(([l, p]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${esc(abs(p!))}"/>\n`).join("") : ""}${e.images
                .map((img) => `    <image:image><image:loc>${esc(abs(img))}</image:loc></image:image>\n`)
                .join("")}  </url>`,
          )
          .join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
        return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
      },
    },
  },
});
