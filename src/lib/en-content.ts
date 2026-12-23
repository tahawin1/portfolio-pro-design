/** English copy for the English pages (home, services, about, contact). */
export const EN_SERVICES = [
  {
    key: "identite-visuelle",
    title: "Brand identity",
    short: "Logo, brand guidelines and a consistent brand image, from concept to follow-up.",
    description: "A strong brand is recognised at a glance. We design consistent visual identities (logo, palette, typography, tone) that express your positioning and stay readable on every material, from print to digital.",
    features: ["Positioning research and competitor benchmark", "Logo creation and variations (colour, monochrome, favicon)", "Complete brand guidelines (colours, typefaces, usage)", "Roll-out on your existing communication materials", "Long-term support to keep your image consistent"],
    landing: "logo-design-casablanca",
  },
  {
    key: "design-web",
    title: "Web design and development",
    short: "Showcase websites, online stores and web apps: fast, secure and mobile-first.",
    description: "Custom websites designed with the same care as your printed materials, and built with solid security practices: HTTPS, protected forms and carefully handled customer data.",
    features: ["Showcase and service websites", "Online stores with catalogue, cart and orders", "Mobile-first, fast pages", "SEO basics: sitemap, structured data, clean tags", "Simple administration and guided handover"],
    landing: "web-design-casablanca",
  },
  {
    key: "print-packaging",
    title: "Print and packaging",
    short: "Brochures, catalogues, flyers, labels and packaging, with printer-ready files.",
    description: "Printed materials that get noticed and read easily. Every file is prepared to printing standards (formats, bleed, colours, mandatory mentions) and we can follow production with your printer.",
    features: ["Catalogues, brochures and leaflets", "Packaging and product labels", "Flyers, posters and roll-ups", "Realistic mockups before printing", "Production follow-up on request"],
    landing: "print-packaging-design-casablanca",
  },
] as const;

export const EN_VALUES = [
  { title: "Two experts, one project", text: "A graphic designer and a developer working together: one brief, from the logo to the live website." },
  { title: "Responsiveness", text: "First visuals within 48 hours and quick feedback at every step, so the project never loses momentum." },
  { title: "Tailor-made", text: "Every identity and every site is designed for your brand, never a recycled generic template." },
  { title: "Ongoing support", text: "Beyond delivery, follow-up to keep a consistent image across all your materials." },
];

export const EN_FAQ = [
  { question: "How long does a project usually take?", answer: "First creative routes arrive within 48 hours. The total time depends on the project: a few days for a simple print piece, 2 to 6 weeks for a complete identity or a custom website." },
  { question: "How does pricing work?", answer: "Each project gets a detailed quote before it starts, with a deposit at launch and the balance on delivery. Prices depend on the nature and scale of the project." },
  { question: "Do you work outside Casablanca?", answer: "Yes. We are based in Casablanca and work across Morocco and internationally. Most exchanges happen remotely (phone, WhatsApp, video call)." },
  { question: "Do you work in English?", answer: "Yes. We work in French and English, and our exchanges, quotes and files can be in either language." },
  { question: "Can I hire you for design only, or development only?", answer: "Yes. The two skills are complementary but independent: you can hire us for the brand identity only, for development of an existing mockup, or for the whole project." },
];

export const EN_CATEGORY: Record<string, string> = { "Identité visuelle": "Brand identity", Impression: "Print", "Site web": "Website" };
