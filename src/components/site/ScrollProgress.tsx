import { useEffect, useRef } from "react";

/** Thin vertical gauge on the right edge showing how far down the page you are. */
export function ScrollProgress() {
  const bar = useRef<HTMLSpanElement | null>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (bar.current) bar.current.style.transform = `scaleY(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div aria-hidden className="pointer-events-none fixed top-1/2 right-4 z-30 hidden h-32 w-px -translate-y-1/2 bg-border md:block">
      <span ref={bar} className="absolute inset-0 origin-top scale-y-0 bg-foreground" />
    </div>
  );
}
