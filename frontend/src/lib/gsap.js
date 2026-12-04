import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Mobile browsers resize the viewport when the URL bar shows/hides; don't recalculate for that.
ScrollTrigger.config({ ignoreMobileResize: true });
gsap.defaults({ ease: "power3.out", duration: 1 });

/** matchMedia condition sets shared by every section. */
export const MEDIA = {
  motion: "(prefers-reduced-motion: no-preference)",
  desktop: "(min-width: 1024px)",
  tablet: "(min-width: 768px)",
  finePointer: "(pointer: fine)",
};

export { gsap, ScrollTrigger, useGSAP };
