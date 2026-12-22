import { useEffect, useRef, type ReactNode } from "react";

/**
 * Endless horizontal ticker. It drifts on its own and speeds up (and can reverse)
 * with the page's scroll velocity.
 */
export function Marquee({ children, speed = 0.6, className = "" }: { children: ReactNode; speed?: number; className?: string }) {
  const track = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = 0,
      last = window.scrollY,
      vel = 0,
      dir = 1,
      raf = 0,
      prev = performance.now();
    const loop = (now: number) => {
      const k = Math.min(3, (now - prev) / 16.667); // same pace on 60 and 120 Hz screens
      prev = now;
      const y = window.scrollY;
      vel += (Math.abs(y - last) - vel) * 0.1;
      if (y !== last) dir = y > last ? 1 : -1;
      last = y;
      if (!reduce) x -= (speed + vel * 0.18) * dir * k;
      const half = el.scrollWidth / 2;
      if (half > 0) {
        if (x <= -half) x += half;
        if (x > 0) x -= half;
      }
      el.style.transform = `translate3d(${x}px,0,0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [speed]);

  return (
    <div className={`overflow-hidden ${className}`}>
      <div ref={track} className="flex w-max items-center will-change-transform">
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
