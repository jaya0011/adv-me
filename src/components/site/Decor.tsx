/* The hero's hand-drawn extras. All decorative, so hidden from screen readers. */

// one wave that repeats every 1440 units, drawn twice so that sliding it by half loops without a seam
const LINE = "M0 90C240 20 480 20 720 90S1200 160 1440 90S1920 20 2160 90S2640 160 2880 90";
const WAVE = `${LINE}V200H0Z`;

// [symbol, left, top, size in rem, seconds per drift]; placed in the gaps around the text and the window
const SYMBOLS: [string, string, string, number, number][] = [
  ["{ }", "3%", "38%", 1.6, 11],
  ["</>", "5%", "74%", 1.25, 14],
  ["✦", "34%", "8%", 1.3, 9],
  ["( )", "46%", "20%", 1.2, 13],
  ["✦", "48%", "62%", 0.9, 8],
  [";", "44%", "84%", 1.8, 12],
  ["=>", "94%", "46%", 1.4, 10],
  ["#", "96%", "70%", 1.5, 15],
  ["✦", "91%", "30%", 1, 7],
];

// [left, size in px, seconds to rise, head start in seconds]
const BUBBLES = [
  [8, 10, 13, 2], [19, 6, 10, 7], [31, 14, 17, 4], [43, 7, 12, 9], [57, 11, 15, 1], [68, 6, 11, 6], [79, 13, 18, 11], [90, 8, 12, 3],
];

/** The moving backdrop of the hero: corner shapes that breathe, drifting code symbols, rising bubbles and slow waves. */
export function Waves() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg viewBox="0 0 250 160" preserveAspectRatio="none" className="absolute left-0 top-0 h-[23%] max-h-40 w-[17%] origin-top-left animate-breathe">
        <path fill="#f1e4d3" d="M0 0h250C210 90 110 150 0 160Z" />
      </svg>
      <svg viewBox="760 0 680 340" preserveAspectRatio="none" className="absolute right-0 top-0 h-[48%] max-h-32 w-[47%] lg:max-h-none origin-top-right animate-breathe [animation-delay:-6s]">
        <path fill="#f4e9da" d="M1440 0H760c80 110 260 60 380 130s140 200 300 210Z" />
      </svg>
      <span className="absolute right-[12%] top-1/4 size-[30rem] animate-glow rounded-full bg-[radial-gradient(closest-side,rgb(217_188_154/0.45),transparent)]" />
      {SYMBOLS.map(([symbol, left, top, size, seconds], i) => (
        <span key={i} className="absolute hidden animate-drift font-mono font-bold text-tan/40 lg:block" style={{ left, top, fontSize: `${size}rem`, animationDuration: `${seconds}s`, animationDelay: `${-i * 1.7}s` }}>
          {symbol}
        </span>
      ))}
      <svg viewBox="0 0 2880 200" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-[36%] max-h-72 w-[200%] animate-marquee opacity-60 [animation-duration:44s]">
        <path fill="#f4e9da" d={WAVE} />
        <path fill="none" stroke="#c9a57f" strokeWidth="2" strokeDasharray="2 12" strokeLinecap="round" vectorEffect="non-scaling-stroke" d={LINE} />
      </svg>
      <svg viewBox="0 0 2880 200" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-[28%] max-h-56 w-[200%] animate-marquee [animation-duration:28s]">
        <path fill="#f1e4d3" d={WAVE} />
      </svg>
      <svg viewBox="0 0 2880 200" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-[18%] max-h-36 w-[200%] animate-marquee [animation-direction:reverse] [animation-duration:20s]">
        <path fill="#e9d7c0" d={WAVE} />
      </svg>
      {BUBBLES.map(([left, size, seconds, ahead]) => (
        <span key={left} className="absolute bottom-0 animate-bubble rounded-full border border-tan/50 bg-cream/40 opacity-0" style={{ left: `${left}%`, width: size, height: size, animationDuration: `${seconds}s`, animationDelay: `${-ahead}s` }} />
      ))}
    </div>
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
