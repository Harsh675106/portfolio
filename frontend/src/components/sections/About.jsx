import { useRef } from "react";
import { gsap, useGSAP, MEDIA } from "../../lib/gsap";
import { ABOUT, SOCIALS } from "../../data/portfolio";
import useSectionReveal from "../../hooks/useSectionReveal";
import { SectionLabel, Words } from "../ui/Text";
import Arrow from "../ui/Arrow";

const ABOUT_SOCIALS = SOCIALS.filter((s) => ["GitHub", "LinkedIn", "Instagram"].includes(s.label));

const MANIFESTO =
  "I'm Harsh — a Computer Science undergrad who turns *machine-learning* ideas into *products* people actually use. I design, train and ship *end* *to* *end:* PyTorch models, FastAPI services and fast, polished React interfaces.";

function formatStat(value, { decimals = 0, pad = 0, suffix = "" }) {
  const fixed = value.toFixed(decimals);
  return `${pad ? fixed.padStart(pad, "0") : fixed}${suffix}`;
}

export default function About() {
  const root = useRef(null);
  useSectionReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motion, () => {
        // Reading reveal: each word brightens as the paragraph scrolls through the viewport.
        gsap.fromTo(
          ".manifesto .word",
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: ".manifesto", start: "top 82%", end: "bottom 48%", scrub: true },
          }
        );

        // Count the stats up once they come into view.
        const counters = gsap.utils.toArray("[data-count]");
        counters.forEach((el) => {
          const opts = { decimals: +el.dataset.decimals, pad: +el.dataset.pad, suffix: el.dataset.suffix };
          const target = parseFloat(el.dataset.count);
          const state = { v: 0 };
          el.textContent = formatStat(0, opts);
          gsap.to(state, {
            v: target,
            duration: 1.8,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
            onUpdate: () => {
              el.textContent = formatStat(state.v, opts);
            },
          });
        });
        return () => counters.forEach((el) => (el.textContent = el.dataset.final));
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="about" className="about panel-cover" aria-labelledby="about-title">
      <div className="container-x section-y">
        <div className="about-head">
          <SectionLabel index="01">About</SectionLabel>
          <h2 id="about-title" className="sr-only">
            About Harsh
          </h2>
        </div>

        <p className="manifesto">
          <Words text={MANIFESTO} />
        </p>

        <div className="about-grid">
          <div className="about-copy">
            <p data-reveal="fade" className="about-intro">
              {ABOUT.intro}
            </p>
            <p data-reveal="fade" className="about-summary">
              {ABOUT.summary}
            </p>

            <dl data-reveal="stagger" className="signals">
              {ABOUT.signals.map((s) => (
                <div key={s.label} className="signal">
                  <dt className="mono">{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>

            <div data-reveal="stagger" className="about-socials">
              {ABOUT_SOCIALS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="social-chip">
                  <s.icon aria-hidden="true" />
                  <span>{s.label}</span>
                  <Arrow />
                </a>
              ))}
            </div>
          </div>

          <ul className="stats" aria-label="Quick facts">
            {ABOUT.stats.map((s, i) => {
              const final = formatStat(s.value, s);
              return (
                <li key={s.label} className="stat" data-reveal="fade" data-speed={i % 2 ? 10 : 4}>
                  <span
                    className="stat-value display"
                    data-count={s.value}
                    data-decimals={s.decimals ?? 0}
                    data-pad={s.pad ?? 0}
                    data-suffix={s.suffix ?? ""}
                    data-final={final}
                  >
                    {final}
                  </span>
                  <span className="stat-label">{s.label}</span>
                  <span className="stat-note mono">{s.note}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
