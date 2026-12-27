"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Pause, Play, Sparkle } from "lucide-react";
import Image from "next/image";
import { AnimatePresence, MotionConfig, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Reveal, RiseWords } from "../ui/Reveal";
import { projects } from "@/data/portfolio";

const SECONDS = 5; // how long each project stays up
const ease = [0.16, 1, 0.3, 1] as const;
const two = (n: number) => String(n).padStart(2, "0");

/** The Hero and About backdrop: sweeping shapes, dot grids, sparkles and a wave. Decoration only. */
function Scenery() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <svg viewBox="0 0 400 300" className="absolute right-0 top-0 w-56 lg:w-[24rem]">
        <path fill="#f3e2d1" d="M400 0H60C90 80 170 90 230 120s50 110 100 140 70 10 70 10Z" />
        <path fill="#e9d3bd" d="M400 0H230c10 60 70 60 100 100s20 80 70 100Z" />
        <path fill="none" stroke="#d9bfa6" strokeWidth="1.5" d="M20 0C60 110 170 110 220 150s60 120 180 135" />
      </svg>
      <svg viewBox="0 0 1600 120" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-14 w-full lg:h-20">
        <path fill="#f3e2d1" d="M0 20C180 0 320 80 560 90s420-30 640-10 300 0 400-30v70H0Z" />
        <path fill="#e9d3bd" opacity="0.7" d="M0 70C200 50 380 110 620 112s400-40 640-20 260 10 340-10v38H0Z" />
      </svg>
      {["left-4 top-[14%]", "right-5 top-[46%]", "bottom-14 left-[6%]"].map((place) => (
        <span key={place} className={`absolute hidden size-24 bg-[radial-gradient(circle,rgb(155_118_85/0.32)_2px,transparent_2.5px)] bg-[length:1.25rem_1.25rem] lg:block ${place}`} />
      ))}
      {["left-[5%] top-[44%] size-5", "right-[6%] bottom-[18%] size-4", "left-[58%] top-[6%] size-3.5"].map((place, i) => (
        <Sparkle key={place} className={`absolute hidden animate-float fill-espresso text-espresso lg:block ${place}`} style={{ animationDelay: `${-i * 1.7}s` }} />
      ))}
    </div>
  );
}

/** The floating tiles from About, shown only for what the project is really built with. */
function tiles(tech: string[]) {
  const has = (word: string) => tech.some((t) => t.includes(word));
  return ["code", has("React") || has("Next") ? "react" : null, has("WordPress") ? "wordpress" : null, has("PHP") ? "php" : null].filter((t): t is string => t !== null).slice(0, 3);
}

/* where the first, second and third tile sit around the window */
const TILE_PLACES = ["-right-5 -top-6", "-left-7 bottom-8", "-right-7 bottom-[30%]"];

