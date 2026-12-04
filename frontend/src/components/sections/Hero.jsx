import { useEffect, useRef } from "react";
import { gsap, useGSAP, MEDIA } from "../../lib/gsap";
import { HERO_ROLES, PROFILE } from "../../data/portfolio";
import { useSmoothScroll } from "../../context/smoothScroll";
import useLocalTime from "../../hooks/useLocalTime";
import Button from "../ui/Button";
import Magnetic from "../ui/Magnetic";
import { Chars } from "../ui/Text";

const PHOTO_SIZES = "(max-width: 767px) 96vw, (max-width: 1023px) 60vw, 40vw";
const imgPriority = { fetchpriority: "high" };

/** The name is drawn twice: a solid copy behind the portrait and an outlined copy in front,
 *  so it stays legible where the photo overlaps it. */
function NameLayer({ variant }) {
  return (
    <div className={`hero-name hero-name--${variant}`} aria-hidden="true">
      <span className="hero-word hero-word--first">
        <Chars text="Harsh" className="hero-char" />
      </span>
      <span className="hero-word hero-word--last">
        <Chars text="Kumar" className="hero-char" />
      </span>
    </div>
  );
}

export default function Hero({ introReady }) {
  const root = useRef(null);
  const intro = useRef(null);
  const ready = useRef(introReady);
  const { scrollTo } = useSmoothScroll();
  const time = useLocalTime(PROFILE.timezone);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motion, () => {
        // Intro — built paused, played once the preloader lifts.
        const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
        tl.from(".hero-name--back .hero-char", { yPercent: 118, duration: 1.4, stagger: 0.045 }, 0)
          .from(".hero-name--front .hero-char", { yPercent: 118, duration: 1.4, stagger: 0.045 }, 0)
          .from(".hero-photo-inner", { yPercent: 12, autoAlpha: 0, scale: 1.05, duration: 1.6 }, 0.12)
          .from(".hero-ring", { scale: 0.7, autoAlpha: 0, duration: 1.8 }, 0.05)
          .from(".hero-fade", { y: 26, autoAlpha: 0, duration: 1.1, stagger: 0.07 }, 0.45);
        intro.current = tl;
        if (ready.current) tl.progress(1);

        // Scroll: the About panel slides over the sticky hero while the name splits apart,
        // the portrait recedes and the scene dims.
        const about = document.getElementById("about");
        if (about) {
          gsap
            .timeline({
              defaults: { ease: "none" },
              scrollTrigger: { trigger: about, start: "top bottom", end: "top top", scrub: true },
            })
            .to(".hero-word--first", { xPercent: -24 }, 0)
            .to(".hero-word--last", { xPercent: 24 }, 0)
            .to(".hero-photo", { yPercent: -6, scale: 0.9 }, 0)
            .to(".hero-ring-wrap", { rotate: 75, scale: 1.2 }, 0)
            .to(".hero-ui", { autoAlpha: 0, y: -60 }, 0)
            .to(".hero-shade", { opacity: 0.8 }, 0);
        }

        return () => {
          intro.current = null;
        };
      });

      // Desktop pointer depth: the filled name, portrait and outlined name drift at different
      // depths (x/y — separate from the scroll timeline's xPercent/yPercent), and a small dot-grid
      // spotlight trails the cursor. Only transforms and one small layer's background move.
      mm.add(`${MEDIA.motion} and ${MEDIA.finePointer} and ${MEDIA.desktop}`, () => {
        const el = root.current;
        const spot = el.querySelector(".hero-spot");
        const layers = [
          [".hero-name--back .hero-word", 10],
          [".hero-photo", 18],
          [".hero-name--front .hero-word", 34],
          [".hero-ring-wrap", -14],
        ].map(([sel, depth]) => ({
          depth,
          x: gsap.quickTo(sel, "x", { duration: 1.1, ease: "power3.out" }),
          y: gsap.quickTo(sel, "y", { duration: 1.1, ease: "power3.out" }),
        }));

        // The spot moves with transforms; its background counter-scrolls so the dots stay put.
        const pos = { x: 0, y: 0 };
        const renderSpot = () => {
          spot.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
          spot.style.backgroundPosition = `${-pos.x}px ${-pos.y}px`;
        };
        const spotX = gsap.quickTo(pos, "x", { duration: 0.45, ease: "power3.out", onUpdate: renderSpot });
        const spotY = gsap.quickTo(pos, "y", { duration: 0.45, ease: "power3.out", onUpdate: renderSpot });

        const onMove = (e) => {
          const r = el.getBoundingClientRect();
          const cx = e.clientX - r.left;
          const cy = e.clientY - r.top;
          const px = cx / r.width - 0.5;
          const py = cy / r.height - 0.5;
          layers.forEach((l) => {
            l.x(px * l.depth);
            l.y(py * l.depth * 0.6);
          });
          spotX(cx);
          spotY(cy);
          el.classList.add("is-lit");
        };
        const onLeave = () => {
          layers.forEach((l) => {
            l.x(0);
            l.y(0);
          });
          el.classList.remove("is-lit");
        };
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
        return () => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
          el.classList.remove("is-lit");
        };
      });
    },
    { scope: root }
  );

  useEffect(() => {
    ready.current = introReady;
    if (introReady) intro.current?.play();
  }, [introReady]);

  // Pause the decorative loops once the hero is covered.
  useEffect(() => {
    const el = root.current;
    const io = new IntersectionObserver(([entry]) => el.classList.toggle("is-offscreen", !entry.isIntersecting), {
      threshold: 0.02,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const goTo = (id) => (e) => {
    e.preventDefault();
    scrollTo(id);
  };

  return (
    <section ref={root} id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid" />
        <div className="hero-spot" />
        <div className="hero-glow" />
      </div>

      <div className="hero-ring-wrap" aria-hidden="true">
        <svg className="hero-ring" viewBox="0 0 400 400" fill="none">
          <circle cx="200" cy="200" r="196" stroke="currentColor" strokeOpacity="0.16" />
          <circle cx="200" cy="200" r="172" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="2 9" />
          <circle
            cx="200"
            cy="200"
            r="150"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeDasharray="120 820"
            strokeLinecap="round"
          />
          <path d="M200 0v18M200 382v18M0 200h18M382 200h18" stroke="currentColor" strokeOpacity="0.5" />
        </svg>
      </div>

      <h1 id="hero-title" className="sr-only">
        Harsh Kumar — {PROFILE.role}
      </h1>

      <NameLayer variant="back" />

      <div className="hero-photo-wrap">
        <div className="hero-photo">
          <div className="hero-photo-inner">
            <picture>
              <source
                type="image/avif"
                srcSet="/HarshImage-sm.avif 560w, /HarshImage.avif 1048w"
                sizes={PHOTO_SIZES}
              />
              <source
                type="image/webp"
                srcSet="/HarshImage-sm.webp 560w, /HarshImage.webp 1048w"
                sizes={PHOTO_SIZES}
              />
              <img
                src="/HarshImage.png"
                width="1048"
                height="1490"
                alt="Portrait of Harsh Kumar"
                className="hero-img"
                decoding="async"
                {...imgPriority}
              />
            </picture>
          </div>
        </div>
      </div>

      <NameLayer variant="front" />

      <div className="hero-shade" aria-hidden="true" />

      <div className="hero-ui">
        <div className="hero-top container-x">
          <p className="hero-fade hero-kicker">
            <span className="status-dot" aria-hidden="true" />
            {PROFILE.availability}
          </p>
          <p className="hero-fade hero-clock mono">
            Ludhiana, IN <span aria-hidden="true">—</span> {time} IST
          </p>
        </div>

        <div className="hero-bottom container-x">
          <div className="hero-intro">
            <p className="hero-fade hero-role">
              AI/ML Engineer <span className="serif-em">&amp;</span> Full-Stack Developer
            </p>
            <p className="hero-fade hero-lede">
              B.Tech CSE at {PROFILE.collegeShort}. I build intelligent products — from diagnostic AI to
              autonomous desktop agents — and ship them end to end.
            </p>
          </div>

          <div className="hero-actions">
            <div className="hero-fade hero-roles" aria-label={`Building with ${HERO_ROLES.join(", ")}`}>
              <span className="mono hero-roles-label">Now building</span>
              <span className="hero-roles-window" aria-hidden="true">
                <span className="hero-roles-track">
                  {[...HERO_ROLES, HERO_ROLES[0]].map((r, i) => (
                    <span key={i}>{r}</span>
                  ))}
                </span>
              </span>
            </div>
            <div className="hero-fade hero-ctas">
              <Magnetic>
                <Button href="#work" onClick={goTo("work")} arrow="down" data-cursor="">
                  View work
                </Button>
              </Magnetic>
              <Magnetic>
                <Button href={PROFILE.resume} variant="ghost" external>
                  Résumé
                </Button>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
