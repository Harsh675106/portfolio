import { useRef } from "react";
import { gsap, useGSAP, MEDIA } from "../../lib/gsap";
import { PROFILE } from "../../data/portfolio";
import useSectionReveal from "../../hooks/useSectionReveal";
import { Lines, SectionLabel } from "../ui/Text";
import Button from "../ui/Button";
import Magnetic from "../ui/Magnetic";
import TiltCard from "../ui/TiltCard";

/** A typeset miniature of the résumé (mirrors /Resume.pdf), rendered in HTML so it stays crisp. */
function Paper() {
  return (
    <div className="paper" aria-hidden="true">
      <TiltCard as="div" className="paper-sheet" max={7}>
        <span className="paper-glare" />
        <p className="paper-name">Harsh Kumar</p>
        <p className="paper-contact">Ludhiana, Punjab · {PROFILE.email}</p>
        <p className="paper-contact">linkedin.com/in/harsh-kumar · github.com/Harsh675106 · harshlive.vercel.app</p>

        <p className="paper-h">Professional Summary</p>
        <p className="paper-p">
          Computer Science undergraduate with strong problem-solving skills and experience in full-stack and Android
          development. Enthusiastic about AI integration and building practical, impactful software.
        </p>

        <p className="paper-h">Education</p>
        <div className="paper-row">
          <b>Guru Nanak Dev Engineering College</b>
          <span>Aug 2023 – Present</span>
        </div>
        <div className="paper-row paper-row--sub">
          <span>B.Tech — Computer Science &amp; Engineering</span>
          <span>8.56 / 10 CGPA</span>
        </div>
        <div className="paper-row">
          <b>Sanatan Dharam Parcharak Sr. Sec. School</b>
          <span>2023</span>
        </div>
        <div className="paper-row paper-row--sub">
          <span>Senior Secondary</span>
          <span>92.8%</span>
        </div>

        <p className="paper-h">Training &amp; Experience</p>
        <div className="paper-row">
          <b>Artificial Intelligence Intern</b>
          <span>Jun – Jul 2026</span>
        </div>
        <p className="paper-p paper-i">WhiteHat Coders, Mohali — ML, Deep Learning, GenAI / LLMs</p>
        <div className="paper-row">
          <b>Android Development Trainee</b>
          <span>Jun – Jul 2025</span>
        </div>
        <p className="paper-p paper-i">ThinkNext Technologies Pvt. Ltd, Mohali — Flutter, Firebase</p>

        <p className="paper-h">Projects</p>
        <div className="paper-row">
          <b>MedCoreAI — AI-Driven Diagnostic Dialogue System</b>
          <span className="paper-tag">Live</span>
        </div>
        <div className="paper-row">
          <b>FinanceIQ — AI-Powered Financial Intelligence</b>
          <span className="paper-tag">Live</span>
        </div>
        <div className="paper-row">
          <b>Aether AI — Desktop AI Assistant</b>
          <span className="paper-tag">GitHub</span>
        </div>

        <p className="paper-h">Technical Skills</p>
        <p className="paper-p">
          <b>Languages:</b> Java, Python, JavaScript, HTML, CSS
        </p>
        <p className="paper-p">
          <b>Frameworks:</b> React.js, Flutter, FastAPI, Node.js, Express.js, Tailwind CSS, MongoDB, MySQL,
          PostgreSQL, PyTorch, Scikit-Learn
        </p>
        <p className="paper-p">
          <b>Tools:</b> VS Code, Git, GitHub, Android Studio, Postman
        </p>

        <p className="paper-h">Leadership</p>
        <div className="paper-row">
          <b>Executive Member — Training &amp; Placement Cell, GNDEC</b>
          <span>2025 – 2026</span>
        </div>
        <span className="paper-lines" />
      </TiltCard>
    </div>
  );
}

export default function Resume() {
  const root = useRef(null);
  useSectionReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: MEDIA.motion, desktop: MEDIA.desktop }, ({ conditions }) => {
        if (!conditions.motion) return;
        if (conditions.desktop) {
          // The page lies tilted back in space and straightens up to face you as you scroll.
          gsap.fromTo(
            ".paper",
            { rotateX: 28, rotateY: -22, rotateZ: 8, yPercent: 14, scale: 0.86 },
            {
              rotateX: 0,
              rotateY: -6,
              rotateZ: -2,
              yPercent: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: ".paper-stage", start: "top bottom", end: "center 55%", scrub: true },
            }
          );
        } else {
          gsap.from(".paper", {
            y: 60,
            rotate: 4,
            autoAlpha: 0,
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: { trigger: ".paper-stage", start: "top 85%" },
          });
        }
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="resume" className="resume section-y" aria-labelledby="resume-title">
      <div className="container-x resume-grid">
        <div className="resume-copy">
          <SectionLabel index="07">Résumé</SectionLabel>
          <h2 id="resume-title" className="display title-lg" data-reveal="lines">
            <Lines lines={["One page.", "Everything", <span key="m" className="serif-em">that matters.</span>]} />
          </h2>
          <p className="resume-lede" data-reveal="fade">
            Education, two internships, AI projects and skills — distilled for recruiters and hiring teams. Updated for 2026.
          </p>
          <div className="resume-actions" data-reveal="fade">
            <Magnetic>
              <Button href={PROFILE.resume} external>
                Open résumé
              </Button>
            </Magnetic>
            <Magnetic>
              <Button href={PROFILE.resume} variant="ghost" arrow="down" download="Harsh-Kumar-Resume.pdf">
                Download PDF
              </Button>
            </Magnetic>
          </div>
          <p className="resume-meta mono" data-reveal="fade">
            PDF · 1 page · B.Tech CSE, GNDEC
          </p>
        </div>

        <div className="paper-stage">
          <Paper />
        </div>
      </div>
    </section>
  );
}
