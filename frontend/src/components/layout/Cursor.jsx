import { useRef } from "react";
import { gsap, useGSAP } from "../../lib/gsap";

const INTERACTIVE = "a, button, input, textarea, select, label, [data-cursor]";

/** Trailing ring that grows over interactive elements and shows a label over [data-cursor]. */
export default function Cursor() {
  const ring = useRef(null);
  const label = useRef(null);

  useGSAP(() => {
    const el = ring.current;
    const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
    let visible = false;

    const onMove = (e) => {
      if (!visible) {
        gsap.set(el, { x: e.clientX, y: e.clientY });
        gsap.to(el, { autoAlpha: 1, duration: 0.3 });
        visible = true;
      }
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const onOver = (e) => {
      const target = e.target.closest?.(INTERACTIVE);
      const text = target?.getAttribute("data-cursor") || "";
      el.classList.toggle("is-hover", Boolean(target) && !text);
      el.classList.toggle("has-label", Boolean(text));
      label.current.textContent = text;
    };

    const onLeave = () => {
      gsap.to(el, { autoAlpha: 0, duration: 0.3 });
      visible = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  });

  return (
    <div ref={ring} className="cursor" aria-hidden="true">
      <span className="cursor-ring" />
      <span ref={label} className="cursor-label" />
    </div>
  );
}
