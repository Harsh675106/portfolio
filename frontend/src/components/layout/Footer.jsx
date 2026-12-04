import { useRef } from "react";
import { gsap, useGSAP, MEDIA } from "../../lib/gsap";
import { NAV_LINKS, PROFILE, SOCIALS } from "../../data/portfolio";
import { useSmoothScroll } from "../../context/smoothScroll";
import useLocalTime from "../../hooks/useLocalTime";
import { Roll } from "../ui/Text";
import Arrow from "../ui/Arrow";

export default function Footer() {
  const root = useRef(null);
  const { scrollTo } = useSmoothScroll();
  const time = useLocalTime(PROFILE.timezone);

  // Curtain reveal: the footer's content trails behind as the contact panel lifts away.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motion, () => {
        gsap.from(".footer-inner", {
          yPercent: -35,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true },
        });
        gsap.from(".footer-mark .char-up", {
          yPercent: 100,
          ease: "expo.out",
          duration: 1.2,
          stagger: 0.04,
          scrollTrigger: { trigger: ".footer-mark", start: "top 98%" },
        });
      });
    },
    { scope: root }
  );

  const go = (e, id) => {
    e.preventDefault();
    scrollTo(id);
  };

  return (
    <footer ref={root} className="footer">
      <div className="footer-inner container-x">
        <div className="footer-grid">
          <div className="footer-col footer-lead">
            <p className="label">
              <span className="label-index">(∞)</span>
              <span className="label-rule" aria-hidden="true" />
              <span>Next step</span>
            </p>
            <a href={`mailto:${PROFILE.email}`} className="footer-email">
              <Roll>{PROFILE.email}</Roll>
              <Arrow />
            </a>
          </div>

          <nav className="footer-col" aria-label="Footer">
            <p className="footer-heading">Navigate</p>
            <ul>
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} onClick={(e) => go(e, l.id)} className="footer-link">
                    <Roll>{l.label}</Roll>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <p className="footer-heading">Elsewhere</p>
            <ul>
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="footer-link">
                    <Roll>{s.label}</Roll>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-heading">Local time</p>
            <p className="footer-time mono">
              {time} <span>IST · Ludhiana</span>
            </p>
            <button type="button" className="footer-top" onClick={() => scrollTo(0)}>
              <Roll>Back to top</Roll>
              <Arrow direction="up" />
            </button>
          </div>
        </div>

        <p className="footer-mark display" aria-hidden="true">
          {"HARSH KUMAR".split("").map((c, i) => (
            <span key={i} className="char-mask">
              <span className="char-up">{c === " " ? " " : c}</span>
            </span>
          ))}
        </p>

        <div className="footer-bottom mono">
          <span>© {new Date().getFullYear()} Harsh Kumar</span>
          <span>Designed &amp; built in Ludhiana</span>
          <span>React · GSAP · Lenis</span>
        </div>
      </div>
    </footer>
  );
}
