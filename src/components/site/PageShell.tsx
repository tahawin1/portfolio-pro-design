import type { ReactNode } from "react";

import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";

export function PageShell({ children, flush = false }: { children: ReactNode; flush?: boolean }) {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Inner pages need room for the floating nav; the home hero is full-bleed. */}
      <main id="top" className={flush ? "" : "pt-32"}>
        {children}
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
