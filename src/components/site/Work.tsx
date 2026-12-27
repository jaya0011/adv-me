"use client";

import { ArrowLeft, ArrowRight, Pause, Play, Sparkle } from "lucide-react";
import Image from "next/image";
import { motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { Reveal, RiseWords } from "../ui/Reveal";
import { projects } from "@/data/portfolio";

const SPEED = 45; // auto-scroll, px per second

type Project = (typeof projects)[number];

function Card({ p, index, copy }: { p: Project; index: number; copy: boolean }) {
  const host = p.url ? new URL(p.url).hostname : p.name;
  return (
    <li className="group w-[calc(100vw-2.5rem)] shrink-0 snap-start sm:w-[min(82vw,34rem)]">
      <div className="overflow-hidden rounded-2xl border border-taupe/60 bg-cream transition duration-500 group-hover:-translate-y-2 group-hover:shadow-soft">
        <div className="flex items-center gap-1.5 border-b border-taupe/50 px-4 py-2" aria-hidden>
          <span className="size-2.5 rounded-full bg-taupe" />
          <span className="size-2.5 rounded-full bg-taupe/70" />
          <span className="size-2.5 rounded-full bg-taupe/40" />
          <span className="ml-3 truncate rounded-full bg-sand px-3 py-0.5 text-xs text-muted">{host}</span>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden bg-ink lg:aspect-auto lg:h-[clamp(11rem,40svh,22rem)]">
          {p.shot ? (
            <Image src={p.shot} alt={`Screenshot of ${p.name}`} fill sizes="(min-width: 768px) 34rem, 92vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
          ) : (
            <div className="grid h-full place-items-center px-6 text-center">
              <span aria-hidden className="absolute -right-10 -top-10 size-48 rounded-full border border-tan/40 transition-transform duration-700 group-hover:scale-150" />
              <span aria-hidden className="absolute -bottom-16 -left-12 size-56 rounded-full border border-tan/30 transition-transform duration-700 group-hover:scale-125" />
              <span className="font-script text-5xl text-sand">{p.name}</span>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 flex gap-4">
        <span aria-hidden className="font-script text-4xl font-bold leading-none text-plum">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-widest text-plum">{p.type}</p>
          <h3 className="mt-1 text-xl font-bold tracking-tight text-espresso sm:text-2xl">
            {p.url ? (
              <a href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={copy ? -1 : undefined} className="transition-colors hover:text-plum">
                {p.name} <span className="inline-block transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
              </a>
            ) : (
              p.name
            )}
          </h3>
          <p className="mt-1 line-clamp-2 leading-relaxed text-muted">{p.tagline}</p>
          {p.tech.length > 0 && (
            // one row only, so every card stays the same height
            <ul className="mt-3 flex h-6 flex-wrap gap-1.5 overflow-hidden">
              {p.tech.slice(0, 5).map((tech) => (
                <li key={tech} className="rounded-full border border-taupe/50 bg-[#fffaf5] px-2.5 py-0.5 text-xs font-medium">
                  {tech}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </li>
  );
}

export function Work() {
  const viewport = useRef<HTMLDivElement>(null);
  const position = useRef(0);
  const holdUntil = useRef(0);
  const waited = useRef(0);
  const inView = useInView(viewport);
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [current, setCurrent] = useState(0);
  const progress = useMotionValue(0);

  // distance from a card to its copy: after this far the row looks the same again
  const loopWidth = () => {
    const cards = viewport.current!.querySelectorAll<HTMLElement>("li");
    return cards[projects.length].offsetLeft - cards[0].offsetLeft;
  };

  useAnimationFrame((_, delta) => {
    const el = viewport.current;
    if (!el || !inView || !playing || hovered || focused || reduced || performance.now() < holdUntil.current) return;
    // phones show one card at a time, so move a whole card after a short pause
    if (window.matchMedia("(max-width: 639px)").matches) {
      waited.current += Math.min(delta, 50);
      if (waited.current > 2000) {
        waited.current = 0;
        step(1);
      }
      return;
    }
    // scrollLeft is rounded by the browser, so keep the exact position here
    if (Math.abs(el.scrollLeft - position.current) > 2) position.current = el.scrollLeft;
    position.current = (position.current + (SPEED * Math.min(delta, 50)) / 1000) % loopWidth();
    el.scrollLeft = position.current;
  });

  const onScroll = () => {
    const width = loopWidth();
    const done = (viewport.current!.scrollLeft % width) / width;
    progress.set(done);
    setCurrent(Math.round(done * projects.length) % projects.length);
  };

  // wait a moment before moving again after the visitor scrolls or clicks
  const hold = () => {
    holdUntil.current = performance.now() + 1500;
  };

  const step = (direction: 1 | -1) => {
    const el = viewport.current!;
    const width = loopWidth();
    const card = width / projects.length;
    // jump to the identical spot in the other copy so there is always room to move
    if (direction < 0 && el.scrollLeft < card) el.scrollLeft += width;
    if (direction > 0 && el.scrollLeft >= width) el.scrollLeft -= width;
    hold();
    el.scrollBy({ left: direction * card, behavior: reduced ? "instant" : "smooth" });
  };

  const button = "group/btn grid size-8 cursor-pointer place-items-center rounded-full text-ink transition-colors hover:bg-sand active:bg-taupe/50";

  return (
    <section id="work" className="overflow-clip py-20 md:py-28">
      <div className="relative mx-auto max-w-hero">
        <div className="mx-auto flex max-w-site flex-wrap items-end justify-between gap-6 px-5 sm:px-8">
          <div>
            <Reveal>
              <div className="flex items-center gap-5">
                <p className="inline-flex items-center gap-3 rounded-full border border-taupe/50 bg-[#fdf6ee] px-5 py-2 text-sm font-medium uppercase tracking-wide shadow-soft">
                  <Sparkle aria-hidden className="size-4 fill-current" />
                  Work
                </p>
                <span aria-hidden className="h-px w-40 bg-taupe/60 sm:w-80" />
              </div>
            </Reveal>
            <h2 className="mt-5 text-[clamp(2.1rem,4.2vw,3.4rem)] font-bold leading-[1.1] tracking-tight text-espresso lg:whitespace-nowrap">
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
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">Websites, online stores, web apps and mobile platforms I&rsquo;ve helped build.</p>
            </Reveal>
          </div>
          <div className="ml-auto flex items-center gap-0.5 rounded-full border border-taupe/60 bg-cream p-1 shadow-soft lg:absolute lg:bottom-0 lg:right-8">
            <button type="button" aria-label="Previous project" onClick={() => step(-1)} className={button}>
              <ArrowLeft className="size-4 transition-transform duration-300 group-hover/btn:-translate-x-1" />
            </button>
              <button type="button" aria-label={playing ? "Pause auto-scroll" : "Start auto-scroll"} onClick={() => setPlaying((v) => !v)} className="relative grid size-10 cursor-pointer place-items-center rounded-full transition-transform active:scale-95 motion-reduce:hidden">
                {/* the ring fills as the gallery travels through one loop */}
                <svg viewBox="0 0 56 56" className="absolute inset-0 -rotate-90" aria-hidden>
                  <circle cx="28" cy="28" r="26" fill="none" strokeWidth="2.5" className="stroke-taupe/40" />
                  <motion.circle cx="28" cy="28" r="26" fill="none" strokeWidth="2.5" strokeLinecap="round" className="stroke-tan-deep" style={{ pathLength: progress }} />
                </svg>
                <span className="grid size-8 place-items-center rounded-full bg-ink text-cream">
                  {playing ? <Pause className="size-3 fill-current" /> : <Play className="size-3 translate-x-px fill-current" />}
                </span>
              </button>
            <button type="button" aria-label="Next project" onClick={() => step(1)} className={button}>
              <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
            </button>
          </div>
        </div>
      </div>

      <Reveal delay={0.15} className="mt-12">
        <div
          ref={viewport}
          onScroll={onScroll}
          onWheel={hold}
          onTouchStart={hold}
          onTouchMove={hold}
          onTouchEnd={hold}
          onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
          onBlur={() => setFocused(false)}
          className="overflow-x-auto py-3 [scrollbar-width:none] max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-pl-5 max-sm:pl-5"
        >
          {/* a second, inert copy of the cards makes the loop seamless */}
          <div className="flex w-max">
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex gap-5 pr-5 sm:gap-8 sm:pr-8" aria-hidden={copy === 1 || undefined}>
                {projects.map((p, i) => (
                  <Card key={p.id} p={p} index={i} copy={copy === 1} />
                ))}
              </ul>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="mx-auto mt-8 flex max-w-site items-center gap-4 px-5 text-sm text-muted sm:px-8">
        <span className="tabular-nums">
          {String(current + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </span>
        <span className="h-0.5 flex-1 overflow-hidden rounded-full bg-taupe/40">
          <motion.span className="block h-full origin-left bg-tan-deep" style={{ scaleX: progress }} />
        </span>
      </div>
    </section>
  );
}
