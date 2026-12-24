import { useRouterState } from "@tanstack/react-router";

import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { langOf } from "@/lib/i18n";
import { BRAND } from "@/lib/site-data";

export function WhatsAppFloat() {
  const en = useRouterState({ select: (s) => langOf(s.location.pathname) === "en" });
  return (
    <a
      href={`https://wa.me/${BRAND.whatsapp}`}
      target="_blank"
      rel="noreferrer"
      aria-label={en ? "Message us on WhatsApp" : "Écrire sur WhatsApp"}
      className="fixed bottom-6 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgb(37_211_102/0.65)] ring-2 ring-white/70 transition-transform hover:-translate-y-0.5 hover:bg-[#1ebe5a] sm:bottom-8 sm:right-8"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
