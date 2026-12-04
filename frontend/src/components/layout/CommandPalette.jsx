import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  FaArrowRight,
  FaCheck,
  FaCopy,
  FaDownload,
  FaEnvelope,
  FaExternalLinkAlt,
  FaFileAlt,
  FaHashtag,
  FaSearch,
} from "react-icons/fa";
import { FEATURED_PROJECTS, NAV_LINKS, PROFILE, SOCIALS } from "../../data/portfolio";
import { useSmoothScroll } from "../../context/smoothScroll";
import { PALETTE_EVENT } from "../../lib/palette";

const EASE = [0.16, 1, 0.3, 1];

const SECTIONS = [
  { id: "home", label: "Home" },
  ...NAV_LINKS.filter((l) => l.id !== "contact"),
  { id: "beyond", label: "Beyond the code" },
  { id: "resume", label: "Résumé" },
  { id: "contact", label: "Contact" },
];

const openExternal = (href) => window.open(href, "_blank", "noopener,noreferrer");

function buildCommands({ scrollTo, copyEmail }) {
  return [
    ...SECTIONS.map((s) => ({
      id: `go-${s.id}`,
      group: "Jump to",
      label: s.label,
      hint: s.id === "home" ? "Top" : `#${s.id}`,
      icon: FaHashtag,
      keywords: "section go scroll",
      afterClose: true, // Lenis must be running again before it can animate the jump
      run: () => {
        scrollTo(s.id === "home" ? 0 : s.id);
        window.history.replaceState?.(null, "", s.id === "home" ? "/" : `#${s.id}`);
      },
    })),
    {
      id: "copy-email",
      group: "Actions",
      label: "Copy email address",
      hint: PROFILE.email,
      icon: FaCopy,
      keywords: "mail contact clipboard",
      run: copyEmail,
      keepOpen: true,
    },
    {
      id: "mail",
      group: "Actions",
      label: "Write an email",
      hint: "mailto",
      icon: FaEnvelope,
      keywords: "contact hire message",
      run: () => {
        window.location.href = `mailto:${PROFILE.email}`;
      },
    },
    {
      id: "resume-open",
      group: "Actions",
      label: "Open résumé",
      hint: "PDF",
      icon: FaFileAlt,
      keywords: "resume cv pdf view",
      run: () => openExternal(PROFILE.resume),
    },
    {
      id: "resume-download",
      group: "Actions",
      label: "Download résumé",
      hint: "PDF",
      icon: FaDownload,
      keywords: "resume cv pdf save",
      run: () => {
        const a = document.createElement("a");
        a.href = PROFILE.resume;
        a.download = "Harsh-Kumar-Resume.pdf";
        document.body.appendChild(a);
        a.click();
        a.remove();
      },
    },
    ...FEATURED_PROJECTS.flatMap((p) =>
      p.links.map((l, i) => ({
        id: `proj-${p.id}-${i}`,
        group: "Projects",
        label: `${p.name} — ${l.label}`,
        hint: new URL(l.href).host,
        icon: FaExternalLinkAlt,
        keywords: `${p.category} ${p.tagline} project`,
        run: () => openExternal(l.href),
      }))
    ),
    ...SOCIALS.map((s) => ({
      id: `social-${s.label.toLowerCase()}`,
      group: "Profiles",
      label: s.label,
      hint: s.handle,
      icon: s.icon,
      keywords: "social profile",
      run: () => openExternal(s.href),
    })),
  ];
}

