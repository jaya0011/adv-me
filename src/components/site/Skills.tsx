"use client";

import { Sparkle } from "lucide-react";
import { MotionConfig, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Reveal, RiseWords } from "../ui/Reveal";
import { Flourish } from "./Decor";
import { skillGroups } from "@/data/portfolio";

const ease = [0.16, 1, 0.3, 1] as const;
const keys = skillGroups.flatMap((g) => g.skills.map((skill) => ({ skill, group: g.id, label: g.label })));

/** Every skill is a key. The keyboard types by itself until the visitor takes over. */
function Keyboard() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { margin: "-120px" });
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [filter, setFilter] = useState<string | null>(null);

  useEffect(() => {
    if (!visible || held || reduced) return;
    const id = setInterval(() => {
      setActive((a) => {
        // a stride that shares no factor with the key count visits every key, jumping between rows
        const pool = keys.map((k, i) => i).filter((i) => !filter || keys[i].group === filter);
        if (filter) return pool[(pool.indexOf(a) + 1) % pool.length];
        let stride = 7;
        while (keys.length % stride === 0) stride += 2;
        return (a + stride) % keys.length;
      });
    }, 1300);
    return () => clearInterval(id);
  }, [visible, held, reduced, filter]);

  const current = keys[active];

  return (
    <div ref={ref} className="mt-6 rounded-3xl bg-ink p-2.5 shadow-soft sm:mt-10 sm:p-5">
      {/* the little screen above the keys */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-cream/10 bg-black/30 px-3 py-2 sm:gap-3 sm:px-4 sm:py-3">
        <p className="min-w-0 font-mono text-sm text-taupe sm:text-base" aria-hidden>
          <span className="text-tan">~/{current.group}</span> ❯{" "}
          <span key={current.skill} className="text-cream">
            {[...current.skill].map((c, i) => (
              <motion.span key={i} initial={{ display: "none" }} animate={{ display: "inline" }} transition={{ duration: 0.01, delay: i * 0.035 }}>
                {c}
              </motion.span>
            ))}
          </span>
          <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-tan" />
        </p>
        <div className="-mx-1 flex w-[calc(100%+0.5rem)] gap-1 overflow-x-auto px-1 [scrollbar-width:none] sm:mx-0 sm:w-auto sm:flex-wrap sm:gap-1.5 sm:overflow-visible sm:px-0">
          {[{ id: null, label: "All" }, ...skillGroups].map((g) => {
            const on = filter === g.id;
            return (
              <button
                key={g.label}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setFilter(g.id);
                  setActive(Math.max(0, keys.findIndex((k) => k.group === g.id)));
                }}
                className="relative shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold"
              >
                {on && <motion.span layoutId="skill-filter" className="absolute inset-0 rounded-full bg-cream" transition={{ duration: 0.45, ease }} />}
                <span className={`relative transition-colors ${on ? "text-ink" : "text-taupe hover:text-cream"}`}>{g.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <dl className="mt-3 space-y-2.5 sm:mt-5 sm:space-y-4 lg:mt-4 lg:space-y-2.5">
        {skillGroups.map((g, row) => {
          const dim = filter !== null && filter !== g.id;
          return (
            <div key={g.id} className={`grid gap-1.5 transition-opacity sm:gap-2 duration-500 lg:grid-cols-[9rem_1fr] lg:items-center ${dim ? "opacity-25" : ""}`}>
              <dt className="whitespace-nowrap font-script text-lg leading-none text-taupe sm:text-2xl lg:text-xl">{g.label}</dt>
              <dd>
                <ul className="flex flex-wrap gap-x-1.5 gap-y-2 sm:gap-2">
                  {g.skills.map((skill, i) => {
                    const index = keys.findIndex((k) => k.group === g.id && k.skill === skill);
                    const down = index === active;
                    return (
                      <motion.li key={skill} className="flex grow" initial={{ opacity: 0, y: -28, rotate: -8 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 260, damping: 18, delay: row * 0.08 + i * 0.04 }}>
                        <button
                          type="button"
                          onPointerEnter={(e) => {
                            if (e.pointerType !== "mouse") return;
                            setHeld(true);
                            setActive(index);
                          }}
                          onPointerLeave={() => setHeld(false)}
                          onFocus={() => {
                            setHeld(true);
                            setActive(index);
                          }}
                          onBlur={() => setHeld(false)}
                          onClick={() => {
                            setHeld(true);
                            setActive(index);
                          }}
                          className={`w-full cursor-pointer whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-semibold sm:rounded-xl sm:px-3.5 sm:py-2 sm:text-sm lg:py-1.5 transition-all duration-150 ${
                            down ? "translate-y-0.5 bg-tan-deep text-cream shadow-[0_1px_0_0_#4a3524] sm:translate-y-1" : "bg-cream text-ink shadow-[0_3px_0_0_var(--color-taupe)] sm:shadow-[0_5px_0_0_var(--color-taupe)]"
                          }`}
                        >
                          {skill}
                        </button>
                      </motion.li>
                    );
                  })}
                </ul>
              </dd>
            </div>
          );
        })}
      </dl>

      {/* the space bar */}
      <a href="#contact" className="mx-auto mt-4 block max-w-md sm:mt-5 rounded-xl bg-tan py-2 text-center text-sm font-semibold text-white shadow-[0_5px_0_0_var(--color-tan-deep)] transition-all hover:translate-y-1 hover:shadow-[0_1px_0_0_var(--color-tan-deep)]">
        Let&apos;s build something ↵
      </a>
    </div>
  );
}

// [symbol, position, tilt, key face, symbol colour, float delay]
const CAPS = [
  ["</>", "left-0 top-12 size-20", "-rotate-12", "bg-[#4a3326] shadow-[0_8px_0_0_#241a17]", "text-[#f3dcc0]", "0s"],
  ["{ }", "left-24 top-2 size-16", "rotate-6", "bg-[#f3e2d1] shadow-[0_6px_0_0_#d9bfa6]", "text-tan-deep", "-1.4s"],
  ["\u21b5", "right-4 top-16 size-[4.5rem]", "rotate-12", "bg-tan shadow-[0_7px_0_0_#755539]", "text-cream", "-2.8s"],
  [";", "left-28 top-28 size-12", "-rotate-6", "bg-white shadow-[0_5px_0_0_#d9bfa6]", "text-espresso", "-4s"],
] as const;

/** Loose keys that have jumped off the keyboard, floating beside the heading. */
function LooseKeys() {
  return (
    <div aria-hidden className="pointer-events-none absolute right-3 top-36 h-44 w-72 origin-top-right scale-[0.42] sm:scale-[0.6] xl:right-8 xl:top-8 xl:scale-100">
      {/* the path they took up from the board */}
      <svg viewBox="0 0 288 176" className="absolute inset-0 h-full w-full overflow-visible" fill="none" stroke="#c9ab8f" strokeWidth="1.5" strokeLinecap="round">
        <path d="M8 170C30 120 90 190 150 140S210 30 284 40" strokeDasharray="2 9" />
        <path d="M205 22l4-14M218 28l12-9M222 42h14" />
      </svg>
      {CAPS.map(([symbol, place, tilt, face, ink, wait]) => (
        <span key={symbol} className={`absolute animate-float ${place}`} style={{ animationDelay: wait }}>
          <span className={`grid size-full place-items-center rounded-2xl border border-tan/30 font-mono text-xl font-bold ${tilt} ${face} ${ink}`}>{symbol}</span>
        </span>
      ))}
    </div>
  );
}

export function Skills() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="skills" className="relative overflow-hidden bg-[#fdf4eb]">
        <Flourish bars={false} />
        {/* and back out to sand */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-sand" />
        <div className="relative mx-auto max-w-site px-5 py-16 sm:px-8 lg:py-20">
          <LooseKeys />
          {/* the same heading as Work and Services */}
          <Reveal>
            <div className="flex items-center gap-5">
              <p className="inline-flex items-center gap-3 rounded-full border border-taupe/50 bg-[#fdf6ee] px-4 py-1 text-xs font-medium uppercase tracking-wide shadow-soft">
                <Sparkle aria-hidden className="size-3.5 fill-current" />
                Skills
              </p>
              <span aria-hidden className="h-px w-40 bg-taupe/60 sm:w-80" />
            </div>
          </Reveal>
          <h2 className="mt-2 text-[clamp(2rem,min(3.5vw,6.6svh),3.2rem)] font-bold leading-[1.1] tracking-tight text-espresso lg:whitespace-nowrap">
            <RiseWords text={["The", "technology", "behind"]} className="sm:mr-[0.25em] sm:inline-block" />
            <span className="relative inline-block -rotate-2 whitespace-nowrap font-signature text-[1.25em] font-normal leading-[0.9] tracking-normal">
              <span className="px-[0.12em] text-plum">the work.</span>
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
            </span>
          </h2>
          <Keyboard />
        </div>
      </section>
    </MotionConfig>
  );
}
