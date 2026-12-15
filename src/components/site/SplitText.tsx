import { useEffect, useRef, useState, type CSSProperties, type ElementType } from "react";

type Props = { text: string; as?: ElementType; className?: string; delay?: number };

/** Headline whose words slide up out of a mask when scrolled into view. "\n" makes a line break. */
export function SplitText({ text, as: Tag = "h2", className = "", delay = 0 }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return setShown(true);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  let i = 0;
  return (
    <Tag ref={ref} aria-label={text.replace(/\n/g, " ")} className={`${shown ? "is-in" : ""} ${className}`}>
      {text.split("\n").map((line, li) => (
        <span key={li} aria-hidden className="block">
          {line.split(" ").map((w, wi) => (
            <span key={wi}>
              <span className="split-word">
                <span style={{ "--d": `${delay + i++ * 70}ms` } as CSSProperties}>{w}</span>
              </span>{" "}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
