"use client";

import { AppWindow, ArrowUpRight, Cable, CodeXml, Database, Layers, Newspaper, PenTool, Plug, Puzzle, Rocket, Search, ShoppingBag, Smartphone, SquareSplitHorizontal, TrendingUp, Wrench, type LucideIcon } from "lucide-react";
import { AnimatePresence, MotionConfig, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { Reveal, RiseWords } from "../ui/Reveal";
import { ServiceArt } from "./ServiceArt";
import { process, services } from "@/data/portfolio";

const ease = [0.16, 1, 0.3, 1] as const;
const two = (n: number) => String(n).padStart(2, "0");
const icons: Record<string, LucideIcon> = { AppWindow, Cable, Database, Layers, Newspaper, Puzzle, ShoppingBag, Smartphone, SplitSquareHorizontal: SquareSplitHorizontal, Wrench };

/** Pick a service from the list; the card shows it. It steps through them by itself until touched. */
function Showcase() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { margin: "-120px" });
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const auto = visible && !held && !reduced;
  const s = services[active];

  return (
    <div
      ref={ref}
      className="mt-10 grid gap-5 lg:grid-cols-[1.1fr_1fr] lg:gap-6"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <ul className="order-2 grid grid-cols-2 gap-2 sm:gap-3 lg:order-1 lg:auto-rows-fr">
        {services.map((item, i) => {
          const on = i === active;
          const Icon = icons[item.icon] ?? Layers;
          return (
            // an odd one out at the end takes the whole row, so the grid stays a neat block
            <motion.li key={item.title} className="last:odd:col-span-2" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.04, ease }}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setActive(i);
                  setHeld(true);
                }}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                onFocus={() => setActive(i)}
                className={`relative flex size-full cursor-pointer items-center gap-3 overflow-hidden rounded-2xl border px-3 py-3 max-[359px]:flex-col max-[359px]:items-start max-[359px]:gap-2 text-left transition duration-300 sm:px-4 ${on ? "border-tan bg-sand shadow-soft" : "border-taupe/40 hover:border-tan/70"}`}
              >
                <span aria-hidden className={`grid size-9 shrink-0 place-items-center rounded-xl transition-colors duration-300 sm:size-10 ${on ? "bg-tan-deep text-cream" : "bg-sand text-tan-deep"}`}>
                  <Icon className="size-5" />
                </span>
                <span className={`min-w-0 text-sm font-semibold leading-snug sm:text-base ${on ? "text-ink" : "text-muted"}`}>{item.title}</span>
                <span className="sr-only">: {item.desc}</span>
                <ArrowUpRight aria-hidden className={`ml-auto hidden size-4 shrink-0 text-tan-deep transition-opacity duration-300 sm:block ${on ? "opacity-100" : "opacity-0"}`} />
                {on && auto && (
                  // the bar is the timer: when it finishes, move to the next service
                  <motion.span
                    key={active}
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-tan-deep"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 3.5, ease: "linear" }}
                    onAnimationComplete={() => setActive((a) => (a + 1) % services.length)}
                  />
                )}
              </button>
            </motion.li>
          );
        })}
      </ul>

      <div className="relative order-1 min-h-[24rem] overflow-hidden rounded-3xl bg-ink text-cream shadow-soft lg:order-2 lg:min-h-[31.5rem]">
        {/* drafting-paper grid */}
        <div aria-hidden className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(var(--color-cream)_1px,transparent_1px),linear-gradient(90deg,var(--color-cream)_1px,transparent_1px)] [background-size:32px_32px]" />

        <div aria-hidden className="absolute left-1/2 top-[34%] size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-tan/25 blur-3xl" />

        <span aria-hidden className="absolute right-6 top-4 font-script text-6xl text-taupe/40">
          {two(active + 1)}
        </span>

        <AnimatePresence mode="wait">
          <motion.div key={s.title} className="absolute inset-0 flex flex-col p-7 lg:p-10" initial="hide" animate="show" exit="exit">
            <div className="min-h-0 flex-1 pb-4 pt-2">
              <ServiceArt name={s.icon} />
            </div>
            <motion.div variants={{ hide: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -10 } }} transition={{ duration: 0.3, ease }}>
              <h3 className="text-2xl font-semibold tracking-tight lg:text-3xl">{s.title}</h3>
              <p className="mt-2 max-w-md text-sand/80 lg:text-lg">{s.desc}</p>
              <a href="#contact" className="group mt-5 inline-flex items-center gap-2 rounded-full bg-cream px-5 py-2 text-sm font-semibold text-ink transition hover:bg-sand">
                Start a project
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

