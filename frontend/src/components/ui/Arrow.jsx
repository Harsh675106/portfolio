/** Arrow that slides out and back in on hover of its parent link. */
export default function Arrow({ direction = "up-right", className = "" }) {
  const rotate = { "up-right": 0, right: 45, down: 135, up: -45 }[direction] ?? 0;
  const svg = (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{ transform: `rotate(${rotate}deg)` }}>
      <path d="M4 12 12 4M5.5 4H12v6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
  return (
    <span className={`arrow arrow--${direction} ${className}`} aria-hidden="true">
      <span className="arrow-a">{svg}</span>
      <span className="arrow-b">{svg}</span>
    </span>
  );
}
