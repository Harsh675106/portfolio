import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { questionsUrl, replyUrl } from "../lib/api";

/** Admin page for answering questions submitted through the contact section. */
export default function Owner() {
  const [questions, setQuestions] = useState([]);
  const [replies, setReplies] = useState({});
  const [state, setState] = useState("loading");

  const fetchQuestions = useCallback(async () => {
    try {
      const res = await fetch(questionsUrl());
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setQuestions(Array.isArray(data) ? data : []);
      setState("ready");
    } catch {
      setState("error");
    }
  }, []);

  useEffect(() => {
    fetchQuestions();
  }, [fetchQuestions]);

  const sendReply = async (id) => {
    const reply = replies[id]?.trim();
    if (!reply) return;
    try {
      const res = await fetch(replyUrl(id), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reply }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setReplies((prev) => ({ ...prev, [id]: "" }));
      fetchQuestions();
    } catch {
      setState("error");
    }
  };

  return (
    <main className="owner container-x">
      <header className="owner-head">
        <Link to="/" className="mono owner-back">
          ← Back to portfolio
        </Link>
        <h1 className="display title-lg">
          Reply to questions <span className="serif-em">admin</span>
        </h1>
      </header>

      {state === "loading" && <p className="mono owner-empty">Loading…</p>}
      {state === "error" && <p className="mono owner-empty">Couldn&apos;t reach the API. Try again shortly.</p>}
      {state === "ready" && questions.length === 0 && <p className="mono owner-empty">No questions found.</p>}

      <ul className="owner-list">
        {questions.map((q) => (
          <li key={q._id} className="owner-item">
            <p className="owner-q">
              <strong>{q.name}:</strong> {q.question}
            </p>
            {q.reply ? (
              <p className="owner-reply">
                <strong>Reply:</strong> {q.reply}
              </p>
            ) : (
              <form
                className="owner-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  sendReply(q._id);
                }}
              >
                <input
                  className="field-input"
                  placeholder="Type your reply…"
                  aria-label={`Reply to ${q.name}`}
                  value={replies[q._id] || ""}
                  onChange={(e) => setReplies((prev) => ({ ...prev, [q._id]: e.target.value }))}
                />
                <button type="submit" className="btn btn-primary btn-sm">
                  <span>Send reply</span>
                </button>
              </form>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}
