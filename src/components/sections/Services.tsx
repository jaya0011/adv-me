"use client";

import { ArrowUpRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { services } from "@/data/portfolio";
import { scrollToY } from "@/lib/scroll";
import { ICONS } from "../ui/icons";
import { Eyebrow } from "../ui/Reveal";

/** how much scrolling each step takes, in screen heights */
const STEP = 32;
const EASE = [0.16, 1, 0.3, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

/** A stepper through every service: the section stays put while scrolling walks it along. */
export function Services() {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const total = services.length;
  useMotionValueEvent(scrollYProgress, "change", (p) => setActive(Math.min(total - 1, Math.floor(p * total))));

  /** Buttons move the page, so the scroll position and the step can never disagree. */
  const go = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const index = Math.max(0, Math.min(total - 1, i));
    const top = el.getBoundingClientRect().top + window.scrollY;
    scrollToY(top + ((index + 0.5) / total) * (el.offsetHeight - window.innerHeight));
  };
  const service = services[active];
  const Icon = ICONS[service.icon];

  return (
    <section ref={ref} id="services" data-chapter="services" className="relative z-20 border-y border-line bg-bg-2 text-fg" style={{ height: `${100 + total * STEP}svh` }}>
      <div className="sticky top-0 mx-auto flex h-[100svh] max-w-site flex-col px-5 pb-6 pt-20 sm:px-8 lg:px-10">
        <div className="grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Eyebrow numeral="V">Services</Eyebrow>
            <h2 className="poster mt-3 text-[clamp(1.8rem,min(4.5vw,7svh),4.2rem)]">
              What I can <span className="mark">build for you.</span>
            </h2>
          </div>
          <p className="hidden max-w-xl leading-relaxed text-muted lg:block [@media(max-height:700px)]:!hidden">
            For businesses, startups and individuals: one developer who can take your project from the first call to launch day and keep it running afterwards.
          </p>
        </div>

        <div className="mt-6 flex min-h-0 flex-1 flex-col gap-4 lg:grid lg:grid-cols-[22rem_1fr] lg:grid-rows-1 lg:gap-10">
          {/* the steps: a column beside the panel, a wrapping row on small screens */}
          <ol className="flex flex-wrap gap-2 lg:min-h-0 lg:flex-col lg:flex-nowrap lg:gap-0">
            {services.map((s, i) => {
              const on = i === active;
              const done = i < active;
              return (
                <li key={s.title} className={`relative ${i < total - 1 ? "lg:flex-1" : ""}`}>
                  {i < total - 1 && (
                    <span aria-hidden className="absolute left-[0.85rem] top-7 hidden h-[calc(100%-1.75rem)] w-px bg-line lg:block">
                      <motion.span className="block h-full w-full origin-top bg-accent" initial={false} animate={{ scaleY: done ? 1 : 0 }} transition={{ duration: 0.5, ease: EASE }} />
                    </span>
                  )}
                  <button onClick={() => go(i)} aria-current={on ? "step" : undefined} className="group flex items-center gap-3 text-left">
                    <span className={`relative grid h-7 w-7 shrink-0 place-items-center rounded-full border font-mono text-[11px] transition-colors duration-300 ${on ? "border-accent bg-accent text-on-accent" : done ? "border-accent text-accent" : "border-line text-muted group-hover:border-accent group-hover:text-accent"}`}>
                      {on && <span aria-hidden className="animate-pulse-ring absolute inset-0 rounded-full text-accent" />}
                      {done ? <Check aria-hidden className="h-3.5 w-3.5" /> : pad(i + 1)}
                    </span>
                    <span className={`sr-only text-[0.95rem] transition-[color,transform] duration-300 lg:not-sr-only ${on ? "translate-x-1 font-medium text-fg" : "text-muted group-hover:text-fg"}`}>{s.title}</span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-3xl border border-line bg-bg">
            <span aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent)_16%,transparent),transparent)]" />

            <div className="relative grid min-h-0 flex-1 items-center gap-6 p-6 sm:p-8 md:grid-cols-[1.1fr_1fr]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={service.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35, ease: EASE }}>
                  <p className="font-mono text-xs tracking-[0.18em] text-accent">
                    {pad(active + 1)} / {pad(total)}
                  </p>
                  <h3 className="poster mt-4 text-[clamp(2rem,3.6vw,3.4rem)]">{service.title}</h3>
                  <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">{service.desc}</p>
                  <a href="#contact" className="btn group mt-6">
                    Start a project
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </motion.div>
              </AnimatePresence>

              {/* the emblem: slow orbits around the current service's icon */}
              <div aria-hidden className="relative mx-auto hidden aspect-square w-full max-w-72 place-items-center md:grid">
                {[
                  ["inset-0", "36s", "normal"],
                  ["inset-[14%]", "24s", "reverse"],
                  ["inset-[28%]", "16s", "normal"],
                ].map(([inset, duration, direction]) => (
                  <span key={inset} className={`absolute rounded-full border border-dashed border-accent/30 ${inset}`} style={{ animation: `spin ${duration} linear infinite ${direction}` }}>
                    <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-accent" />
                  </span>
                ))}
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={service.title}
                    className="col-start-1 row-start-1 grid h-24 w-24 place-items-center rounded-3xl bg-accent text-on-accent shadow-[0_24px_50px_-20px_var(--accent)]"
                    initial={{ opacity: 0, scale: 0.5, rotate: -25 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.5, rotate: 25 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  >
                    {Icon && <Icon className="h-10 w-10" strokeWidth={1.4} />}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <div className="relative flex items-center gap-4 border-t border-line px-6 py-3 sm:px-8">
              <span className="h-1 flex-1 overflow-hidden rounded-full bg-surface-2">
                <motion.span className="block h-full origin-left bg-accent" style={{ scaleX: scrollYProgress }} />
              </span>
              <button onClick={() => go(active - 1)} aria-label="Previous service" className="grid h-9 w-9 place-items-center rounded-full border border-line transition-colors hover:border-accent hover:text-accent">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button onClick={() => go(active + 1)} aria-label="Next service" className="grid h-9 w-9 place-items-center rounded-full border border-line transition-colors hover:border-accent hover:text-accent">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
