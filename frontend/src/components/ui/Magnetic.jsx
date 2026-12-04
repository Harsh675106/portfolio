import { useRef } from "react";
import { gsap, useGSAP } from "../../lib/gsap";

/** Pulls its child toward the pointer (fine pointers only, motion allowed). */
export default function Magnetic({ children, strength = 0.3, className = "" }) {
  const outer = useRef(null);
  const inner = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const area = outer.current;
        const xTo = gsap.quickTo(inner.current, "x", { duration: 0.6, ease: "power3.out" });
        const yTo = gsap.quickTo(inner.current, "y", { duration: 0.6, ease: "power3.out" });

        const onMove = (e) => {
          const r = area.getBoundingClientRect();
          xTo((e.clientX - (r.left + r.width / 2)) * strength);
          yTo((e.clientY - (r.top + r.height / 2)) * strength);
        };
        const onLeave = () => {
          xTo(0);
          yTo(0);
        };

        area.addEventListener("pointermove", onMove);
        area.addEventListener("pointerleave", onLeave);
        return () => {
          area.removeEventListener("pointermove", onMove);
          area.removeEventListener("pointerleave", onLeave);
        };
      });
    },
    { scope: outer }
  );

  return (
    <span ref={outer} className={`magnetic ${className}`}>
      <span ref={inner} className="magnetic-inner">
        {children}
      </span>
    </span>
  );
}
