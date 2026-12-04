import { useEffect, useRef } from "react";
import { gsap, useGSAP, MEDIA } from "../../lib/gsap";
import { FEATURED_PROJECTS, MORE_PROJECTS, PROFILE } from "../../data/portfolio";
import { Lines, SectionLabel } from "../ui/Text";
import Button from "../ui/Button";
import Arrow from "../ui/Arrow";
import AetherVisual from "./AetherVisual";

function ProjectImage({ image, alt, className = "", sizes }) {
  const { base, formats, width, height } = image;
  return (
    <picture>
      {formats.includes("avif") && <source type="image/avif" srcSet={`${base}.avif`} sizes={sizes} />}
      {formats.includes("webp") && <source type="image/webp" srcSet={`${base}.webp`} sizes={sizes} />}
      <img
        src={`${base}.png`}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className={className}
      />
    </picture>
  );
}

/** "finance-iq-frontend.vercel.app" / "github.com/Harsh675106/Aether-AI" for the faux address bar. */
function displayUrl(href) {
  const url = new URL(href);
  return `${url.host}${url.pathname === "/" ? "" : url.pathname}`;
}

function FeaturedPanel({ project, index }) {
  const primary = project.links[0];
  return (
    <article className="pp" aria-labelledby={`pp-${project.id}`}>
      <a
        href={primary.href}
        target="_blank"
        rel="noopener noreferrer"
        className="pp-media"
        data-cursor={primary.label === "Source" ? "Code" : "Visit"}
        aria-label={`${project.name} — ${primary.label}`}
      >
        <span className="pp-bar" aria-hidden="true">
          <span className="pp-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="pp-url mono">
            <span className={`pp-url-dot${project.status === "Live" ? " is-live" : ""}`} />
            {displayUrl(primary.href)}
          </span>
          <span className="pp-media-tag mono">{project.category}</span>
        </span>
        <div className="pp-screen">
          <div className="pp-media-inner">
            {project.visual === "aether" ? (
              <AetherVisual />
            ) : (
              <ProjectImage
                image={project.image}
                alt={`${project.name} screenshot`}
                className="pp-img"
                sizes="(min-width: 1024px) 45vw, 92vw"
              />
            )}
          </div>
          <span className="pp-sheen" aria-hidden="true" />
        </div>
      </a>

      <div className="pp-content">
        <div className="pp-meta pp-reveal">
          <span className="pp-index display">{String(index + 1).padStart(2, "0")}</span>
          <span className={`pp-status ${project.status === "Live" ? "is-live" : ""}`}>
            <span className="status-dot" aria-hidden="true" />
            {project.status}
          </span>
        </div>
        <h3 id={`pp-${project.id}`} className="pp-title display pp-reveal">
          {project.name}
        </h3>
        <p className="pp-tagline serif-em pp-reveal">{project.tagline}</p>
        <p className="pp-desc pp-reveal">{project.description}</p>
        <ul className="pp-highlights pp-reveal">
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <ul className="pp-stack pp-reveal" aria-label="Tech stack">
          {project.stack.map((s) => (
            <li key={s} className="chip">
              {s}
            </li>
          ))}
        </ul>
        <div className="pp-links pp-reveal">
          {project.links.map((l, i) => (
            <Button key={l.href} href={l.href} external variant={i === 0 ? "primary" : "ghost"} size="sm">
              {l.label}
            </Button>
          ))}
        </div>
      </div>
    </article>
  );
}

function MiniProject({ project }) {
  return (
    <a href={project.href} target="_blank" rel="noopener noreferrer" className="mini" data-cursor="Open">
      <span className="mini-thumb">
        <ProjectImage
          image={project.image}
          alt={`${project.name} screenshot`}
          className="mini-img"
          sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 92vw"
        />
      </span>
      <span className="mini-body">
        <span className="mini-title">
          {project.name}
          <Arrow />
        </span>
        <span className="mini-desc">{project.description}</span>
        <span className="mini-stack mono">{project.stack.join(" · ")}</span>
      </span>
    </a>
  );
}

