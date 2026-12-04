import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ScrollTrigger, useGSAP } from "../../lib/gsap";
import { NAV_LINKS, PROFILE, SOCIALS } from "../../data/portfolio";
import { useSmoothScroll } from "../../context/smoothScroll";
import { Roll } from "../ui/Text";
import Arrow from "../ui/Arrow";
import { FaSearch } from "react-icons/fa";
import { isMac, openPalette } from "../../lib/palette";

const SECTION_IDS = ["home", ...NAV_LINKS.map((l) => l.id)];
const EASE = [0.16, 1, 0.3, 1];

const overlay = {
  hidden: { clipPath: "inset(0 0 100% 0)" },
  show: { clipPath: "inset(0 0 0% 0)", transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } },
  exit: { clipPath: "inset(0 0 100% 0)", transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1], delay: 0.1 } },
};
const list = {
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.25 } },
  exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
};
const item = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.8, ease: EASE } },
  exit: { y: "110%", transition: { duration: 0.4, ease: EASE } },
};

export default function Navbar() {
  const { scrollTo, stop, start } = useSmoothScroll();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const header = useRef(null);
  const progress = useRef(null);
  const menuButton = useRef(null);
  const firstLink = useRef(null);
  const [modKey] = useState(() => (isMac() ? "⌘" : "Ctrl"));

  // Hide while scrolling down, reveal on the way up; drive the reading-progress bar.
  useGSAP(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const y = self.scroll();
        header.current?.classList.toggle("is-scrolled", y > 40);
        header.current?.classList.toggle("is-hidden", self.direction === 1 && y > 240);
        if (progress.current) progress.current.style.transform = `scaleX(${self.progress.toFixed(4)})`;
      },
    });
    return () => st.kill();
  });

  // Active link = the last section (in page order) crossing the middle of the viewport.
  useEffect(() => {
    const visible = new Set();
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)));
        const current = [...SECTION_IDS].reverse().find((id) => visible.has(id));
        if (current) setActive(current);
      },
      { rootMargin: "-45% 0px -54% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    if (open) {
      const trigger = menuButton.current;
      html.classList.add("menu-open");
      stop();
      const onKey = (e) => e.key === "Escape" && setOpen(false);
      window.addEventListener("keydown", onKey);
      return () => {
        window.removeEventListener("keydown", onKey);
        html.classList.remove("menu-open");
        start();
        trigger?.focus({ preventScroll: true });
      };
    }
    return undefined;
  }, [open, stop, start]);

  const go = useCallback(
    (event, id) => {
      event.preventDefault();
      setOpen(false);
      // Let the menu start closing before scrolling so both feel deliberate.
      window.requestAnimationFrame(() => scrollTo(id === "home" ? 0 : id));
      if (window.history?.replaceState) window.history.replaceState(null, "", id === "home" ? "/" : `#${id}`);
    },
    [scrollTo]
  );

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header ref={header} className={`nav ${open ? "is-open" : ""}`}>
        <div className="nav-inner container-x">
          <a href="#home" className="nav-logo" onClick={(e) => go(e, "home")} aria-label="Harsh Kumar — back to top">
            <span className="nav-mark" aria-hidden="true">
              HK
            </span>
            <span className="nav-name">Harsh Kumar</span>
          </a>

          <nav aria-label="Primary" className="nav-links">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => go(e, link.id)}
                className={`nav-link ${active === link.id ? "is-active" : ""}`}
                aria-current={active === link.id ? "true" : undefined}
              >
                <span className="nav-link-index">0{i + 1}</span>
                <Roll>{link.label}</Roll>
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <span className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              Available
            </span>
            <button type="button" className="nav-cmd" onClick={openPalette} aria-label="Open command palette">
              <FaSearch aria-hidden="true" />
              <kbd className="nav-cmd-kbd" aria-hidden="true">
                {modKey} K
              </kbd>
            </button>
            <a href={PROFILE.resume} target="_blank" rel="noopener noreferrer" className="nav-cta">
              <Roll>Résumé</Roll>
              <Arrow />
            </a>
            <button
              ref={menuButton}
              type="button"
              className="menu-btn"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="menu-btn-line" />
              <span className="menu-btn-line" />
            </button>
          </div>
        </div>
        <div className="nav-progress" aria-hidden="true">
          <span ref={progress} />
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            className="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            variants={overlay}
            initial="hidden"
            animate="show"
            exit="exit"
            onAnimationComplete={(def) => def === "show" && firstLink.current?.focus()}
          >
            <m.nav className="menu-links container-x" variants={list} initial="hidden" animate="show" exit="exit">
              {NAV_LINKS.map((link, i) => (
                <span key={link.id} className="menu-mask">
                  <m.a
                    ref={i === 0 ? firstLink : undefined}
                    variants={item}
                    href={`#${link.id}`}
                    onClick={(e) => go(e, link.id)}
                    className={`menu-link ${active === link.id ? "is-active" : ""}`}
                  >
                    <span className="menu-link-index mono">0{i + 1}</span>
                    {link.label}
                  </m.a>
                </span>
              ))}
            </m.nav>
            <div className="menu-footer container-x">
              <a href={`mailto:${PROFILE.email}`} className="menu-email">
                {PROFILE.email}
              </a>
              <div className="menu-socials">
                {SOCIALS.slice(0, 4).map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                    <s.icon aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
