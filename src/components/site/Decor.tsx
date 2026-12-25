import { CodeXml, Database, Globe, PenTool, Rocket, Smartphone, Sparkles, Terminal, type LucideIcon } from "lucide-react";

/* The hero's hand-drawn extras. All decorative, so hidden from screen readers. */

// [icon, left, top, size in px, seconds per drift]; placed in the gaps around the text and the window
const ICONS: [LucideIcon, string, string, number, number][] = [
  [CodeXml, "5%", "30%", 30, 11],
  [Smartphone, "7%", "66%", 26, 14],
  [Sparkles, "38%", "7%", 24, 9],
  [Globe, "47%", "24%", 28, 13],
  [PenTool, "46%", "68%", 26, 12],
  [Database, "54%", "87%", 24, 10],
  [Terminal, "92%", "58%", 28, 15],
  [Rocket, "93%", "14%", 28, 8],
];

// one wave that repeats every 1440 units, drawn twice so that sliding it by half loops without a seam
const LINE = "M0 90C240 20 480 20 720 90S1200 160 1440 90S1920 20 2160 90S2640 160 2880 90";
const WAVE = `${LINE}V200H0Z`;

/** The moving backdrop of the hero: corner shapes that breathe, a soft glow, drifting icons and a slow wave. */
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
      {ICONS.map(([Icon, left, top, size, seconds], i) => (
        <span key={i} className="absolute hidden animate-drift text-tan/45 lg:block" style={{ left, top, animationDuration: `${seconds}s`, animationDelay: `${-i * 1.7}s` }}>
          <Icon size={size} strokeWidth={1.5} />
        </span>
      ))}
      <svg viewBox="0 0 2880 200" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-[9%] max-h-16 w-[200%] animate-marquee [animation-direction:reverse] [animation-duration:20s]">
        <path fill="#e9d7c0" d={WAVE} />
      </svg>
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
