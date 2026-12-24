import { useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { Cursor } from "@/components/site/Cursor";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";

export function PageShell({ children, flush = false }: { children: ReactNode; flush?: boolean }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Inner pages need room for the floating nav; the home hero is full-bleed. */}
      <main id="top" key={pathname} className={`page-in ${flush ? "" : "pt-32"}`}>
        {children}
      </main>
      <Footer fade={!flush} />
      <WhatsAppFloat />
      <ScrollProgress />
      <Cursor />
      <div aria-hidden className="grain" />
    </div>
  );
}