// one per step in `process`, in the same order
const stepIcons = [Search, PenTool, CodeXml, Plug, Rocket, TrendingUp];

/** A path from idea to launch that fills as the page scrolls past it. */
function Path() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "end 60%"] });
  const [reached, setReached] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setReached(Math.floor(v * (process.length - 1) + 0.05)));

  return (
    <div ref={ref} className="mt-24">
      <Reveal>
        <h3 className="font-script text-4xl font-bold text-tan-deep">How a project runs</h3>
      </Reveal>
      <div className="relative mt-8">
        {/* the line runs from the first marker to the last: down on phones, across on desktop */}
        <div aria-hidden className="absolute bottom-12 left-6 top-6 w-0.5 -translate-x-1/2 bg-taupe/40 lg:bottom-auto lg:left-[calc((100%-5rem)/12)] lg:right-[calc((100%-5rem)/12)] lg:h-0.5 lg:w-auto lg:translate-x-0">
          <motion.span className="block size-full origin-top bg-tan-deep lg:hidden" style={{ scaleY: scrollYProgress }} />
          <motion.span className="hidden size-full origin-left bg-tan-deep lg:block" style={{ scaleX: scrollYProgress }} />
        </div>
        <ol className="grid gap-4 lg:grid-cols-6">
          {process.map((p, i) => {
            const done = i <= reached;
            const current = i === reached;
            const Icon = stepIcons[i] ?? Rocket;
            return (
              <li key={p.step} className="relative flex gap-4 lg:flex-col lg:items-center lg:gap-5">
                <motion.span
                  aria-hidden
                  className={`relative grid size-12 shrink-0 place-items-center rounded-full border-2 ring-4 ring-cream transition-colors duration-300 ${done ? "border-tan-deep bg-tan-deep text-cream" : "border-taupe bg-cream text-tan-deep"}`}
                  animate={{ scale: current ? 1.15 : 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                >
                  <Icon className="size-5" />
                </motion.span>
                <div className={`w-full flex-1 rounded-2xl border p-4 transition duration-300 lg:text-center ${current ? "border-ink bg-ink text-cream shadow-soft lg:-translate-y-1" : done ? "border-tan/50 bg-sand" : "border-taupe/40"}`}>
                  <p className={`font-script text-xl leading-none ${current ? "text-taupe" : "text-tan-deep"}`}>Step {two(i + 1)}</p>
                  <p className="mt-2 font-semibold">{p.step}</p>
                  <p className={`mt-1 text-sm ${current ? "text-sand/80" : "text-muted"}`}>{p.desc}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

export function Services() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="services" className="bg-cream">
        <div className="mx-auto max-w-site px-5 pb-20 pt-10 sm:px-8">
          <Reveal>
            <p className="flex items-center gap-3 text-sm uppercase tracking-widest text-tan-deep">
              <span className="h-px w-10 bg-tan" />
              Services
            </p>
          </Reveal>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl lg:whitespace-nowrap lg:text-[min(3rem,4vw)]">
            <RiseWords text={["Services", "that", "take", "you", "from"]} className="lg:mr-3 lg:inline-block" />
            <span className="relative mt-1 inline-block font-script text-5xl font-bold tracking-normal text-tan-deep md:text-6xl lg:text-[1.25em]">
              <RiseWords text={["idea", "to", <span key="l" className="pr-2">launch</span>]} delay={0.3} />
              <svg viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute -bottom-3 left-0 h-4 w-full text-tan" aria-hidden>
                <motion.path d="M4 14 C 70 4, 160 4, 296 9 M40 18 C 120 11, 190 11, 262 15" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.9 }} />
              </svg>
            </span>
          </h2>
          <Showcase />
          <Path />
        </div>
      </section>
    </MotionConfig>
  );
}
