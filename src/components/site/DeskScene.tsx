import { CodeXml } from "lucide-react";
import Image from "next/image";
import { GitHubIcon } from "../ui/icons";
import { GitHubWindow } from "./GitHubWindow";

/*
 * The right side of the hero: the GitHub window standing on a desk.
 * Everything is placed in percentages of one fixed-shape box, so the picture scales as a whole.
 * Only the window is a link; the rest is decoration.
 */

/** A four-point sparkle. */
function Spark({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={`absolute animate-float fill-espresso ${className}`}>
      <path d="M12 0c1.2 7 5 10.800 12 12-7 1.200-10.800 5-12 12-1.200-7-5-10.800-12-12C7 10.800 10.800 7 12 0Z" />
    </svg>
  );
}

/* The desk objects, cut out of the design mockup. Each sits where it did there:
 * [file, width, height, left, top, box width], the last three as percentages of the scene. */
const PROPS = [
  ["vase", 142, 282, 84.4, 47.8, 15.8],
  ["laptop", 338, 128, 6.1, 77.4, 37.6],
  ["book-mug", 463, 162, 44.9, 75.7, 51.4],
] as const;

export function DeskScene() {
  return (
    // on wide screens the width also follows the window height, so the hero fits in one view
    <div className="@container relative mx-auto aspect-[900/690] w-full max-w-[46rem] lg:max-w-[min(100%,calc((100svh-9rem)*1.3))]">
      {/* the two thin loops behind the window */}
      <svg aria-hidden viewBox="0 0 900 690" fill="none" className="absolute inset-0 h-full w-full">
        <ellipse cx="490" cy="260" rx="420" ry="170" transform="rotate(-16 490 260)" stroke="#fffaf3" strokeWidth="6" />
        <ellipse cx="460" cy="300" rx="410" ry="165" transform="rotate(12 460 300)" stroke="#8a6a52" strokeWidth="2" />
      </svg>

      {/* the desk top */}
      <span aria-hidden className="absolute -inset-x-[4%] bottom-[-3%] h-[14%] rounded-[50%] bg-[radial-gradient(closest-side,rgb(150_110_80/0.3),transparent)]" />

      <div className="absolute left-[14%] top-[13%] w-[76%] [transform:perspective(1600px)_rotateY(-9deg)_rotate(-3deg)]">
        <GitHubWindow />
      </div>

      <span aria-hidden className="absolute left-[36%] top-[2%] grid aspect-square w-[9%] -rotate-6 animate-float place-items-center rounded-[22%] bg-[#fdf8f2] shadow-[0_12px_20px_-8px_rgba(60,38,24,0.45)]">
        <GitHubIcon className="h-3/5 w-3/5 text-espresso" />
      </span>
      <span aria-hidden className="absolute right-[5%] top-[4%] grid h-[11%] w-[10%] rotate-12 animate-float place-items-center rounded-[22%] border-[0.5cqw] border-[#d9bc9a] bg-[#4a3226] text-cream shadow-lg [animation-delay:-3s]">
        <CodeXml className="h-3/5 w-3/5" />
      </span>
      <Spark className="left-[22%] top-[5%] w-[4%]" />
      <Spark className="left-[5%] top-[41%] w-[4.5%] [animation-delay:-2s]" />

      {/* contact shadows, so the laptop and book rest on the desk */}
      <span aria-hidden className="absolute bottom-[2.5%] left-[11%] h-[4%] w-[32%] rounded-[50%] bg-[radial-gradient(closest-side,rgb(90_55_35/0.35),transparent)]" />
      <span aria-hidden className="absolute -bottom-[1%] left-[43%] h-[4%] w-[55%] rounded-[50%] bg-[radial-gradient(closest-side,rgb(90_55_35/0.4),transparent)]" />
      {PROPS.map(([name, width, height, left, top, size]) => (
        <Image key={name} src={`/hero/${name}.webp`} alt="" width={width} height={height} unoptimized loading="eager" className="pointer-events-none absolute h-auto" style={{ left: `${left}%`, top: `${top}%`, width: `${size}%` }} />
      ))}
    </div>
  );
}