/** One project at a time: its story on the left, its website on the right, all of them as thumbnails below. */
export function Work() {
  const stage = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const visible = useInView(stage, { amount: 0.4 });
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const auto = visible && playing && !held && !reduced;

  const p = projects[active];
  const host = p.url ? new URL(p.url).hostname : p.name;
  const go = (n: number) => setActive((n + projects.length) % projects.length);

  // on narrow screens the strip scrolls, so keep the current thumbnail in it
  useEffect(() => {
    const list = strip.current!;
    const item = list.children[active] as HTMLElement;
    list.scrollTo({ left: item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  const arrow = "group/btn grid size-10 cursor-pointer place-items-center rounded-full border border-taupe/60 bg-[#fffaf5] transition-colors hover:border-espresso hover:bg-espresso hover:text-cream";

  return (
    <MotionConfig reducedMotion="user">
      <section id="work" className="relative overflow-clip bg-gradient-to-b from-sand via-[#fbf1e6] to-sand py-12 lg:flex lg:min-h-[calc(100svh-5rem)] lg:flex-col lg:justify-center lg:py-4">
        <Scenery />
        <div
          className="relative mx-auto w-full max-w-[80rem] px-5 sm:px-8"
          onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          onFocus={(e) => setHeld(e.target.matches(":focus-visible"))}
          onBlur={() => setHeld(false)}
        >
          <Reveal>
            <div className="flex items-center gap-5">
              <p className="inline-flex items-center gap-3 rounded-full border border-taupe/50 bg-[#fdf6ee] px-4 py-1 text-xs font-medium uppercase tracking-wide shadow-soft">
                <Sparkle aria-hidden className="size-3.5 fill-current" />
                Work
              </p>
              <span aria-hidden className="h-px w-40 bg-taupe/60 sm:w-80" />
            </div>
          </Reveal>
          <h2 className="mt-2 text-[clamp(2rem,min(3.8vw,6.6svh),3.4rem)] font-bold leading-[1.1] tracking-tight text-espresso lg:whitespace-nowrap">
            <RiseWords text={["Selected", "work,", "built", "for"]} className="sm:mr-[0.25em] sm:inline-block" />
            <span className="relative inline-block -rotate-2 whitespace-nowrap font-signature text-[1.25em] font-normal leading-[0.9] tracking-normal">
              <span className="px-[0.12em] text-plum">real businesses.</span>
              {/* a brush swoosh, thick to thin, that wipes in from the left */}
              <motion.svg
                aria-hidden
                viewBox="0 0 300 24"
                preserveAspectRatio="none"
                className="absolute -bottom-[0.14em] left-0 h-[0.3em] w-full"
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.5, ease: "easeInOut" }}
              >
                <path d="M4 17C70 6 180 1 297 6C190 6 90 11 6 21C2 21 1 18 4 17Z" className="fill-plum" />
                <path d="M96 20C150 14 205 13 258 15C206 16 152 18 98 23Z" className="fill-plum" />
              </motion.svg>
              {/* three little strokes, like a pen flick */}
              <svg aria-hidden viewBox="0 0 24 24" className="absolute -right-[0.34em] -top-[0.06em] size-[0.38em] text-plum">
                <path d="M4 12L6 3M10 15L18 7M13 20L22 18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </span>
          </h2>

          <div ref={stage} className="mt-5 grid items-center gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-14">
            {/* the story */}
            <div className="order-2 flex min-h-[23rem] flex-col lg:order-1 lg:min-h-0">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={p.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3, ease }} className="lg:min-h-[19rem]">
                  <p className="flex items-center gap-3">
                    <span aria-hidden className="font-script text-4xl font-bold leading-none text-plum">
                      {two(active + 1)}
                    </span>
                    <span className="rounded-full bg-[#fffaf5] px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-widest text-tan-deep">{p.type}</span>
                  </p>
                  <h3 className="mt-3 text-3xl font-bold tracking-tight text-espresso lg:text-4xl">{p.name}</h3>
                  <p className="mt-2 leading-relaxed text-muted lg:text-lg">{p.tagline}</p>
                  <ul className="mt-3 space-y-1.5 text-sm lg:text-base">
                    {p.features.slice(0, 3).map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <span aria-hidden className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-tan-deep text-cream">
                          <Check className="size-2.5" strokeWidth={3} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {(p.tech.length > 0 ? p.tech : p.categories).slice(0, 4).map((tech) => (
                      <li key={tech} className="rounded-full border border-tan/50 bg-[#fffaf5] px-3 py-0.5 text-xs font-semibold text-tan-deep">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              <div className="mt-auto flex items-center gap-2 pt-4">
                {p.url && (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="group mr-auto flex h-11 items-center gap-2 rounded-full bg-espresso px-6 text-sm font-medium text-cream shadow-[0_16px_30px_-12px_rgba(74,48,32,0.6)] transition hover:-translate-y-0.5">
                    Visit website
                    <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                )}
                <button type="button" aria-label="Previous project" onClick={() => go(active - 1)} className={arrow}>
                  <ArrowLeft className="size-4 transition-transform group-hover/btn:-translate-x-0.5" />
                </button>
                <button type="button" aria-label={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setPlaying((v) => !v)} className={`${arrow} motion-reduce:hidden`}>
                  {playing ? <Pause className="size-3.5 fill-current" /> : <Play className="size-3.5 translate-x-px fill-current" />}
                </button>
                <button type="button" aria-label="Next project" onClick={() => go(active + 1)} className={arrow}>
                  <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" />
                </button>
              </div>
            </div>

            {/* the website, on a soft circle with two orbits, as around the stack in About */}
            <div className="relative order-1 lg:order-2">
              <span aria-hidden className="absolute left-1/2 top-1/2 aspect-square h-[112%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f3e2d1]" />
              <span aria-hidden className="absolute -inset-x-[5%] top-[18%] h-[60%] -rotate-6 rounded-[50%] border border-plum/25" />
              <span aria-hidden className="absolute -inset-x-[3%] top-[30%] h-[55%] rotate-6 rounded-[50%] border border-tan/40" />
              <div className="relative overflow-hidden rounded-2xl border border-taupe/50 bg-[#fffaf5] shadow-[0_30px_50px_-24px_rgba(74,48,32,0.55)]">
                <div aria-hidden className="flex items-center gap-1.5 border-b border-taupe/40 px-4 py-2">
                  <span className="size-2.5 rounded-full bg-taupe" />
                  <span className="size-2.5 rounded-full bg-taupe/70" />
                  <span className="size-2.5 rounded-full bg-taupe/40" />
                  <span className="ml-3 truncate rounded-full bg-sand px-3 py-0.5 text-xs text-muted">{host}</span>
                </div>
                <div className="relative aspect-[16/10] bg-ink lg:aspect-auto lg:h-[clamp(15rem,calc(100svh-22.5rem),28rem)]">
                  <AnimatePresence initial={false}>
                    <motion.div key={p.id} className="absolute inset-0" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, ease }}>
                      {p.shot ? (
                        <Image src={p.shot} alt={`Screenshot of ${p.name}`} fill sizes="(min-width: 1024px) 45rem, 92vw" className="object-cover object-top" />
                      ) : (
                        <div className="grid h-full place-items-center px-6 text-center font-script text-5xl text-sand">{p.name}</div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
              {tiles(p.tech).map((name, i) => (
                <motion.span key={`${p.id}-${name}`} aria-hidden className={`pointer-events-none absolute hidden w-16 sm:block ${TILE_PLACES[i]}`} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.2 + i * 0.1, ease }}>
                  <Image src={`/about/${name}.webp`} alt="" width={110} height={110} unoptimized className="h-auto w-full animate-float drop-shadow-[0_10px_10px_rgba(74,48,32,0.3)]" style={{ animationDelay: `${-i * 1.4}s` }} />
                </motion.span>
              ))}
            </div>
          </div>

          {/* every project, one tap away */}
          <ul ref={strip} className="relative mt-5 flex gap-3 overflow-x-auto p-1 [scrollbar-width:none]">
            {projects.map((item, i) => {
              const on = i === active;
              return (
                <li key={item.id} className="w-20 shrink-0 lg:w-auto lg:flex-1">
                  <button
                    type="button"
                    aria-label={item.name}
                    aria-pressed={on}
                    title={item.name}
                    onClick={() => go(i)}
                    className={`relative block h-16 w-full cursor-pointer overflow-hidden rounded-xl border-2 bg-ink transition duration-300 ${on ? "-translate-y-1 border-plum shadow-soft" : "border-transparent opacity-60 hover:opacity-100"}`}
                  >
                    {item.shot && <Image src={item.shot} alt="" fill sizes="6rem" className="object-cover object-top" />}
                    {on && auto && (
                      // the bar is the timer: when it fills, the next project comes up
                      <motion.span key={active} aria-hidden className="absolute inset-x-0 bottom-0 h-1 origin-left bg-plum" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: SECONDS, ease: "linear" }} onAnimationComplete={() => go(active + 1)} />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </MotionConfig>
  );
}
