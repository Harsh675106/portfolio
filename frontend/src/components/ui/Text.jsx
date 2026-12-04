import Scramble from "./Scramble";

/** Masked lines for headline reveals; each entry may be a string or JSX. */
export function Lines({ lines }) {
  return lines.map((line, i) => (
    <span key={i} className="line">
      <span className="line-inner">{line}</span>
    </span>
  ));
}

/**
 * Word-by-word spans for scroll-scrubbed reading reveals. Wrap a word in *asterisks* to
 * emphasise it. Screen readers get the plain sentence once.
 */
export function Words({ text, className = "" }) {
  const plain = text.replace(/\*/g, "");
  const words = text.split(" ");
  return (
    <span className={className}>
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
        {words.map((word, i) => {
          const emphasised = word.startsWith("*");
          const clean = word.replace(/\*/g, "");
          return (
            <span key={i}>
              <span className={`word${emphasised ? " word-em" : ""}`}>{clean}</span>
              {i < words.length - 1 ? " " : null}
            </span>
          );
        })}
      </span>
    </span>
  );
}

/** Individual characters, used for the hero name. */
export function Chars({ text, className = "char" }) {
  return [...text].map((c, i) => (
    <span key={i} className={className}>
      {c === " " ? " " : c}
    </span>
  ));
}

/** Two stacked copies of a label that roll on hover. */
export function Roll({ children }) {
  return (
    <span className="roll">
      <span className="roll-a">{children}</span>
      <span className="roll-b" aria-hidden="true">
        {children}
      </span>
    </span>
  );
}

export function SectionLabel({ index, children, className = "" }) {
  return (
    <p className={`label ${className}`}>
      <span className="label-index">({index})</span>
      <span className="label-rule" aria-hidden="true" />
      {typeof children === "string" ? <Scramble text={children} replayOnHover /> : <span>{children}</span>}
    </p>
  );
}
