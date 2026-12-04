import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { gsap, useGSAP, MEDIA } from "../../lib/gsap";
import { PROFILE, SOCIALS } from "../../data/portfolio";
import useSectionReveal from "../../hooks/useSectionReveal";
import { Lines, Roll, SectionLabel } from "../ui/Text";
import Magnetic from "../ui/Magnetic";
import Arrow from "../ui/Arrow";
import QnA from "../QnA";

export default function Contact() {
  const root = useRef(null);
  const [copied, setCopied] = useState(false);
  useSectionReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: MEDIA.motion, desktop: MEDIA.desktop }, ({ conditions }) => {
        if (!conditions.motion) return;
        // The green surface grows out of the dark page into a full-bleed panel.
        gsap.fromTo(
          ".contact-surface",
          { scale: conditions.desktop ? 0.9 : 0.96, yPercent: 4 },
          {
            scale: 1,
            yPercent: 0,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 15%", scrub: true },
          }
        );
        gsap.from(".contact-orb", {
          scale: 0,
          rotate: -90,
          duration: 1.4,
          ease: "expo.out",
          scrollTrigger: { trigger: ".contact-orb", start: "top 92%" },
        });
      });
    },
    { scope: root }
  );

  useEffect(() => {
    if (!copied) return undefined;
    const id = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(id);
  }, [copied]);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }, []);

  return (
    <section ref={root} id="contact" className="contact" aria-labelledby="contact-title">
      <div className="contact-surface">
        <div className="container-x section-y">
          <SectionLabel index="08" className="label--dark">
            Contact
          </SectionLabel>
          <h2 id="contact-title" className="contact-title display" data-reveal="lines">
            <Lines lines={["Let's build", "something", <span key="i" className="contact-em">intelligent.</span>]} />
          </h2>

          <div className="contact-grid">
            <div className="contact-left">
              <Magnetic strength={0.4} className="contact-orb-wrap">
                <a href={`mailto:${PROFILE.email}`} className="contact-orb" data-cursor="">
                  <span>Say hello</span>
                  <Arrow />
                </a>
              </Magnetic>

              <dl className="contact-details" data-reveal="stagger">
                <div>
                  <dt className="mono">Email</dt>
                  <dd className="contact-email-row">
                    <a href={`mailto:${PROFILE.email}`} className="contact-link">
                      <Roll>{PROFILE.email}</Roll>
                    </a>
                    <button type="button" className="copy-btn mono" onClick={copyEmail}>
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </dd>
                </div>
                <div>
                  <dt className="mono">Phone</dt>
                  <dd>
                    <a href={PROFILE.phoneHref} className="contact-link">
                      <Roll>{PROFILE.phone}</Roll>
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="mono">Based in</dt>
                  <dd>{PROFILE.location}</dd>
                </div>
              </dl>
            </div>

            <div className="contact-right">
              <ul className="socials" data-reveal="stagger" aria-label="Social profiles">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="social-row">
                      <span className="social-icon" aria-hidden="true">
                        <s.icon />
                      </span>
                      <span className="social-label display">{s.label}</span>
                      <span className="social-handle mono">{s.handle}</span>
                      <Arrow />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="qna-card" data-reveal="fade">
                <QnA />
              </div>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {copied && (
          <m.p
            role="status"
            className="toast mono"
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            Email copied to clipboard
          </m.p>
        )}
      </AnimatePresence>
    </section>
  );
}
