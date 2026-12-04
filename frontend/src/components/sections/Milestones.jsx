import { useRef } from "react";
import { gsap, useGSAP, MEDIA } from "../../lib/gsap";
import { ACHIEVEMENTS } from "../../data/portfolio";
import useSectionReveal from "../../hooks/useSectionReveal";
import { Lines, SectionLabel } from "../ui/Text";

export default function Milestones() {
  const root = useRef(null);
  useSectionReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motion, () => {
        gsap.utils.toArray(".ms-row").forEach((row) => {
          gsap
            .timeline({ scrollTrigger: { trigger: row, start: "top 90%" } })
            .from(row.querySelector(".ms-line"), { scaleX: 0, duration: 1.3, ease: "expo.inOut" }, 0)
            .from(row.querySelectorAll(".ms-anim"), { yPercent: 70, autoAlpha: 0, duration: 1, ease: "expo.out", stagger: 0.05 }, 0.2);
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="milestones" className="milestones section-y" aria-labelledby="milestones-title">
      <div className="container-x">
        <div className="ms-head">
          <div>
            <SectionLabel index="05">Milestones</SectionLabel>
            <h2 id="milestones-title" className="display title-lg" data-reveal="lines">
              <Lines lines={["Proof of", <span key="m" className="serif-em">momentum</span>]} />
            </h2>
          </div>
          <p className="ms-lede" data-reveal="fade">
            Leadership, hackathons and community work — the moments outside the codebase that sharpened how I think and
            collaborate.
          </p>
        </div>

        <ol className="ms-list">
          {ACHIEVEMENTS.map((a, i) => (
            <li key={a.title} className="ms-row">
              <span className="ms-line" aria-hidden="true" />
              <span className="ms-fill" aria-hidden="true" />
              <span className="ms-idx mono ms-anim">{String(i + 1).padStart(2, "0")}</span>
              <div className="ms-main ms-anim">
                <h3 className="ms-title display">{a.title}</h3>
                <p className="ms-sub mono">{a.subtitle}</p>
              </div>
              <p className="ms-desc ms-anim">{a.description}</p>
              <span className="ms-icon ms-anim" aria-hidden="true">
                <a.icon />
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
