import { gsap, useGSAP, MEDIA } from "../lib/gsap";

/**
 * Declarative scroll reveals for a section. Content is visible by default (reduced motion,
 * no JS); the hidden "from" states are only applied when motion is allowed.
 *
 *   data-reveal="lines"    heading built from <Lines>: each line slides up out of its mask
 *   data-reveal="fade"     element rises and fades in (optional data-delay)
 *   data-reveal="stagger"  direct children rise in sequence
 *   data-speed="8"         desktop-only parallax drift, in % of the element's height
 */
export default function useSectionReveal(scope) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: MEDIA.motion, desktop: MEDIA.desktop }, ({ conditions }) => {
        if (!conditions.motion) return;
        const root = scope.current;
        if (!root) return;

        root.querySelectorAll('[data-reveal="lines"]').forEach((el) => {
          gsap.from(el.querySelectorAll(".line-inner"), {
            yPercent: 115,
            duration: 1.15,
            ease: "expo.out",
            stagger: 0.09,
            scrollTrigger: { trigger: el, start: "top 88%" },
          });
        });

        root.querySelectorAll('[data-reveal="fade"]').forEach((el) => {
          gsap.from(el, {
            y: 40,
            autoAlpha: 0,
            duration: 1.1,
            ease: "expo.out",
            delay: parseFloat(el.dataset.delay || "0"),
            scrollTrigger: { trigger: el, start: "top 90%" },
          });
        });

        root.querySelectorAll('[data-reveal="stagger"]').forEach((el) => {
          gsap.from(el.children, {
            y: 32,
            autoAlpha: 0,
            duration: 0.9,
            ease: "expo.out",
            stagger: 0.06,
            scrollTrigger: { trigger: el, start: "top 88%" },
          });
        });

        if (conditions.desktop) {
          root.querySelectorAll("[data-speed]").forEach((el) => {
            const speed = parseFloat(el.dataset.speed || "0");
            gsap.fromTo(
              el,
              { yPercent: speed },
              {
                yPercent: -speed,
                ease: "none",
                scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
              }
            );
          });
        }
      });
    },
    { scope }
  );
}
