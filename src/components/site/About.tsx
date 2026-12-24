"use client";

import { MotionConfig, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Reveal, RiseWords } from "../ui/Reveal";
import { education, profile } from "@/data/portfolio";

const ease = [0.16, 1, 0.3, 1] as const;

// Top to bottom, the order they are stacked on screen.
const layers = [
  { name: "Interface", desc: "Responsive screens for websites, web apps, Android and iOS.", top: "#f8f5ef", left: "#ede6da", right: "#d9cfbf", text: "#29231e" },
  { name: "API integrations", desc: "Connecting your product to the services it depends on.", top: "#d6c9b6", left: "#b9a995", right: "#a6957f", text: "#29231e" },
  { name: "Backend", desc: "Server logic, business workflows and custom PHP plugins.", top: "#b39172", left: "#9b7655", right: "#846245", text: "#ffffff" },
  { name: "Database", desc: "Data that is well structured, safe and quick to reach.", top: "#4a4038", left: "#29231e", right: "#1b1714", text: "#f8f5ef" },
];

const builds = ["Websites", "Web apps", "Android", "iOS", "WordPress", "Ecommerce", "PHP plugins", "Custom tools"];

/** Isometric slabs. The layers above the selected one lift away to reveal it. */
function StackDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });
  const visible = useInView(ref);
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (!visible || held || reduced) return;
    const id = setInterval(() => setActive((a) => (a + 1) % layers.length), 2600);
    return () => clearInterval(id);
  }, [visible, held, reduced]);

  return (
    <div ref={ref} onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      <svg viewBox="0 0 400 420" className="mx-auto w-full max-w-sm overflow-visible" aria-hidden>
        <motion.ellipse cx="200" cy="398" rx="150" ry="18" fill="#29231e" initial={{ opacity: 0 }} animate={{ opacity: inView ? 0.08 : 0 }} transition={{ duration: 1.2 }} />
        {/* painted bottom-up so upper slabs overlap lower ones */}
        {layers
          .map((l, i) => ({ ...l, i }))
          .reverse()
          .map((l) => {
            const y = 130 + l.i * 58;
            const on = l.i === active;
            return (
              <motion.g
                key={l.name}
                initial={{ opacity: 0, y: -90 }}
                animate={inView ? { opacity: 1, y: l.i < active ? -36 : 0 } : undefined}
                transition={{ type: "spring", stiffness: 140, damping: 18, opacity: { duration: 0.4 } }}
                onPointerEnter={() => setActive(l.i)}
                onClick={() => setActive(l.i)}
                className="cursor-pointer"
              >
                <path d={`M50 ${y} L200 ${y + 75} V${y + 97} L50 ${y + 22} Z`} fill={l.left} />
                <path d={`M350 ${y} L200 ${y + 75} V${y + 97} L350 ${y + 22} Z`} fill={l.right} />
                <path d={`M200 ${y - 75} L350 ${y} L200 ${y + 75} L50 ${y} Z`} fill={l.top} stroke={on ? "#755539" : "#b9a995"} strokeWidth={on ? 2.5 : 1} />
                <motion.path
                  d={`M200 ${y - 45} L290 ${y} L200 ${y + 45} L110 ${y} Z`}
                  fill="none"
                  stroke={l.text}
                  strokeDasharray="5 7"
                  animate={{ opacity: on ? 0.7 : 0, strokeDashoffset: on && !reduced ? -48 : 0 }}
                  transition={{ opacity: { duration: 0.3 }, strokeDashoffset: { duration: 2.6, ease: "linear" } }}
                />
                <text transform={`translate(62 ${y + 22}) skewY(26.565)`} fill={l.text} className="text-[13px] font-semibold uppercase tracking-wider">
                  {l.name}
                </text>
              </motion.g>
            );
          })}
      </svg>

      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {layers.map((l, i) => (
          <button
            key={l.name}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            onPointerEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            className="relative rounded-full border border-taupe px-4 py-1.5 text-sm font-medium"
          >
            {i === active && <motion.span layoutId="about-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ duration: 0.45, ease }} />}
            <span className={`relative transition-colors ${i === active ? "text-cream" : "text-muted"}`}>{l.name}</span>
          </button>
        ))}
      </div>
      <motion.p key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease }} className="mx-auto mt-4 min-h-12 max-w-xs text-center text-muted">
        {layers[active].desc}
      </motion.p>
    </div>
  );
}

function Journey() {
  // oldest first, so the line reads left to right
  const steps = [...education].reverse();
  return (
    <div className="relative mt-20">
      <p className="font-script text-2xl text-tan-deep">the journey so far</p>
      <div className="relative mt-5">
        <motion.span
          aria-hidden
          className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-tan md:left-0 md:top-[7px] md:h-px md:w-full md:origin-left"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1.4, ease }}
        />
        <ol className="grid gap-6 md:grid-cols-2 md:gap-8">
          {steps.map((e, i) => (
            <li key={e.degree} className="relative pl-9 md:pl-0 md:pt-9">
              <motion.span
                aria-hidden
                className="absolute left-0 top-1 grid size-[15px] place-items-center md:top-0"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", delay: 0.3 + i * 0.5 }}
              >
                {e.current && <span className="absolute inset-0 animate-ping rounded-full bg-tan opacity-60" />}
                <span className={`size-full rounded-full border-2 border-tan-deep ${e.current ? "bg-tan-deep" : "bg-cream"}`} />
              </motion.span>
              <Reveal delay={0.3 + i * 0.25}>
                <div className="rounded-2xl border border-taupe/60 bg-white/60 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-soft">
                  <p className="text-xs uppercase tracking-widest text-tan-deep">{e.status}</p>
                  <p className="mt-2 text-lg font-semibold">{e.degree}</p>
                  <p className="text-muted">{e.school}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export function About() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="about" className="overflow-hidden bg-cream">
        <div className="mx-auto max-w-site px-5 py-20 sm:px-8 md:py-28">
          <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <Reveal>
                <p className="text-sm uppercase tracking-widest text-tan-deep">About</p>
              </Reveal>
              <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-6xl">
                <RiseWords text={["One", "developer,", "the"]} />
                <span className="relative inline-block">
                  <RiseWords text={["whole", "stack."]} delay={0.18} />
                  <svg viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute -bottom-3 left-0 h-4 w-full text-tan" aria-hidden>
                    <motion.path
                      d="M4 14 C 70 4, 160 4, 296 9 M40 18 C 120 11, 190 11, 262 15"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.8, ease }}
                    />
                  </svg>
                </span>
              </h2>
              <div className="mt-10 space-y-5 text-lg leading-relaxed text-muted">
                {profile.summary.map((p, i) => (
                  <Reveal key={p} delay={0.15 + i * 0.12}>
                    <p>{p}</p>
                  </Reveal>
                ))}
              </div>
            </div>
            <StackDiagram />
          </div>

          <Journey />
        </div>

        {/* two copies of the list so the loop has no seam */}
        <div className="border-y border-taupe/60 py-4" aria-hidden>
          <div className="flex w-max animate-marquee">
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex">
                {[...builds, ...builds].map((b, i) => (
                  <li key={i} className="flex items-center gap-8 pr-8 text-xl font-semibold tracking-tight text-tan-deep">
                    {b}
                    <span className="text-taupe">✦</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
