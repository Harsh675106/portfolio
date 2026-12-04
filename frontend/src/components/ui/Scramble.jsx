import { useEffect, useRef } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&/<>_+=*";
const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Decodes `text` from random glyphs the first time it scrolls into view (and again on hover
 * when `replayOnHover` is set). Screen readers only ever get the real text.
 */
export default function Scramble({ text, duration = 700, replayOnHover = false, className = "" }) {
  const out = useRef(null);
  const frame = useRef(0);

  useEffect(() => {
    const el = out.current;
    // Write into React's own text node so later renders keep working.
    const node = el?.firstChild;
    if (!el || !node || reduceMotion()) return undefined;
    const write = (value) => {
      node.nodeValue = value;
    };

    const play = () => {
      cancelAnimationFrame(frame.current);
      const chars = [...text];
      // Each character settles at its own moment, left to right with a little jitter.
      const settle = chars.map((_, i) => (i / chars.length) * 0.65 + Math.random() * 0.35);
      const start = performance.now();
      let lastSwap = 0;

      const tick = (now) => {
        const t = (now - start) / duration;
        if (now - lastSwap > 45) {
          lastSwap = now;
          const shown = chars.map((c, i) =>
            c === " " || t >= settle[i] ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0]
          );
          write(shown.join(""));
        }
        if (t < 1) frame.current = requestAnimationFrame(tick);
        else write(text);
      };
      frame.current = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        play();
        io.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    io.observe(el);

    const host = el.parentElement;
    if (replayOnHover) host?.addEventListener("pointerenter", play);

    return () => {
      io.disconnect();
      cancelAnimationFrame(frame.current);
      if (replayOnHover) host?.removeEventListener("pointerenter", play);
      write(text);
    };
  }, [text, duration, replayOnHover]);

  return (
    <span className={`scramble ${className}`}>
      <span className="sr-only">{text}</span>
      <span ref={out} aria-hidden="true">
        {text}
      </span>
    </span>
  );
}
