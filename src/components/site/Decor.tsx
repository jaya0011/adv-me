/* The hero's hand-drawn extras. All decorative, so hidden from screen readers. */

/** Soft waves behind the hero. */
export function Waves() {
  return (
    <svg aria-hidden viewBox="0 0 1440 700" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
      <path fill="#f1e4d3" d="M0 0h250C210 90 110 150 0 160Z" />
      <path fill="#f4e9da" d="M1440 0H760c80 110 260 60 380 130s140 200 300 210Z" />
      <path fill="#f1e4d3" d="M0 540c150-60 270 40 450 80s300-40 480-20 320 20 510-90v190H0Z" />
      <path fill="#e9d7c0" d="M0 640c220-70 380 40 620 40s420-90 820-60v80H0Z" />
    </svg>
  );
}

/** A mug of coffee with steam. */
export function Mug({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 110 140" className={className}>
      <path d="M38 38c-10-12 10-16 0-30M58 38c-10-12 10-16 0-30" fill="none" stroke="#b9956f" strokeWidth="4" strokeLinecap="round" />
      <path d="M80 70h8a18 18 0 0 1 0 36h-10" fill="none" stroke="#c9a57f" strokeWidth="10" />
      <path d="M10 52h74v62a22 22 0 0 1-22 22H32a22 22 0 0 1-22-22Z" fill="#d9bc9a" />
      <ellipse cx="47" cy="52" rx="37" ry="9" fill="#ead6bd" />
      <ellipse cx="47" cy="53" rx="30" ry="6" fill="#5a3a24" />
      <path d="m34 84-10 11 10 11m26-22 10 11-10 11M52 80 42 110" fill="none" stroke="#4a3020" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** A few short pen strokes, like a little burst. */
export function Sparks({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 30 30" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d="M4 12 6 3M11 17l10-10M15 26l11-3" />
    </svg>
  );
}