/** The dialog itself; mounted fresh on every open so query and selection start clean. */
function PaletteDialog({ onClose }) {
  const { scrollTo } = useSmoothScroll();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [flash, setFlash] = useState(null);
  const list = useRef(null);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setFlash("copy-email");
      window.setTimeout(onClose, 750);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }, [onClose]);

  const commands = useMemo(() => buildCommands({ scrollTo, copyEmail }), [scrollTo, copyEmail]);

  const results = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!terms.length) return commands;
    return commands.filter((c) => {
      const hay = `${c.label} ${c.hint} ${c.group} ${c.keywords}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [commands, query]);

  const groups = useMemo(() => {
    const map = new Map();
    results.forEach((c, i) => {
      if (!map.has(c.group)) map.set(c.group, []);
      map.get(c.group).push({ ...c, index: i });
    });
    return [...map.entries()];
  }, [results]);

  useEffect(() => {
    list.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const run = (cmd) => {
    if (!cmd) return;
    if (cmd.afterClose) return onClose(cmd.run);
    cmd.run();
    if (!cmd.keepOpen) onClose();
  };

  const onKeyDown = (e) => {
    const n = results.length;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (n ? (i + 1) % n : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (n ? (i - 1 + n) % n : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[active]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "Tab") {
      e.preventDefault(); // focus stays in the dialog
    }
  };

  return (
    <m.div
      className="cmdk-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      onMouseDown={onClose}
    >
      <m.div
        className="cmdk"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        initial={{ opacity: 0, y: -18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: EASE } }}
        exit={{ opacity: 0, y: -10, scale: 0.98, transition: { duration: 0.2 } }}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="cmdk-head">
          <FaSearch aria-hidden="true" className="cmdk-search-icon" />
          <input
            autoFocus
            className="cmdk-input"
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="cmdk-list"
            aria-activedescendant={results[active] ? `cmdk-${results[active].id}` : undefined}
            aria-autocomplete="list"
            aria-label="Search commands"
            placeholder="Search sections, projects, actions…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            spellCheck={false}
            autoComplete="off"
          />
          <kbd className="cmdk-kbd">Esc</kbd>
        </div>

        <div id="cmdk-list" ref={list} role="listbox" aria-label="Commands" className="cmdk-list" data-lenis-prevent>
          {groups.length === 0 && <p className="cmdk-empty">No matches for “{query}”.</p>}
          {groups.map(([group, items]) => (
            <div key={group} role="group" aria-label={group} className="cmdk-group">
              <p className="cmdk-group-label mono" aria-hidden="true">
                {group}
              </p>
              {items.map((c) => {
                const done = flash === c.id;
                const Icon = done ? FaCheck : c.icon;
                return (
                  <div
                    key={c.id}
                    id={`cmdk-${c.id}`}
                    role="option"
                    aria-selected={c.index === active}
                    data-index={c.index}
                    className={`cmdk-item${c.index === active ? " is-active" : ""}${done ? " is-done" : ""}`}
                    onMouseMove={() => c.index !== active && setActive(c.index)}
                    onClick={() => run(c)}
                  >
                    <span className="cmdk-icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <span className="cmdk-label">{done ? "Copied to clipboard" : c.label}</span>
                    <span className="cmdk-hint mono">{c.hint}</span>
                    <FaArrowRight className="cmdk-go" aria-hidden="true" />
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        <div className="cmdk-foot mono" aria-hidden="true">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> navigate
          </span>
          <span>
            <kbd>↵</kbd> select
          </span>
          <span>
            <kbd>esc</kbd> close
          </span>
        </div>
      </m.div>
    </m.div>
  );
}

/**
 * ⌘K / Ctrl+K command palette: jump to any section, copy the email, grab the résumé or open a
 * project — all from the keyboard. "/" and the nav button open it too.
 */
export default function CommandPalette() {
  const { stop, start } = useSmoothScroll();
  const [open, setOpen] = useState(false);
  const openRef = useRef(false);
  const opener = useRef(null);
  const pending = useRef(null);

  // Remember who opened it (autoFocus moves focus before any effect could look).
  const show = useCallback(() => {
    if (openRef.current) return;
    opener.current = document.activeElement;
    setOpen(true);
  }, []);
  // `after` runs once the page is unlocked again (scroll jumps need a running Lenis).
  const close = useCallback((after) => {
    pending.current = typeof after === "function" ? after : null;
    setOpen(false);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (openRef.current) close();
        else show();
      } else if (e.key === "/" && !typing) {
        e.preventDefault();
        show();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(PALETTE_EVENT, show);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(PALETTE_EVENT, show);
    };
  }, [show, close]);

  // Lock page scroll while open, then hand focus back to whoever opened it.
  useEffect(() => {
    openRef.current = open;
    if (!open) return undefined;
    const html = document.documentElement;
    html.classList.add("palette-open");
    stop();
    return () => {
      html.classList.remove("palette-open");
      start();
      const target = opener.current;
      opener.current = null;
      if (target && target !== document.body && target.isConnected) target.focus({ preventScroll: true });
      const after = pending.current;
      pending.current = null;
      after?.();
    };
  }, [open, stop, start]);

  return <AnimatePresence>{open && <PaletteDialog onClose={close} />}</AnimatePresence>;
}