export default function Projects() {
  const root = useRef(null);
  const bar = useRef(null);

  // Native lazy-loading only sees the viewport, not the horizontal track: panels translated in from
  // the right would pop in blank. Promote every image to eager once the section is a screen away.
  useEffect(() => {
    const el = root.current;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.querySelectorAll('img[loading="lazy"]').forEach((img) => {
          img.loading = "eager";
        });
        io.disconnect();
      },
      { rootMargin: "100% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add({ motion: MEDIA.motion, desktop: MEDIA.desktop }, ({ conditions }) => {
        const { motion, desktop } = conditions;
        if (!motion) return;

        gsap.from(".work-intro .line-inner", {
          yPercent: 115,
          duration: 1.15,
          ease: "expo.out",
          stagger: 0.09,
          scrollTrigger: { trigger: ".work-intro", start: "top 75%" },
        });
        gsap.from(".work-intro-fade", {
          y: 30,
          autoAlpha: 0,
          duration: 1,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: ".work-intro", start: "top 70%" },
        });

        if (!desktop) {
          // Touch / narrow screens: a vertical stack with light reveals and image drift.
          gsap.utils.toArray(".pp, .work-more, .work-end").forEach((el) => {
            gsap.from(el, {
              y: 70,
              autoAlpha: 0,
              duration: 1.1,
              ease: "expo.out",
              scrollTrigger: { trigger: el, start: "top 90%" },
            });
          });
          gsap.utils.toArray(".pp-media-inner").forEach((el) => {
            gsap.fromTo(
              el,
              { yPercent: -5 },
              {
                yPercent: 5,
                ease: "none",
                scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
              }
            );
          });
          return;
        }

        // Desktop: pin the stage and translate the track horizontally.
        const track = root.current.querySelector(".work-track");
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

        const horizontal = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: ".work-stage",
            pin: true,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 0.6,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (bar.current) bar.current.style.transform = `scaleX(${self.progress.toFixed(4)})`;
            },
          },
        });

        gsap.utils.toArray(".pp").forEach((panel) => {
          const media = panel.querySelector(".pp-media");
          // The frame "morphs" from a tilted, inset card to a full frame as it reaches centre.
          gsap.fromTo(
            media,
            { scale: 0.84, rotate: -3, yPercent: 4 },
            {
              scale: 1,
              rotate: 0,
              yPercent: 0,
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontal,
                start: "left right",
                end: "left 30%",
                scrub: true,
              },
            }
          );
          // Parallax inside the frame.
          gsap.fromTo(
            panel.querySelector(".pp-media-inner"),
            { xPercent: -7 },
            {
              xPercent: 7,
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontal,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            }
          );
          gsap.from(panel.querySelectorAll(".pp-reveal"), {
            y: 36,
            autoAlpha: 0,
            duration: 0.9,
            ease: "expo.out",
            stagger: 0.06,
            scrollTrigger: {
              trigger: panel,
              containerAnimation: horizontal,
              start: "left 72%",
              toggleActions: "play none none reverse",
            },
          });
        });

        gsap.from(".mini", {
          y: 50,
          autoAlpha: 0,
          duration: 1,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: ".work-more",
            containerAnimation: horizontal,
            start: "left 75%",
            toggleActions: "play none none reverse",
          },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="work" className="work" aria-labelledby="work-title">
      <div className="work-stage">
        <div className="work-track">
          <div className="work-intro">
            <SectionLabel index="04">Selected work</SectionLabel>
            <h2 id="work-title" className="display title-xl">
              <Lines lines={["Things", <span key="b">I&apos;ve built</span>]} />
            </h2>
            <p className="work-intro-fade work-lede">
              Three AI products across healthcare, finance and autonomous agents — plus the web and mobile builds that
              got me here.
            </p>
            <p className="work-intro-fade work-hint mono">
              <span className="work-hint-line" aria-hidden="true" />
              Scroll to explore
            </p>
          </div>

          {FEATURED_PROJECTS.map((p, i) => (
            <FeaturedPanel key={p.id} project={p} index={i} />
          ))}

          <div className="work-more">
            <div className="work-more-head">
              <p className="label">
                <span className="label-index">(+)</span>
                <span className="label-rule" aria-hidden="true" />
                <span>More builds</span>
              </p>
              <h3 className="display work-more-title">Web &amp; mobile</h3>
            </div>
            <div className="work-more-grid">
              {MORE_PROJECTS.map((p) => (
                <MiniProject key={p.id} project={p} />
              ))}
            </div>
          </div>

          <div className="work-end">
            <p className="mono work-end-kicker">The full archive</p>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="work-end-link display">
              GitHub
              <Arrow />
            </a>
            <p className="work-end-note">Every repo, experiment and work-in-progress.</p>
          </div>
        </div>

        <div className="work-progress" aria-hidden="true">
          <span className="mono">Selected work</span>
          <span className="work-progress-track">
            <span ref={bar} className="work-progress-bar" />
          </span>
          <span className="mono">{String(FEATURED_PROJECTS.length + MORE_PROJECTS.length).padStart(2, "0")}</span>
        </div>
      </div>
    </section>
  );
}
