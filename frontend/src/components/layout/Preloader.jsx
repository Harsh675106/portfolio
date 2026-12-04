import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "../../lib/gsap";
import { Chars } from "../ui/Text";

const SESSION_KEY = "hk-intro-seen";

function shouldShow() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return !window.sessionStorage.getItem(SESSION_KEY);
  } catch {
    return true;
  }
}

/** Short (~1.6s) first-visit intro: a counter, the name, then a curtain lift into the hero. */
export default function Preloader({ onDone }) {
  const [active, setActive] = useState(shouldShow);
  const root = useRef(null);
  const count = useRef(null);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    if (!active) return;
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* storage unavailable: the intro simply plays again next time */
    }
  }, [active]);

  useGSAP(
    () => {
      if (!active) {
        doneRef.current();
        return;
      }
      const html = document.documentElement;
      html.classList.add("is-loading");
      const counter = { v: 0 };

      gsap
        .timeline({
          defaults: { ease: "expo.out" },
          onComplete: () => {
            html.classList.remove("is-loading");
            setActive(false);
          },
        })
        .from(".pl-char", { yPercent: 120, duration: 0.9, stagger: 0.035 }, 0)
        .to(
          counter,
          {
            v: 100,
            duration: 1.05,
            ease: "power2.inOut",
            onUpdate: () => {
              if (count.current) count.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
            },
          },
          0
        )
        .to(".pl-bar", { scaleX: 1, duration: 1.05, ease: "power2.inOut" }, 0)
        .to(".pl-content", { yPercent: -40, autoAlpha: 0, duration: 0.45, ease: "power2.in" }, 1.1)
        .add(() => doneRef.current(), 1.25)
        .to(root.current, { yPercent: -100, duration: 0.85, ease: "expo.inOut" }, 1.25);

      return () => html.classList.remove("is-loading");
    },
    { scope: root, dependencies: [active] }
  );

  if (!active) return null;

  return (
    <div ref={root} className="preloader" aria-hidden="true">
      <div className="pl-content">
        <p className="pl-name display">
          <span className="pl-mask">
            <Chars text="Harsh Kumar" className="pl-char" />
          </span>
        </p>
        <div className="pl-meta mono">
          <span>AI/ML · Full-Stack</span>
          <span ref={count}>000</span>
        </div>
        <div className="pl-track">
          <span className="pl-bar" />
        </div>
      </div>
    </div>
  );
}
