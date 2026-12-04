import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ScrollTrigger } from "../lib/gsap";
import { questionsUrl } from "../lib/api";

const EASE = [0.16, 1, 0.3, 1];

/** Public Q&A: visitors ask, the owner replies from /owner. Backed by the Express + Mongo API. */
export default function QnA() {
  const root = useRef(null);
  const [name, setName] = useState("");
  const [question, setQuestion] = useState("");
  const [questions, setQuestions] = useState([]);
  const [open, setOpen] = useState(false);
  const [loadState, setLoadState] = useState("idle"); // idle | loading | ready | error
  const [sendState, setSendState] = useState("idle"); // idle | sending | sent | error

  const fetchQuestions = useCallback(async () => {
    setLoadState((s) => (s === "ready" ? s : "loading"));
    try {
      const res = await fetch(questionsUrl());
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setQuestions(Array.isArray(data) ? data : []);
      setLoadState("ready");
    } catch {
      setLoadState("error");
    }
  }, []);

  // Load the thread when the panel approaches the viewport (the API may need a cold start).
  useEffect(() => {
    const el = root.current;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          fetchQuestions();
          io.disconnect();
        }
      },
      { rootMargin: "600px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [fetchQuestions]);

  // Expanding the list changes the page height — re-measure scroll animations after it settles.
  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 450);
    return () => window.clearTimeout(id);
  }, [open, questions.length]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!name.trim() || !question.trim()) return;
    setSendState("sending");
    try {
      const res = await fetch(questionsUrl(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), question: question.trim() }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setName("");
      setQuestion("");
      setSendState("sent");
      setOpen(true);
      fetchQuestions();
    } catch {
      setSendState("error");
    }
  };

  return (
    <div ref={root} className="qna">
      <div className="qna-head">
        <p className="mono qna-kicker">Ask me anything</p>
        <p className="qna-sub">Questions and my replies are public below.</p>
      </div>

      <form className="qna-form" onSubmit={handleSubmit}>
        <label className="field">
          <span className="field-label mono">Your name</span>
          <input
            className="field-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jane Recruiter"
            autoComplete="name"
            maxLength={80}
            required
          />
        </label>
        <label className="field">
          <span className="field-label mono">Your question</span>
          <textarea
            className="field-input field-textarea"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Type your question here…"
            rows={3}
            maxLength={600}
            required
          />
        </label>
        <div className="qna-actions">
          <button type="submit" className="btn btn-primary btn-sm" disabled={sendState === "sending"}>
            <span>{sendState === "sending" ? "Sending…" : "Ask question"}</span>
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            aria-expanded={open}
            aria-controls="qna-list"
            onClick={() => setOpen((v) => !v)}
          >
            <span>{open ? "Hide questions" : `Show questions${questions.length ? ` (${questions.length})` : ""}`}</span>
          </button>
        </div>
        <p className="qna-status mono" role="status">
          {sendState === "sent" && "Thanks — your question is in. I'll reply soon."}
          {sendState === "error" && "Couldn't send right now. Please try again or email me."}
        </p>
      </form>

      <AnimatePresence initial={false}>
        {open && (
          <m.div
            id="qna-list"
            className="qna-list"
            data-lenis-prevent
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            {loadState === "loading" && <p className="qna-empty mono">Loading questions…</p>}
            {loadState === "error" && <p className="qna-empty mono">The Q&amp;A service is waking up — try again shortly.</p>}
            {loadState === "ready" && questions.length === 0 && <p className="qna-empty mono">No questions yet. Be the first!</p>}
            <ul>
              {questions.map((q, i) => (
                <m.li
                  key={q._id ?? i}
                  className="qna-item"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE, delay: Math.min(i, 8) * 0.04 }}
                >
                  <div className="qna-q">
                    <span className="qna-avatar" aria-hidden="true">
                      {q.userAvatar ? (
                        <img src={q.userAvatar} alt="" width="36" height="36" loading="lazy" />
                      ) : (
                        (q.name?.[0] || "?").toUpperCase()
                      )}
                    </span>
                    <p>
                      <strong>{q.name ? q.name.charAt(0).toUpperCase() + q.name.slice(1) : "Anonymous"}</strong>
                      {q.question}
                    </p>
                  </div>
                  {q.reply && (
                    <div className="qna-a">
                      <img
                        src="/HarshAvatar.webp"
                        alt=""
                        width="32"
                        height="32"
                        loading="lazy"
                        className="qna-avatar qna-avatar--owner"
                      />
                      <p>
                        <strong>Harsh</strong>
                        {q.reply}
                      </p>
                    </div>
                  )}
                </m.li>
              ))}
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
