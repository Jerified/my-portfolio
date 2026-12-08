// Minimal line icons for the About highlights.
// They inherit the text colour and make one small move when their parent `.group` card is hovered (see `.fi-*` in globals.css).

type IconProps = { className?: string };

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

/** Fast: a lightning bolt that redraws itself. */
export function FastIcon({ className }: IconProps) {
  return (
    <svg {...base} className={`fi fi-fast ${className ?? ""}`}>
      <path pathLength={1} d="M13 2.75 4.75 13.5H11l-1 7.75 8.25-10.75H12l1-7.75Z" />
    </svg>
  );
}

/** Intuitive: a pointer that taps. */
export function IntuitiveIcon({ className }: IconProps) {
  return (
    <svg {...base} className={`fi fi-intuitive ${className ?? ""}`}>
      <path className="fi-tap" d="M5 4.5 10.5 19l2.1-6.4 6.4-2.1L5 4.5Z" />
    </svg>
  );
}

/** Responsive: a desktop with a phone that slides up beside it. */
export function ResponsiveIcon({ className }: IconProps) {
  return (
    <svg {...base} className={`fi fi-responsive ${className ?? ""}`}>
      <path d="M13 15H4.5A1.5 1.5 0 0 1 3 13.5v-8A1.5 1.5 0 0 1 4.5 4h11A1.5 1.5 0 0 1 17 5.5V7M7 19h5M9.5 15v4" />
      <rect className="fi-phone" x="15.5" y="9.5" width="5.5" height="10" rx="1.25" />
    </svg>
  );
}

/** Dynamic: a ball with motion lines that pushes forward. */
export function DynamicIcon({ className }: IconProps) {
  return (
    <svg {...base} className={`fi fi-dynamic ${className ?? ""}`}>
      <circle className="fi-ball" cx="16" cy="12" r="4.25" />
      <path className="fi-lines" d="M3 8.5h6M2 12h7.5M3 15.5h6" />
    </svg>
  );
}
