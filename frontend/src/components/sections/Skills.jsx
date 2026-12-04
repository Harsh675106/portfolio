import { useRef } from "react";
import { gsap, useGSAP, MEDIA, ScrollTrigger } from "../../lib/gsap";
import { MARQUEE_BOTTOM, MARQUEE_TOP, SKILL_GROUPS } from "../../data/portfolio";
import useSectionReveal from "../../hooks/useSectionReveal";
import { SectionLabel } from "../ui/Text";
import TiltCard from "../ui/TiltCard";

const repeat = (items, times) => Array.from({ length: times }, () => items).flat();

function Band({ items, variant }) {
  return (
    <div className={`band band--${variant}`} aria-hidden="true">
      <div className="band-track">
        {repeat(items, 4).map((word, i) => (
          <span key={i} className="band-item">
            {word}
            <span className="band-sep">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const root = useRef(null);
  useSectionReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: MEDIA.motion, desktop: MEDIA.desktop }, ({ conditions }) => {
        if (!conditions.motion) return undefined;
        let rest = 0;

        // Split → merge: the two disciplines travel in from opposite edges and lock together.
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: ".merge", start: "top 92%", end: "top 38%", scrub: true },
          })
          .fromTo(".merge-left", { xPercent: conditions.desktop ? -85 : -45 }, { xPercent: 0 }, 0)
          .fromTo(".merge-right", { xPercent: conditions.desktop ? 70 : 45 }, { xPercent: 0 }, 0)
          .fromTo(".merge-x", { scale: 0, rotate: -180 }, { scale: 1, rotate: 0 }, 0.35);

        // Crossing ribbons move against each other with the scroll.
        const bands = { trigger: ".bands", start: "top bottom", end: "bottom top", scrub: true };
        gsap.fromTo(".band--accent .band-track", { xPercent: 0 }, { xPercent: -22, ease: "none", scrollTrigger: bands });
        gsap.fromTo(".band--outline .band-track", { xPercent: -22 }, { xPercent: 0, ease: "none", scrollTrigger: bands });

        // The ribbons lean into fast scrolling and spring back when it stops.
        if (conditions.desktop) {
          const skew = gsap.quickTo(".band-item", "skewX", { duration: 0.5, ease: "power3.out" });
          const clamp = gsap.utils.clamp(-14, 14);
          ScrollTrigger.create({
            trigger: ".bands",
            start: "top bottom",
            end: "bottom top",
            onUpdate: (self) => {
              skew(clamp(self.getVelocity() / -220));
              window.clearTimeout(rest);
              rest = window.setTimeout(() => skew(0), 90);
            },
            onLeave: () => skew(0),
            onLeaveBack: () => skew(0),
          });
        }

        // Bento cards assemble: outer cards slide in from their side, the rest rise.
        gsap.utils.toArray(".bento-card").forEach((card) => {
          const from = card.dataset.from;
          gsap.from(card, {
            x: conditions.desktop ? (from === "left" ? -80 : from === "right" ? 80 : 0) : 0,
            y: from === "up" || !conditions.desktop ? 60 : 0,
            rotateX: conditions.desktop ? -10 : 0,
            autoAlpha: 0,
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: { trigger: card, start: "top 88%" },
          });
        });

        return () => window.clearTimeout(rest);
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="skills" className="skills section-y" aria-labelledby="skills-title">
      <div className="container-x">
        <SectionLabel index="03">Capabilities</SectionLabel>
        <h2 id="skills-title" className="merge display" aria-label="AI / ML and Full Stack">
          <span className="merge-left">AI/ML</span>
          <span className="merge-x serif-em">×</span>
          <span className="merge-right">Full Stack</span>
        </h2>
        <p className="skills-lede" data-reveal="fade">
          Two disciplines, one workflow. I train and serve models, then wrap them in fast, typed products — so the
          intelligence actually reaches people.
        </p>
      </div>

      <div className="bands">
        <Band items={MARQUEE_TOP} variant="accent" />
        <Band items={MARQUEE_BOTTOM} variant="outline" />
      </div>

      <div className="container-x">
        <div className="bento">
          {SKILL_GROUPS.map((group, i) => (
            <TiltCard
              key={group.id}
              className={`bento-card bento-card--${group.id}`}
              data-from={i === 0 || i === 2 ? "left" : i === 1 || i === 4 ? "right" : "up"}
            >
              <div className="bento-head">
                <span className="mono bento-index">0{i + 1}</span>
                <h3 className="bento-title display">{group.title}</h3>
              </div>
              <p className="bento-blurb">{group.blurb}</p>
              <ul className="bento-chips" aria-label={`${group.title} skills`}>
                {group.items.map((item) => (
                  <li key={item} className={`chip ${group.highlight === item ? "chip--accent" : ""}`}>
                    {item}
                  </li>
                ))}
              </ul>
              {group.id === "ai" ? <NeuralMotif /> : null}
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Static network sketch for the AI card — pure SVG, no animation cost. */
function NeuralMotif() {
  const layers = [
    [30, 70, 110, 150],
    [50, 90, 130],
    [30, 70, 110, 150],
    [90],
  ];
  const xs = [20, 100, 180, 250];
  const nodes = layers.flatMap((ys, li) => ys.map((y) => ({ x: xs[li], y, li })));
  const edges = [];
  for (let li = 0; li < layers.length - 1; li += 1) {
    layers[li].forEach((y1) => layers[li + 1].forEach((y2) => edges.push([xs[li], y1, xs[li + 1], y2])));
  }
  return (
    <svg className="neural" viewBox="0 0 270 180" aria-hidden="true">
      {edges.map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
      ))}
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r={n.li === 3 ? 7 : 4} className={n.li === 3 ? "is-out" : ""} />
      ))}
    </svg>
  );
}
