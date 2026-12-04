import { useCallback, useEffect, useMemo, useRef } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "../lib/gsap";
import { SmoothScrollContext } from "./smoothScroll";

const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

function resolveTop(target) {
  if (typeof target === "number") return target;
  const el = typeof target === "string" ? document.getElementById(target.replace(/^#/, "")) : target;
  if (!el) return null;
  return el.getBoundingClientRect().top + window.scrollY;
}

/**
 * Lenis smooth scrolling (desktop + fine pointer only), driven by GSAP's ticker so
 * ScrollTrigger and Lenis share a single requestAnimationFrame loop.
 */
export default function SmoothScrollProvider({ enabled, children }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (!enabled) return undefined;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
      autoRaf: false,
    });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [enabled]);

  const scrollTo = useCallback((target, { immediate = false, offset = 0 } = {}) => {
    const top = resolveTop(target);
    if (top == null) return;
    const y = Math.max(0, top + offset);

    if (lenisRef.current) {
      lenisRef.current.scrollTo(y, { immediate, duration: 1.4, easing: easeOutQuart, force: true });
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: y, behavior: immediate || reduce ? "auto" : "smooth" });
  }, []);

  const stop = useCallback(() => lenisRef.current?.stop(), []);
  const start = useCallback(() => lenisRef.current?.start(), []);

  const value = useMemo(
    () => ({ scrollTo, stop, start, isSmooth: enabled }),
    [scrollTo, stop, start, enabled]
  );

  return <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>;
}
