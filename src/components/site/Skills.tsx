"use client";

import { MotionConfig, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Reveal, RiseWords } from "../ui/Reveal";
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
    <div ref={ref} className="mt-10 rounded-3xl bg-ink p-3 shadow-soft sm:p-5">
      {/* the little screen above the keys */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-cream/10 bg-black/30 px-4 py-3">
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
        <div className="flex flex-wrap gap-1.5">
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
                className="relative cursor-pointer rounded-full px-3 py-1 text-xs font-semibold"
              >
                {on && <motion.span layoutId="skill-filter" className="absolute inset-0 rounded-full bg-cream" transition={{ duration: 0.45, ease }} />}
                <span className={`relative transition-colors ${on ? "text-ink" : "text-taupe hover:text-cream"}`}>{g.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <dl className="mt-5 space-y-4 lg:mt-4 lg:space-y-2.5">
        {skillGroups.map((g, row) => {
          const dim = filter !== null && filter !== g.id;
          return (
            <div key={g.id} className={`grid gap-2 transition-opacity duration-500 lg:grid-cols-[9rem_1fr] lg:items-center ${dim ? "opacity-25" : ""}`}>
              <dt className="whitespace-nowrap font-script text-2xl leading-none text-taupe lg:text-xl">{g.label}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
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
                          className={`w-full cursor-pointer whitespace-nowrap rounded-xl px-3.5 py-2 text-sm lg:py-1.5 font-semibold transition-all duration-150 ${
                            down ? "translate-y-1 bg-tan-deep text-cream shadow-[0_1px_0_0_#4a3524]" : "bg-cream text-ink shadow-[0_5px_0_0_var(--color-taupe)]"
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
      <a href="#contact" className="mx-auto mt-5 block max-w-md rounded-xl bg-tan py-2 text-center text-sm font-semibold text-white shadow-[0_5px_0_0_var(--color-tan-deep)] transition-all hover:translate-y-1 hover:shadow-[0_1px_0_0_var(--color-tan-deep)]">
        Let&apos;s build something ↵
      </a>
    </div>
  );
}

export function Skills() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="skills">
        <div className="mx-auto max-w-site px-5 py-20 sm:px-8 md:py-28">
          <Reveal>
            <p className="flex items-center gap-3 text-sm uppercase tracking-widest text-tan-deep">
              <span className="h-px w-10 bg-tan" />
              Skills
            </p>
          </Reveal>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl lg:whitespace-nowrap lg:text-[min(3rem,4vw)]">
            <RiseWords text={["The", "technology", "behind"]} className="lg:mr-3 lg:inline-block" />
            <span className="relative mt-1 inline-block font-script text-5xl font-bold tracking-normal text-tan-deep md:text-6xl lg:text-[1.25em]">
              <RiseWords text={["the", <span key="w" className="pr-2">work</span>]} delay={0.2} />
              <svg viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute -bottom-3 left-0 h-4 w-full text-tan" aria-hidden>
                <motion.path d="M4 14 C 70 4, 160 4, 296 9 M40 18 C 120 11, 190 11, 262 15" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.8 }} />
              </svg>
            </span>
          </h2>
          <Keyboard />
        </div>
      </section>
    </MotionConfig>
  );
}
