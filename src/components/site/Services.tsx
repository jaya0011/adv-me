"use client";

import { ArrowUpRight, CodeXml, PenTool, Plug, Rocket, Search, Sparkle, TrendingUp } from "lucide-react";
import { MotionConfig, motion, useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { Reveal, RiseWords } from "../ui/Reveal";
import { process, services } from "@/data/portfolio";

const ease = [0.16, 1, 0.3, 1] as const;
const two = (n: number) => String(n).padStart(2, "0");

/** One card per service: its 3D picture on a soft stage, then what it is and what it's built with. */
function Cards() {
  return (
    <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
      {services.map((s, i) => (
        <motion.li key={s.title} initial="hide" whileInView="show" viewport={{ once: true, margin: "-60px" }}>
          <motion.div className="h-full" variants={{ hide: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0 } }} transition={{ duration: 0.8, delay: (i % 3) * 0.12, ease }}>
            <a href="#contact" className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-taupe/30 bg-[#fffaf5] shadow-soft transition duration-500 hover:-translate-y-1.5 hover:border-tan/50 hover:shadow-[0_28px_40px_-22px_rgba(74,48,32,0.45)]">
              {/* the stage: a sun behind the picture and one thin orbit, as around the stack in About */}
              <div aria-hidden className="relative m-2 overflow-hidden rounded-2xl bg-gradient-to-b from-[#fbefe3] to-[#f5e3d1] px-4 pt-3">
                <span className="absolute left-1/2 top-1/2 size-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f0d9c2] transition-transform duration-700 group-hover:scale-125" />
                <span className="absolute left-1/2 top-1/2 h-16 w-[110%] -translate-x-1/2 -translate-y-1/2 -rotate-12 rounded-[50%] border border-plum/30 transition-transform duration-700 group-hover:rotate-6" />
                <span className="absolute left-4 top-2 font-script text-2xl font-bold text-tan-deep">{two(i + 1)}</span>
                <Sparkle className="absolute right-4 top-4 size-3.5 fill-espresso text-espresso transition-transform duration-700 group-hover:rotate-180" />
                <Image src={`/services/${s.image}.webp`} alt="" width={520} height={460} unoptimized className="relative mx-auto h-auto w-full max-w-[11.5rem] pb-2 drop-shadow-[0_14px_14px_rgba(74,48,32,0.18)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col px-4 pb-4 pt-2">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-bold leading-snug text-espresso">{s.title}</h3>
                  <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full border-[1.5px] border-espresso transition duration-300 group-hover:rotate-45 group-hover:bg-espresso group-hover:text-cream">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
                <p className="mb-3 mt-1 text-sm leading-relaxed text-muted">{s.desc}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5">
                  {s.tags.map((tag) => (
                    <li key={tag} className="rounded-full border border-taupe/40 bg-[#fdf4eb] px-2.5 py-0.5 text-xs font-medium">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </a>
          </motion.div>
        </motion.li>
      ))}
    </ul>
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
                  className={`relative grid size-12 shrink-0 place-items-center rounded-full border-2 ring-4 ring-[#fdf4eb] transition-colors duration-300 ${done ? "border-tan-deep bg-tan-deep text-cream" : "border-taupe bg-[#fdf4eb] text-tan-deep"}`}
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
      <section id="services" className="relative overflow-hidden bg-[#fdf4eb]">
        {/* fades in from the sand of the section above */}
        <div aria-hidden className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-sand to-transparent" />
        {/* corner shape and dot grids, as in About */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <svg viewBox="0 0 240 180" className="absolute right-0 top-0 w-40 -scale-x-100 lg:w-56">
            <path d="M0 0h170C150 70 90 130 0 140Z" fill="#f3e2d1" />
            <path d="M0 165C110 155 170 70 215 0" fill="none" stroke="#d9bfa6" strokeWidth="1.5" />
          </svg>
          {["left-3 top-[18%]", "right-4 top-[45%]", "bottom-24 left-6"].map((place) => (
            <span key={place} className={`absolute hidden size-24 bg-[radial-gradient(circle,rgb(155_118_85/0.3)_2px,transparent_2.5px)] bg-[length:1.25rem_1.25rem] lg:block ${place}`} />
          ))}
        </div>

        <div className="relative mx-auto max-w-site px-5 pb-6 pt-14 sm:px-8 md:pt-16">
          <Reveal>
            <div className="flex items-center gap-5">
              <p className="inline-flex items-center gap-3 rounded-full border border-taupe/50 bg-[#fdf6ee] px-5 py-2 text-sm font-medium uppercase tracking-wide shadow-soft">
                <Sparkle aria-hidden className="size-4 fill-current" />
                Services
              </p>
              <span aria-hidden className="h-px flex-1 bg-taupe/50 sm:max-w-80" />
            </div>
          </Reveal>
          <h2 className="mt-5 text-[clamp(2.1rem,4.2vw,3.6rem)] font-bold leading-[1.1] tracking-tight text-espresso lg:whitespace-nowrap">
            <RiseWords text={["What", "I", "can", "build"]} className="sm:mr-[0.25em] sm:inline-block" />
            <span className="block sm:inline-block">
              for{" "}
              <span className="relative inline-block font-signature text-[1.3em] font-normal leading-[0.9] tracking-normal text-plum">
                you.
                <svg aria-hidden viewBox="0 0 200 20" preserveAspectRatio="none" className="absolute -bottom-[0.08em] left-0 h-[0.16em] w-full">
                  <path d="M3 17C55 8 120 3 197 5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
            </span>
          </h2>
          <Cards />
          <Path />
        </div>
        {/* and back out to sand */}
        <div aria-hidden className="h-24 bg-gradient-to-b from-transparent to-sand" />
      </section>
    </MotionConfig>
  );
}
