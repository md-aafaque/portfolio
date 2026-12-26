// The MA mark: one line draws the M, and its right half doubles as the A. The node on the
// A's peak is the one point of colour. Stroke follows currentColor, so it suits both themes.
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
        <path className="logo-m" pathLength={1} d="M4 44L14 8L24 44L34 8L44 44" />
        <path className="logo-bar" pathLength={1} d="M27.33 32H40.67" />
      </g>
      <circle className="logo-ping" cx="34" cy="8" r="6" fill="none" stroke="var(--logo-node)" strokeWidth="1.5" />
      <circle cx="34" cy="8" r="6" fill="var(--logo-node)" />
    </svg>
  );
}
