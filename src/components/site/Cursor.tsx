import { useEffect, useRef, useState } from "react";

import { canHover } from "@/components/site/fx";

/**
 * Soft ring that trails the pointer. It grows over links and buttons, and shows a
 * word (e.g. "Voir") over anything tagged with data-cursor="...".
 */
export function Cursor() {
  const ring = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState("");
  const [mode, setMode] = useState<"idle" | "link" | "label">("idle");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!canHover()) return;
    setEnabled(true);
    let x = -100,
      y = -100,
      rx = -100,
      ry = -100,
      raf = 0;

    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
    };
    const over = (e: Event) => {
      const t = e.target as HTMLElement | null;
      const tagged = t?.closest<HTMLElement>("[data-cursor]");
      if (tagged) {
        setLabel(tagged.dataset["cursor"] ?? "");
        setMode("label");
      } else if (t?.closest("a,button,summary,input,textarea,select")) {
        setMode("link");
      } else {
        setMode("idle");
      }
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;
  const size = mode === "label" ? 96 : mode === "link" ? 56 : 14;
  return (
    <div ref={ring} aria-hidden className="pointer-events-none fixed top-0 left-0 z-[70] will-change-transform">
      <div
        className="flex items-center justify-center rounded-full border border-[oklch(0.24_0.05_205)] text-[10px] tracking-[0.2em] text-[oklch(0.97_0.02_190)] uppercase transition-[width,height,background-color] duration-300 ease-out"
        style={{
          width: size,
          height: size,
          backgroundColor: mode === "label" ? "oklch(0.24 0.05 205)" : mode === "link" ? "oklch(0.24 0.05 205 / 14%)" : "oklch(0.24 0.05 205)",
        }}
      >
        {mode === "label" ? label : ""}
      </div>
    </div>
  );
}
