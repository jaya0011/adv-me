import { ArrowUpRight, BriefcaseBusiness, CodeXml, Handshake, Smartphone } from "lucide-react";
import { profile, projects } from "@/data/portfolio";
import { CursorGlow } from "./CursorGlow";
import { Mug, Waves } from "./Decor";
import { GitHubWindow } from "./GitHubWindow";

const STATS = [
  { value: `${projects.length}+`, label: "Projects built", Icon: CodeXml },
  { value: "20+", label: "HR modules", Icon: BriefcaseBusiness },
  { value: "3", label: "Platforms", Icon: Smartphone },
];

const TOOLS = ["Next.js", "React", "TypeScript", "Node.js", "NestJS", "PostgreSQL", "React Native", "Expo", "Tailwind CSS", "WordPress", "PHP"];

/** Staggers the entrance, starting as the loading screen lifts. */
const delay = (s: number) => ({ animationDelay: `${s + 2.5}s` });

export function Hero() {
  return (
    <section id="top">
      <div className="relative overflow-hidden bg-cream">
        <Waves />
        <CursorGlow />

        <div className="relative mx-auto grid max-w-hero items-center gap-12 px-5 py-10 sm:px-8 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <p className="inline-flex animate-rise flex-wrap items-center gap-x-2.5 gap-y-1 rounded-2xl border border-taupe/50 bg-cream px-4 py-2 text-sm font-medium sm:rounded-full" style={delay(0)}>
              <span aria-hidden className="relative flex h-2 w-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-tan" />
                <span className="relative h-2 w-2 rounded-full bg-tan-deep" />
              </span>
              Open to freelance projects
              <span aria-hidden className="hidden text-taupe sm:inline">·</span>
              <a href="https://zlaark.com/" target="_blank" rel="noopener noreferrer" className="basis-full pl-[1.125rem] text-tan-deep underline-offset-4 sm:basis-auto sm:pl-0 hover:underline">
                Also working with Zlaark ↗
              </a>
            </p>
            <p className="mt-8 flex animate-rise items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-tan-deep sm:text-sm" style={delay(0.1)}>
              <span aria-hidden className="h-px w-8 shrink-0 bg-tan" />
              {profile.name} · {profile.title}
            </p>
            <h1 className="mt-4 text-[clamp(2.25rem,4vw,3.6rem)] font-semibold leading-[1.12] tracking-tight">
              <span className="block animate-rise" style={delay(0.2)}>
                Good ideas deserve
              </span>
              <span className="block animate-rise" style={delay(0.35)}>
                <span className="relative inline-block whitespace-nowrap pr-2 font-script text-[1.2em] font-bold tracking-normal text-tan-deep">
                  great execution.
                  <svg aria-hidden viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute -bottom-3 left-0 h-4 w-full text-tan">
                    <path d="M4 14 C 70 4, 160 4, 296 9 M40 18 C 120 11, 190 11, 262 15" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
              </span>
            </h1>
            <p className="mt-6 max-w-lg animate-rise text-lg leading-relaxed text-muted" style={delay(0.5)}>
              I help turn business ideas into reality with thoughtfully designed websites, web applications, and mobile experiences.
            </p>
            <div className="mt-8 flex animate-rise items-center gap-2 whitespace-nowrap sm:gap-3" style={delay(0.65)}>
              <a href="#work" className="group flex h-12 items-center justify-center gap-2 rounded-full border-2 border-[#3d2b1f] bg-[#3d2b1f] pl-3.5 pr-1 text-[0.8rem] font-medium max-[389px]:flex-1 max-[389px]:px-2.5 sm:h-14 sm:gap-3 sm:pl-6 sm:pr-1.5 sm:text-base text-cream shadow-soft transition hover:-translate-y-0.5">
                Explore projects
                <span aria-hidden className="grid size-8 place-items-center rounded-full bg-cream text-[#3d2b1f] max-[389px]:hidden sm:size-10">
                  <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" />
                </span>
              </a>
              <a href="#contact" className="group flex h-12 items-center justify-center gap-2 rounded-full border-2 border-tan bg-[#fffdf9] pl-1 pr-3 text-[0.8rem] font-medium max-[389px]:flex-1 max-[389px]:px-2.5 sm:h-14 sm:gap-3 sm:pl-1.5 sm:pr-6 sm:text-base shadow-soft transition hover:-translate-y-0.5 hover:bg-sand">
                <span aria-hidden className="grid size-8 place-items-center rounded-full bg-[#f1e4d3] text-tan-deep max-[389px]:hidden sm:size-10">
                  <Handshake className="h-5 w-5 transition-transform group-hover:scale-110" strokeWidth={1.75} />
                </span>
                Let&rsquo;s work together
              </a>
            </div>
            <dl className="mt-9 grid max-w-xl animate-rise grid-cols-3 gap-2.5 sm:gap-3" style={delay(0.8)}>
              {STATS.map(({ value, label, Icon }) => (
                <div key={label} className="flex flex-col gap-2.5 rounded-2xl border border-taupe/40 bg-[#fffdf9] p-3 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:border-tan sm:flex-row sm:items-center sm:gap-3">
                  <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#f1e4d3] text-tan-deep">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div>
                    <dt className="text-2xl font-bold leading-none tracking-tight">{value}</dt>
                    <dd className="mt-1 text-xs leading-snug text-muted">{label}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          {/* the GitHub profile, in a browser window */}
          <div className="relative w-full animate-rise" style={delay(0.3)}>
            <GitHubWindow />
            <span aria-hidden className="pointer-events-none absolute -right-3 -top-6 grid h-16 w-20 rotate-12 place-items-center rounded-2xl border-4 border-[#d9bc9a] bg-[#6d4a30] text-cream shadow-lg lg:-right-6">
              <CodeXml className="h-9 w-9" />
            </span>
            <Mug className="pointer-events-none absolute -bottom-14 -right-4 w-20 drop-shadow-lg lg:-right-8 lg:w-24" />
          </div>
        </div>
      </div>

      {/* a slow ticker of the tools; the list is doubled so it loops without a gap */}
      <div className="overflow-hidden bg-ink py-4 text-cream">
        <ul className="flex w-max animate-marquee">
          {[...TOOLS, ...TOOLS].map((t, i) => (
            <li key={i} aria-hidden={i >= TOOLS.length} className="flex items-center gap-8 pr-8 text-lg">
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
