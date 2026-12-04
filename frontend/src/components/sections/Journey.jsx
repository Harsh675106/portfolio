import { useRef } from "react";
import { gsap, useGSAP, MEDIA, ScrollTrigger } from "../../lib/gsap";
import { JOURNEY } from "../../data/portfolio";
import useSectionReveal from "../../hooks/useSectionReveal";
import { Lines, SectionLabel } from "../ui/Text";

const pad = (n) => String(n).padStart(2, "0");

export default function Journey() {
  const root = useRef(null);
  const counter = useRef(null);
  const kind = useRef(null);
  useSectionReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: MEDIA.motion, desktop: MEDIA.desktop }, ({ conditions }) => {
        const items = gsap.utils.toArray(".tl-item");
        let current = -1;

        const setActive = (index, direction) => {
          if (index === current) return;
          current = index;
          items.forEach((el, i) => el.classList.toggle("is-active", i <= index));
          if (!counter.current) return;
          counter.current.textContent = pad(index + 1);
          kind.current.textContent = JOURNEY[index].type;
          if (conditions.motion) {
            gsap.fromTo(
              [counter.current, kind.current],
              { yPercent: direction > 0 ? 60 : -60, autoAlpha: 0 },
              { yPercent: 0, autoAlpha: 1, duration: 0.6, ease: "expo.out", overwrite: true }
            );
          }
        };

        items.forEach((el, i) => {
          ScrollTrigger.create({
            trigger: el,
            start: "top 62%",
            end: "bottom 62%",
            onEnter: () => setActive(i, 1),
            onEnterBack: () => setActive(i, -1),
          });
        });
        current = 0;
        items[0]?.classList.add("is-active");

        if (!conditions.motion) return;

        // The rail fills as you read down the timeline.
        gsap.fromTo(
          ".tl-rail-fill",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: ".tl-list", start: "top 62%", end: "bottom 62%", scrub: true },
          }
        );

        items.forEach((el) => {
          gsap.from(el.querySelector(".tl-card"), {
            x: conditions.desktop ? 60 : 0,
            y: conditions.desktop ? 0 : 40,
            autoAlpha: 0,
            duration: 1.1,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 85%" },
          });
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="journey" className="journey section-y" aria-labelledby="journey-title">
      <div className="container-x journey-grid">
        <div className="journey-aside">
          <div className="journey-sticky">
            <SectionLabel index="02">Journey</SectionLabel>
            <h2 id="journey-title" className="display title-lg" data-reveal="lines">
              <Lines lines={["Education", <span key="e">&amp; experience</span>]} />
            </h2>
            <p className="journey-lede" data-reveal="fade">
              From the classroom to the placement cell — the steps that shaped how I build.
            </p>
            <div className="journey-counter" aria-hidden="true">
              <span className="journey-count display">
                <span ref={counter}>01</span>
              </span>
              <span className="journey-total mono">
                / {pad(JOURNEY.length)} · <span ref={kind}>{JOURNEY[0].type}</span>
              </span>
            </div>
          </div>
        </div>

        <ol className="tl-list">
          <span className="tl-rail" aria-hidden="true">
            <span className="tl-rail-fill" />
          </span>
          {JOURNEY.map((step) => (
            <li key={step.title} className="tl-item">
              <span className="tl-node" aria-hidden="true" />
              <article className="tl-card">
                <header className="tl-card-head">
                  <span className={`tl-type tl-type--${step.type.toLowerCase()}`}>{step.type}</span>
                  <span className="tl-period mono">{step.period}</span>
                </header>
                <h3 className="tl-title">{step.title}</h3>
                <p className="tl-org">
                  {step.org} <span aria-hidden="true">·</span> {step.place}
                </p>
                <ul className="tl-points">
                  {step.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <p className="tl-metric display">{step.metric}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
