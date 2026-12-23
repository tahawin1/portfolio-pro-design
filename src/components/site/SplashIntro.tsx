import { useEffect, useState } from "react";

const KEY = "medstudio-intro-seen";

/** Écran d'entrée : le logo se dévoile au pinceau, puis le rideau se lève. Une fois par session. */
export function SplashIntro() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* ignore */
    }
    if (seen || reduce) {
      setGone(true);
      return;
    }
    const lock = document.documentElement.style;
    lock.overflow = "hidden";
    const t = window.setTimeout(() => {
      lock.overflow = "";
      setGone(true);
    }, 3700);
    return () => {
      window.clearTimeout(t);
      lock.overflow = "";
    };
  }, []);

  if (gone) return null;

  return (
    <div className="splash" aria-hidden>
      <div className="splash-glow splash-glow-a" />
      <div className="splash-glow splash-glow-b" />
      <div className="splash-inner">
        <img src="/logo-medstudio-light.png" alt="" className="splash-logo" width={1200} height={340} />
        <span className="splash-line" />
        <p className="splash-tag">Infographiste &amp; développeur · Casablanca</p>
      </div>
    </div>
  );
}
