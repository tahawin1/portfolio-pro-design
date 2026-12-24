import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { MapPin, Phone } from "lucide-react";

import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { PageShell } from "@/components/site/PageShell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { abs, pageHead, SITE_URL } from "@/lib/seo";
import { BRAND } from "@/lib/site-data";

export const Route = createFileRoute("/en/contact")({
  head: () => {
    const title = `Contact: Get a Free Quote | ${BRAND.name}, Casablanca`;
    const description = `Contact ${BRAND.owner} for your brand identity, print or website project in ${BRAND.city}, Morocco. Free quote, fast reply.`;
    return pageHead({
      title,
      description,
      path: "/en/contact",
      lang: "en",
      jsonLd: [{ "@context": "https://schema.org", "@type": "ContactPage", name: title, url: abs("/en/contact"), inLanguage: "en", about: { "@id": `${SITE_URL}/#business` } }],
    });
  },
  component: EnContactPage,
});

const PROJECT_TYPES = ["Brand identity", "Website", "Print & packaging", "Other"];

function EnContactPage() {
  const [name, setName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello, my name is ${name || "—"}.`,
      `Project type: ${projectType}`,
      message ? `Message: ${message}` : "",
      contactInfo ? `Contact me at: ${contactInfo}` : "",
    ].filter(Boolean);
    const text = encodeURIComponent(lines.join("\n"));
    window.open(`https://wa.me/${BRAND.whatsapp}?text=${text}`, "_blank", "noreferrer");
  };

  return (
    <PageShell>
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Contact
          </p>
          <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.05] sm:text-5xl">
            Let's talk about <span className="text-gradient-ember">your project</span>
          </h1>
          <p className="mt-6 max-w-xl text-muted-foreground">
            Describe your needs in a few lines and we will come back with a clear proposal
            and a precise timeline. We work in French and English.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            <a
              href={`tel:${BRAND.phoneDesign.replace(/\s/g, "")}`}
              className="surface-card flex items-center gap-4 rounded-lg px-5 py-4 transition-colors hover:bg-secondary"
            >
              <Phone className="h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Mohamed Nassik · Graphic designer</p>
                <p className="font-semibold">{BRAND.phoneDesign}</p>
              </div>
            </a>
            <a
              href={`tel:${BRAND.phoneDev.replace(/\s/g, "")}`}
              className="surface-card flex items-center gap-4 rounded-lg px-5 py-4 transition-colors hover:bg-secondary"
            >
              <Phone className="h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Najah Taha · Web developer</p>
                <p className="font-semibold">{BRAND.phoneDev}</p>
              </div>
            </a>
            <a
              href={`https://wa.me/${BRAND.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="btn-gradient flex items-center gap-4 rounded-lg px-5 py-4 shadow-[var(--shadow-ember)] transition-transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <div>
                <p className="text-xs opacity-90">Fast reply</p>
                <p className="font-semibold">Message us on WhatsApp</p>
              </div>
            </a>
            <div className="surface-card flex items-center gap-4 rounded-lg px-5 py-4">
              <MapPin className="h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Service area</p>
                <p className="font-semibold">
                  {BRAND.city}, Morocco, and remotely worldwide
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="surface-card space-y-5 rounded-xl p-6 md:p-8">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-2"
                required
              />
            </div>
            <div>
              <Label htmlFor="contactInfo">Phone or email</Label>
              <Input
                id="contactInfo"
                value={contactInfo}
                onChange={(e) => setContactInfo(e.target.value)}
                placeholder="How can we reach you"
                className="mt-2"
                required
              />
            </div>
            <div>
              <Label htmlFor="projectType">Project type</Label>
              <select
                id="projectType"
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                className="mt-2 flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                {PROJECT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <Label htmlFor="message">Your project in a few words</Label>
              <Textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your needs, your timeline, your approximate budget..."
                className="mt-2 min-h-32"
                required
              />
            </div>
            <button
              type="submit"
              className="btn-gradient flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold shadow-[var(--shadow-ember)] transition-transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="h-4 w-4" /> Send via WhatsApp
            </button>
            <p className="text-center text-xs text-muted-foreground">
              Clicking opens WhatsApp with your message pre-filled: you stay in control
              before sending.
            </p>
          </form>
        </div>
      </section>
    </PageShell>
  );
}
