import { BriefcaseBusiness, CodeXml, Handshake, Heart, Rocket, Smartphone } from "lucide-react";
import { profile, projects } from "@/data/portfolio";
import { CursorGlow } from "./CursorGlow";
import { Mug, Sparks, Waves } from "./Decor";
import { GitHubWindow } from "./GitHubWindow";

const STATS = [
  { value: `${projects.length}+`, label: "Projects built", Icon: CodeXml },
  { value: "20+", label: "HR modules delivered", Icon: BriefcaseBusiness },
  { value: "3", label: "Platforms: web, iOS, Android", Icon: Smartphone },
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
        <span aria-hidden className="pointer-events-none absolute right-0 top-2 hidden h-24 w-28 bg-[radial-gradient(#cdb193_2.5px,transparent_3px)] bg-[length:18px_18px] md:block" />

        <div className="relative mx-auto grid max-w-hero items-center gap-12 px-5 pb-12 pt-3 sm:px-8 lg:pb-6 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1fr_1.1fr]">
          <div>
            <div className="flex flex-wrap items-center gap-x-10 gap-y-3">
              <p className="relative inline-flex animate-rise items-center gap-2.5 rounded-full border border-taupe/50 bg-cream px-5 py-2.5 text-sm font-medium shadow-soft" style={delay(0)}>
                <span aria-hidden className="relative flex h-2.5 w-2.5">
                  <span className="absolute inset-0 animate-ping rounded-full bg-tan" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-tan-deep" />
                </span>
                Available for freelance work
                <Sparks className="absolute -right-8 -top-4 h-7 w-7 text-tan-deep" />
              </p>
              <a
                href="https://zlaark.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex animate-rise items-center gap-2 rounded-full border border-taupe/50 bg-cream px-5 py-2.5 text-sm font-medium shadow-soft transition-colors hover:bg-sand"
                style={delay(0.05)}
              >
                Also working with <span className="font-semibold text-tan-deep">Zlaark ↗</span>
              </a>
            </div>
            <p className="mt-4 animate-rise text-lg text-tan-deep" style={delay(0.1)}>
              Hi, I&rsquo;m {profile.name} · {profile.title}
            </p>
            <h1 className="mt-2 font-display text-[clamp(2.3rem,4.2vw,3.75rem)] font-bold leading-[1.15] tracking-tight">
              <span className="block animate-rise" style={delay(0.2)}>
                Digital things,
              </span>
              <span className="block animate-rise" style={delay(0.35)}>
                <span className="relative inline-block">
                  <em className="whitespace-nowrap font-medium text-tan">thoughtfully made.</em>
                  <svg aria-hidden viewBox="0 0 200 20" preserveAspectRatio="none" fill="none" className="absolute -bottom-2 right-0 h-3 w-2/5 text-tan">
                    <path d="M3 16C55 6 130 3 197 8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
              </span>
            </h1>
            <p className="mt-4 max-w-lg animate-rise text-lg leading-relaxed text-muted" style={delay(0.5)}>
              I design and develop fast, reliable websites, web apps and mobile apps that help businesses grow, from the first idea through to launch and support.{" "}
              <Heart aria-hidden className="inline h-4 w-4 text-tan" />
            </p>
            <div className="mt-5 flex animate-rise flex-wrap gap-3" style={delay(0.65)}>
              <a href="#work" className="flex items-center gap-3 rounded-full bg-[#3d2b1f] px-7 py-3.5 font-medium text-cream shadow-soft transition hover:-translate-y-0.5 hover:bg-tan-deep">
                <Rocket aria-hidden className="h-5 w-5" />
                Explore projects ↗
              </a>
              <a href="#contact" className="flex items-center gap-3 rounded-full border-2 border-tan bg-cream px-7 py-3 font-medium shadow-soft transition hover:-translate-y-0.5 hover:bg-sand">
                <Handshake aria-hidden className="h-5 w-5" />
                Let&rsquo;s work together
              </a>
            </div>
            <dl className="mt-5 grid max-w-xl animate-rise gap-3 sm:grid-cols-3" style={delay(0.8)}>
              {STATS.map(({ value, label, Icon }) => (
                <div key={label} className="flex items-start gap-3 rounded-2xl border border-taupe/30 bg-cream p-3 shadow-soft">
                  <Icon aria-hidden className="mt-1 h-6 w-6 shrink-0 text-tan-deep" />
                  <div>
                    <dt className="text-2xl font-bold leading-tight tracking-tight">{value}</dt>
                    <dd className="text-xs text-muted">{label}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          {/* the GitHub profile, in a browser window */}
          <div className="relative w-full animate-rise lg:pr-8" style={delay(0.3)}>
            <div className="relative animate-float">
              <GitHubWindow />
              <span aria-hidden className="pointer-events-none absolute -right-3 top-[8%] grid h-16 w-20 rotate-12 place-items-center rounded-2xl border-4 border-[#d9bc9a] bg-[#6d4a30] text-cream shadow-lg lg:right-0">
                <CodeXml className="h-9 w-9" />
              </span>
              <Sparks className="pointer-events-none absolute -top-7 right-0 h-8 w-8 text-tan-deep" />
              <Mug className="pointer-events-none absolute -bottom-16 -right-4 w-20 drop-shadow-lg lg:-right-2 lg:w-24" />
            </div>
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
