import { useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type LightboxItem = { src: string; alt: string; title?: string | undefined; caption?: string | undefined };

/** Full-screen image viewer: arrows / swipe-friendly buttons, Escape to close. */
export function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const open = index !== null;
  const go = useCallback(
    (d: number) => {
      if (index === null) return;
      onIndex((index + d + items.length) % items.length);
    },
    [index, items.length, onIndex],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, go, onClose]);

  if (index === null) return null;
  const item = items[index];
  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title ?? item.alt}
      className="on-photo fixed inset-0 z-[90] flex flex-col bg-[oklch(0.2_0.045_205/0.94)] backdrop-blur-md"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-5 py-4 sm:px-8" onClick={(e) => e.stopPropagation()}>
        <span className="tracked text-[11px] opacity-80">
          {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </span>
        <button
          aria-label="Fermer"
          onClick={onClose}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:bg-secondary"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
        <img
          key={item.src}
          src={item.src}
          alt={item.alt}
          onClick={(e) => e.stopPropagation()}
          className="fade-up max-h-full max-w-full rounded-2xl object-contain shadow-[var(--shadow-card)]"
          style={{ "--d": "0s" } as React.CSSProperties}
        />
        {items.length > 1 && (
          <>
            <button
              aria-label="Image précédente"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              className="glass absolute left-3 flex h-11 w-11 items-center justify-center rounded-full sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              aria-label="Image suivante"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              className="glass absolute right-3 flex h-11 w-11 items-center justify-center rounded-full sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      <div className="px-6 py-5 text-center sm:py-7" onClick={(e) => e.stopPropagation()}>
        {item.title && <p className="font-display text-lg tracking-[0.18em] uppercase">{item.title}</p>}
        {item.caption && <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">{item.caption}</p>}
      </div>
    </div>
  );
}
