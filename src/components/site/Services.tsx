"use client";

import { AppWindow, ArrowUpRight, BriefcaseBusiness, Cable, Database, Layers, Newspaper, Puzzle, ShoppingBag, Smartphone, SplitSquareHorizontal, Wrench, type LucideIcon } from "lucide-react";
import { AnimatePresence, MotionConfig, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { Reveal, RiseWords } from "../ui/Reveal";
import { process, services } from "@/data/portfolio";

const ICONS: Record<string, LucideIcon> = { AppWindow, BriefcaseBusiness, Cable, Database, Layers, Newspaper, Puzzle, ShoppingBag, Smartphone, SplitSquareHorizontal, Wrench };
const ease = [0.16, 1, 0.3, 1] as const;
const two = (n: number) => String(n).padStart(2, "0");

/** Pick a service from the list; the card shows it. It steps through them by itself until touched. */
function Showcase() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { margin: "-120px" });
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const auto = visible && !held && !reduced;
  const s = services[active];
  const Icon = ICONS[s.icon] ?? Layers;

  return (
    <div
      ref={ref}
      className="mt-12 grid items-start gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <ul className="order-2 flex flex-wrap gap-2 lg:order-1 lg:block">
        {services.map((item, i) => {
          const on = i === active;
          return (
            <motion.li key={item.title} initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.05, ease }}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setActive(i);
                  setHeld(true);
                }}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                onFocus={() => setActive(i)}
                className="group relative flex w-full cursor-pointer items-center gap-4 rounded-full border border-taupe/60 px-4 py-2 text-left lg:rounded-xl lg:border-transparent lg:py-1.5"
              >
                {on && <motion.span layoutId="service-highlight" className="absolute inset-0 rounded-full bg-sand lg:rounded-xl" transition={{ duration: 0.45, ease }} />}
                <span aria-hidden className={`relative hidden w-7 font-script text-2xl lg:block ${on ? "text-tan-deep" : "text-taupe"}`}>
                  {two(i + 1)}
                </span>
                <span className={`relative text-sm font-semibold transition-all duration-300 lg:text-lg ${on ? "text-ink lg:translate-x-1" : "text-muted"}`}>{item.title}</span>
                <span className="sr-only">: {item.desc}</span>
                <ArrowUpRight aria-hidden className={`relative ml-auto hidden size-5 text-tan-deep transition duration-300 lg:block ${on ? "opacity-100" : "-translate-x-2 translate-y-2 opacity-0"}`} />
                {on && auto && (
                  // the bar is the timer: when it finishes, move to the next service
                  <motion.span
                    key={active}
                    aria-hidden
                    className="absolute bottom-0 left-4 right-4 h-0.5 origin-left rounded-full bg-tan"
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

      <div className="relative order-1 min-h-[24rem] overflow-hidden rounded-3xl bg-ink text-cream shadow-soft lg:sticky lg:top-28 lg:order-2 lg:min-h-[31.5rem]">
        {/* drafting-paper grid */}
        <div aria-hidden className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(var(--color-cream)_1px,transparent_1px),linear-gradient(90deg,var(--color-cream)_1px,transparent_1px)] [background-size:32px_32px]" />

        <div aria-hidden className="absolute left-1/2 top-[36%] -translate-x-1/2 -translate-y-1/2">
          {[
            { size: "size-44 lg:size-60", spin: 24, dot: "bg-tan" },
            { size: "size-64 lg:size-88", spin: -38, dot: "bg-taupe" },
          ].map((ring) => (
            <motion.span
              key={ring.spin}
              className={`absolute left-0 top-0 rounded-full border border-dashed border-taupe/30 ${ring.size}`}
              style={{ x: "-50%", y: "-50%" }}
              animate={reduced ? undefined : { rotate: ring.spin > 0 ? 360 : -360 }}
              transition={{ duration: Math.abs(ring.spin), ease: "linear", repeat: Infinity }}
            >
              <span className={`absolute -top-1.5 left-1/2 size-3 rounded-full ${ring.dot}`} />
            </motion.span>
          ))}
        </div>

        <span aria-hidden className="absolute right-6 top-4 font-script text-6xl text-taupe/40">
          {two(active + 1)}
        </span>

        <AnimatePresence mode="wait">
          <motion.div key={s.title} className="absolute inset-0 flex flex-col p-7 lg:p-10" initial="hide" animate="show" exit="exit">
            <div className="grid flex-1 place-items-center">
              <motion.span
                className="grid size-28 place-items-center rounded-3xl bg-cream text-tan-deep shadow-[10px_10px_0_0_var(--color-tan)] lg:size-36"
                variants={{ hide: { scale: 0.4, rotate: -30, opacity: 0 }, show: { scale: 1, rotate: -6, opacity: 1 }, exit: { scale: 0.7, rotate: 20, opacity: 0 } }}
                transition={{ type: "spring", stiffness: 260, damping: 20, opacity: { duration: 0.2 } }}
              >
                <Icon className="size-12 lg:size-16" strokeWidth={1.4} />
              </motion.span>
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
        <div aria-hidden className="absolute bottom-5 left-5 top-5 w-0.5 bg-taupe/40 lg:bottom-auto lg:right-[calc((100%-6.25rem)/6-1.25rem)] lg:h-0.5 lg:w-auto">
          <motion.span className="block size-full origin-top bg-tan-deep lg:hidden" style={{ scaleY: scrollYProgress }} />
          <motion.span className="hidden size-full origin-left bg-tan-deep lg:block" style={{ scaleX: scrollYProgress }} />
        </div>
        <ol className="grid gap-6 lg:grid-cols-6 lg:gap-5">
          {process.map((p, i) => {
            const done = i <= reached;
            return (
              <li key={p.step} className="relative flex gap-4 lg:block">
                <motion.span
                  className={`relative grid size-10 shrink-0 place-items-center rounded-full border-2 text-sm font-semibold transition-colors duration-300 ${done ? "border-tan-deep bg-tan-deep text-cream" : "border-taupe bg-cream text-muted"}`}
                  animate={{ scale: i === reached ? 1.2 : 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                >
                  {i + 1}
                </motion.span>
                <div className={`transition-opacity duration-300 lg:mt-4 ${done ? "opacity-100" : "opacity-70"}`}>
                  <p className="font-semibold">{p.step}</p>
                  <p className="text-sm text-muted">{p.desc}</p>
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
        <div className="mx-auto max-w-site px-5 py-20 sm:px-8 md:py-28">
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
