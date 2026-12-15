import type { CSSProperties } from "react";

const d = (s: number): CSSProperties => ({ "--d": `${s}s` }) as CSSProperties;

/** Row of small "H" marks, drawn as one path per mark so they can trace in sequence. */
function HPattern() {
  const marks: { x: number; y: number }[] = [];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 24; col++) {
      marks.push({ x: 52 + col * 27 + (row % 2) * 13, y: 42 + row * 24 });
    }
  }
  return (
    <g strokeWidth="1.2" opacity="0.7">
      {marks.map((m, i) => (
        <path
          key={i}
          pathLength={1}
          d={`M${m.x} ${m.y}v12M${m.x + 8} ${m.y}v12M${m.x} ${m.y + 6}h8`}
          style={d(0.6 + (i % 24) * 0.035 + Math.floor(i / 24) * 0.12)}
        />
      ))}
    </g>
  );
}

/**
 * Line-drawing of a studio "shop front": a sign band, a window with a screen full
 * of code and a window with a vector curve being drawn. Strokes trace themselves in.
 */
export function IntroSketch() {
  return (
    <svg
      viewBox="0 0 720 520"
      role="img"
      aria-label="Croquis d'un atelier : un écran de code et une courbe vectorielle sous l'enseigne Hdesign"
      className="sketch mx-auto w-full max-w-[720px] text-foreground"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
    >
      <defs>
        <radialGradient id="warm" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="oklch(0.9 0.08 65)" stopOpacity="0.55" />
          <stop offset="100%" stopColor="oklch(0.9 0.08 65)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* glow behind the sign and windows */}
      <ellipse className="glow-in" style={d(2.4)} cx="360" cy="100" rx="120" ry="70" fill="url(#warm)" stroke="none" />
      <rect className="glow-in" style={d(2.8)} x="62" y="236" width="270" height="210" rx="44" fill="url(#warm)" stroke="none" />
      <rect className="glow-in" style={d(3)} x="390" y="236" width="260" height="210" rx="44" fill="url(#warm)" stroke="none" />

      {/* outer frame + sign band */}
      <rect pathLength={1} x="20" y="22" width="680" height="440" rx="2" style={d(0)} />
      <line pathLength={1} x1="20" y1="170" x2="700" y2="170" style={d(0.3)} />
      <HPattern />

      {/* sign: big H monogram */}
      <g strokeWidth="2.4">
        <path pathLength={1} d="M330 58v82" style={d(1.6)} />
        <path pathLength={1} d="M390 58v82" style={d(1.8)} />
        <path pathLength={1} d="M330 99h60" style={d(2.0)} />
        <rect pathLength={1} x="308" y="44" width="104" height="110" rx="18" style={d(1.4)} />
      </g>

      {/* left window: screen with code */}
      <rect pathLength={1} x="62" y="236" width="270" height="210" rx="44" style={d(1.0)} />
      <rect pathLength={1} x="100" y="268" width="194" height="118" rx="10" style={d(1.5)} />
      <path pathLength={1} d="M174 386v26M138 414h120" style={d(2.0)} />
      <path pathLength={1} d="M132 300l-16 18 16 18" style={d(2.3)} />
      <path pathLength={1} d="M262 300l16 18-16 18" style={d(2.4)} />
      <path pathLength={1} d="M214 292l-22 52" style={d(2.5)} />
      <path pathLength={1} d="M146 362h50M206 362h36" strokeWidth="1.2" style={d(2.7)} />

      {/* right window: vector curve */}
      <rect pathLength={1} x="390" y="236" width="260" height="210" rx="44" style={d(1.2)} />
      <path pathLength={1} d="M428 396C458 300 500 270 520 330S588 400 618 290" strokeWidth="2" style={d(2.0)} />
      <path pathLength={1} d="M428 396L458 330M618 290l-22 -34" strokeWidth="1" opacity="0.6" style={d(2.6)} />
      <rect pathLength={1} x="422" y="390" width="12" height="12" style={d(2.7)} />
      <rect pathLength={1} x="612" y="284" width="12" height="12" style={d(2.8)} />
      <circle pathLength={1} cx="458" cy="330" r="5" style={d(2.8)} />
      <circle pathLength={1} cx="596" cy="256" r="5" style={d(2.9)} />
      <path pathLength={1} d="M520 330l8 -44 20 8z" opacity="0.8" style={d(3.0)} />

      {/* ground */}
      <path pathLength={1} d="M20 462L-8 500M700 462l28 38M20 462H700M120 480h480" strokeWidth="1.2" opacity="0.7" style={d(1.2)} />
    </svg>
  );
}
