import { useEffect, useRef } from "react";

const BARS = [0.35, 0.6, 0.9, 0.55, 1, 0.7, 0.45, 0.8, 0.5, 0.95, 0.6, 0.4, 0.75, 0.5, 0.3];

/**
 * Illustrated "core" for Aether AI (no screenshot exists): orbit rings, a voice waveform and
 * HUD labels taken from the project. Loops are CSS transforms only and pause off-screen.
 */
export default function AetherVisual() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("is-running", e.isIntersecting), {
      rootMargin: "100px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="aether" role="img" aria-label="Illustration of the Aether AI voice core">
      <div className="aether-grid" />
      <div className="aether-core">
        <span className="aether-orbit aether-orbit--1">
          <i />
        </span>
        <span className="aether-orbit aether-orbit--2">
          <i />
        </span>
        <span className="aether-orbit aether-orbit--3">
          <i />
        </span>
        <span className="aether-sphere" />
      </div>
      <div className="aether-wave">
        {BARS.map((h, i) => (
          <span key={i} style={{ "--h": h, "--d": `${(i % 5) * 0.12}s` }} />
        ))}
      </div>
      <div className="aether-hud aether-hud--model mono">Qwen 2.5 · local</div>
      <div className="aether-hud aether-hud--quote mono">“open github in a new tab”</div>
      <div className="aether-hud aether-hud--voice mono">
        <span className="status-dot" /> Voice · listening
      </div>
      <div className="aether-hud aether-hud--link mono">Live web ↔ Local model</div>
    </div>
  );
}
