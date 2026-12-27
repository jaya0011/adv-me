import { ArrowRight, CodeXml, Handshake, Sparkle, Star, UsersRound } from "lucide-react";
import { projects } from "@/data/portfolio";
import { CursorGlow } from "./CursorGlow";
import { Backdrop } from "./Decor";
import { DeskScene } from "./DeskScene";

const STATS = [
  { value: `${projects.length}+`, label: "Projects Built", Icon: CodeXml },
  { value: "20+", label: "HR Modules", Icon: UsersRound },
  { value: "3+", label: "Platforms", Icon: Star },
];

const TOOLS = ["Next.js", "React", "TypeScript", "Node.js", "NestJS", "PostgreSQL", "React Native", "Expo", "Tailwind CSS", "WordPress", "PHP"];

/** Staggers the entrance, starting as the loading screen lifts. */
const delay = (s: number) => ({ animationDelay: `${s + 2.5}s` });

export function Hero() {
  return (
    <section id="top">
      <div className="relative overflow-hidden bg-gradient-to-b from-[#fbf3ea] to-[#f7ebdf]">
        <Backdrop />
        <CursorGlow />

        <div className="relative mx-auto grid max-w-hero grid-cols-1 items-center gap-10 px-5 pb-20 pt-6 sm:px-8 lg:px-12 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1fr_1.15fr] lg:gap-10 lg:pb-16 lg:pt-2">
          <div className="relative z-10">
            <p className="inline-flex animate-rise items-center gap-2 rounded-full border border-taupe/50 bg-[#fdf6ee] py-1 pl-1 pr-3 text-xs font-medium sm:gap-3 sm:pr-3.5 sm:text-sm shadow-soft" style={delay(0)}>
              <span aria-hidden className="grid size-5 place-items-center rounded-full bg-[#f1e4d3] sm:size-7">
                <Sparkle className="size-3 fill-current sm:size-4" />
              </span>
              Open to freelance projects
              <span aria-hidden className="relative flex size-2 sm:size-2.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-[#39b54a]" />
                <span className="relative size-2 rounded-full bg-[#2e9e44] sm:size-2.5" />
              </span>
            </p>

            <h1 className="mt-5 text-[clamp(1.75rem,8.5vw,3.25rem)] font-bold leading-[1.08] tracking-tight text-espresso lg:text-[clamp(2.25rem,min(3.7vw,7.6svh),3.6rem)]">
              <span className="block animate-rise lg:whitespace-nowrap" style={delay(0.15)}>
                Good ideas deserve
              </span>
              <span className="block animate-rise whitespace-nowrap" style={delay(0.3)}>
                <span className="relative mr-[0.3em] inline-block -rotate-3 font-signature text-[1.3em] font-normal leading-[0.9] tracking-normal text-plum">
                  great
                  <svg aria-hidden viewBox="0 0 200 20" preserveAspectRatio="none" className="absolute -bottom-[0.1em] left-[20%] h-[0.18em] w-[95%]">
                    <path d="M3 17C55 8 120 3 197 5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
                execution.
              </span>
            </h1>

            <p className="mt-5 max-w-md animate-rise text-base leading-relaxed text-muted" style={delay(0.45)}>
              I help turn business ideas into reality with thoughtfully designed websites, web applications, and mobile apps.
            </p>

            <div className="mt-7 flex animate-rise items-center gap-2 whitespace-nowrap sm:gap-4" style={delay(0.6)}>
              <a href="#work" className="group flex h-12 items-center justify-center gap-1.5 rounded-full bg-espresso px-2 text-[clamp(0.7rem,3.3vw,0.82rem)] font-medium text-cream shadow-[0_16px_30px_-10px_rgba(90,58,122,0.65)] transition hover:-translate-y-0.5 max-sm:flex-1 sm:gap-3 sm:px-7 sm:text-[0.95rem]">
                Explore My Work
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1 sm:size-4" />
              </a>
              <a href="#contact" className="flex h-12 items-center justify-center gap-1.5 rounded-full border-[1.5px] border-espresso px-2 text-[clamp(0.7rem,3.3vw,0.82rem)] font-medium transition hover:-translate-y-0.5 hover:bg-[#f1e4d3] max-sm:flex-1 sm:gap-3 sm:px-6 sm:text-[0.95rem]">
                <Handshake aria-hidden className="size-4 shrink-0 max-[379px]:hidden sm:size-5" strokeWidth={1.75} />
                Let&rsquo;s Work Together
              </a>
            </div>

            <dl className="mt-7 grid max-w-md animate-rise grid-cols-3 divide-x divide-taupe/40 rounded-2xl border border-taupe/30 bg-[#fdf8f2]/90 py-3 shadow-soft" style={delay(0.75)}>
              {STATS.map(({ value, label, Icon }) => (
                <div key={label} className="flex items-center justify-center gap-1.5 px-1.5 sm:gap-3 sm:px-2">
                  <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-[#f1e4d3] sm:size-10">
                    <Icon className="size-4 sm:size-5" />
                  </span>
                  <div>
                    <dt className="text-lg font-bold leading-tight sm:text-xl">{value}</dt>
                    <dd className="text-[0.65rem] leading-tight text-muted sm:text-xs">{label}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          <div className="animate-rise" style={delay(0.3)}>
            <DeskScene />
          </div>
        </div>
      </div>

      {/* a slow ticker of the tools; the list is doubled so it loops without a gap */}
      <div className="overflow-hidden bg-ink py-2 text-cream sm:py-4">
        <ul className="flex w-max animate-marquee">
          {[...TOOLS, ...TOOLS].map((t, i) => (
            <li key={i} aria-hidden={i >= TOOLS.length} className="flex items-center gap-4 pr-4 text-[0.8rem] sm:gap-8 sm:pr-8 sm:text-lg">
              {t}
              <span aria-hidden className="text-tan">
                ✦
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
