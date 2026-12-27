"use client";

import { ArrowRight, CodeXml, PenTool, Plug, Rocket, Search, Sparkle, TrendingUp } from "lucide-react";
import { AnimatePresence, MotionConfig, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Reveal, RiseWords } from "../ui/Reveal";
import { Flourish } from "./Decor";
import { Logo } from "./Logo";
import { ServiceScene } from "./ServiceScenes";
import { process, services } from "@/data/portfolio";

const ease = [0.16, 1, 0.3, 1] as const;
const two = (n: number) => String(n).padStart(2, "0");

// one per service, in the same order

/* ---------- the laptop scene ---------- */

// a real project for each service, in the same order as `services`
const SHOTS = [
  { src: "/work/electricmarshmallow.webp", name: "Electric Marshmallow" },
  { src: "/work/firstrank-home.webp", name: "First Rank" },
  { src: "/work/hrbook-home.webp", name: "Global HRBook" },
  { src: "/work/dhawada.webp", name: "Dhawada Jewellery" },
  { src: "/work/dentistpitampura.webp", name: "Dentist Pitampura" },
  { src: "/work/mendingminds.webp", name: "MendingMinds" },
];

const TOOLS = [
  ["code", "left-[13%] top-[5%] w-[15%]"],
  ["wordpress", "right-[13%] top-[4%] w-[15%]"],
  ["react", "left-[-2%] top-[29%] w-[14%]"],
  ["php", "right-[-1%] top-[31%] w-[12%]"],
] as const;

const fade = { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0, transition: { delay: 0.45, duration: 0 } }, transition: { duration: 0.45 } };

/** A laptop and a phone on a podium, ringed by the tools. The laptop shows real work, the phone the service. */
function LaptopScene({ view }: { view: number }) {
  const shown = view >= 0 ? services[view] : null;
  const shot = view >= 0 ? SHOTS[view] : null;
  return (
    <div className="relative mx-auto aspect-[500/470] w-full max-w-[32rem] xl:max-w-[min(32rem,calc((100svh-22rem)*1.08))]">
      <svg viewBox="0 0 500 470" aria-hidden className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <radialGradient id="glow">
            <stop offset="0" stopColor="#8a68b0" stopOpacity="0.35" />
            <stop offset="1" stopColor="#8a68b0" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f6f0ea" />
            <stop offset="0.55" stopColor="#d9cdc2" />
            <stop offset="1" stopColor="#efe7df" />
          </linearGradient>
          <linearGradient id="night" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4a2f66" />
            <stop offset="0.6" stopColor="#2b1d22" />
            <stop offset="1" stopColor="#1d1613" />
          </linearGradient>
          <linearGradient id="orbit" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#5a3a7a" stopOpacity="0.15" />
            <stop offset="0.5" stopColor="#5a3a7a" />
            <stop offset="1" stopColor="#9b7655" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        <circle cx="265" cy="215" r="195" fill="#f3e2d1" opacity="0.8" />
        <circle cx="265" cy="215" r="225" fill="none" stroke="#c9ab8f" strokeWidth="1.5" strokeDasharray="1 11" strokeLinecap="round" />
        <ellipse cx="270" cy="215" rx="230" ry="160" fill="url(#glow)" />
        {/* podium: two discs with a brass rim */}
        <ellipse cx="270" cy="437" rx="215" ry="32" fill="#d9bfa6" />
        <ellipse cx="270" cy="425" rx="215" ry="32" fill="#fbf0e4" />
        <ellipse cx="270" cy="411" rx="168" ry="23" fill="#c9a98a" />
        <ellipse cx="270" cy="402" rx="168" ry="23" fill="#fffaf3" />
        <ellipse cx="295" cy="399" rx="130" ry="13" fill="#4a3020" opacity="0.16" />
        {/* the far half of the orbit passes behind the laptop */}
        <path d="M28 276C66 200 434 220 484 306" fill="none" stroke="#5a3a7a" strokeOpacity="0.3" strokeWidth="2" />

        <g className="animate-float">
          {/* lid: aluminium edge, thin black bezel, then the screen */}
          <rect x="68" y="118" width="364" height="240" rx="18" fill="url(#metal)" />
          <rect x="71" y="121" width="358" height="236" rx="15" fill="#161110" />
          <rect x="80" y="131" width="340" height="214" rx="4" fill="url(#night)" />
          <AnimatePresence initial={false}>
            <motion.g key={view} {...fade}>
              {shot ? (
                <>
                  <rect x="80" y="131" width="340" height="214" fill="#1d1613" />
                  <image href={shot.src} x="80" y="131" width="340" height="214" preserveAspectRatio="xMidYMin slice" />
                </>
              ) : (
                <>
                  <rect x="80" y="131" width="340" height="214" rx="4" fill="url(#night)" />
                  <foreignObject x="192" y="168" width="116" height="90">
                    <Logo className="h-full w-full brightness-0 invert" />
                  </foreignObject>
                  <text x="250" y="300" textAnchor="middle" fill="#f8f5ef" fontSize="30" className="font-signature">
                    Jaya Arora
                  </text>
                </>
              )}
            </motion.g>
          </AnimatePresence>
          {/* camera notch and a soft reflection */}
          <path d="M224 130h52v5a5 5 0 0 1-5 5h-42a5 5 0 0 1-5-5Z" fill="#161110" />
          <circle cx="250" cy="134" r="2" fill="#5d5049" />
          <path d="M80 131H212L112 345H80Z" fill="#fff" opacity="0.06" />
          {/* base: the deck's front lip, with the thumb notch */}
          <path d="M30 357H470V362C470 370 458 375 444 376H56C42 375 30 370 30 362Z" fill="url(#metal)" />
          <path d="M30 364C34 372 44 375 56 376H444C456 375 466 372 470 364C455 368 440 369 420 369H80C60 369 45 368 30 364Z" fill="#a9978a" />
          <path d="M212 357H288C286 363 282 365 274 365H226C218 365 214 363 212 357Z" fill="#bfafa1" />
          <rect x="30" y="356" width="440" height="1.5" fill="#fff" opacity="0.7" />
        </g>

        {/* and the near half passes in front */}
        <path d="M484 306C516 408 60 402 28 276" fill="none" stroke="url(#orbit)" strokeWidth="2.5" strokeLinecap="round" />

        {/* the phone, standing in front on the right */}
        <ellipse cx="432" cy="424" rx="46" ry="8" fill="#4a3020" opacity="0.2" />
        <g transform="rotate(7 430 340)">
          <rect x="390" y="262" width="84" height="164" rx="17" fill="url(#metal)" />
          <rect x="393" y="265" width="78" height="158" rx="14" fill="#1d1613" />
          <rect x="397" y="269" width="70" height="150" rx="11" fill="#fdf4eb" />
          <rect x="420" y="274" width="24" height="7" rx="3.5" fill="#1d1613" />
          <AnimatePresence initial={false}>
            <motion.g key={view} {...fade}>
              {shown ? (
                <image href={`/services/${shown.image}.webp`} x="399" y="300" width="66" height="60" />
              ) : (
                <path d="M432 309l5 17 17 5-17 5-5 17-5-17-17-5 17-5z" fill="#5a3a7a" />
              )}
            </motion.g>
          </AnimatePresence>
          <rect x="407" y="372" width="50" height="6" rx="3" fill="#241a17" />
          <rect x="414" y="383" width="36" height="5" rx="2.5" fill="#b9a995" />
          <rect x="408" y="396" width="48" height="13" rx="6.5" fill="#5a3a7a" />
        </g>
      </svg>

      {/* the flowers from the Hero's desk */}
      <Image src="/hero/vase.webp" alt="" width={142} height={282} unoptimized className="absolute bottom-[8%] left-0 h-auto w-[16%]" />
      {TOOLS.map(([name, place], i) => (
        <Image key={name} src={`/about/${name}.webp`} alt="" width={110} height={110} unoptimized className={`absolute h-auto animate-float drop-shadow-[0_12px_12px_rgba(74,48,32,0.28)] ${place}`} style={{ animationDelay: `${-i * 1.4}s` }} />
      ))}
      {/* what is on the screen right now */}
      <p className="absolute bottom-[-1%] left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-taupe/40 bg-[#fffaf5] px-4 py-1.5 text-xs font-semibold shadow-soft">
        <span aria-hidden className="size-2 rounded-full bg-plum" />
        {shot ? `From my work: ${shot.name}` : "Jaya Arora · Full-Stack Developer"}
      </p>
      <Sparkle aria-hidden className="absolute right-[4%] top-[18%] size-5 animate-float fill-espresso text-espresso" />
      <Sparkle aria-hidden className="absolute left-[2%] top-[22%] size-3.5 animate-float fill-espresso text-espresso [animation-delay:-2s]" />
    </div>
  );
}

/* ---------- the section's first screen ---------- */

/** Three short pen strokes, either side of the button. */
function Flicks({ flip }: { flip?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 40 40" className={`size-10 text-plum ${flip ? "-scale-x-100" : ""}`}>
      <path d="M32 12L14 4M30 21H6M32 30L18 38" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

function Showcase() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: 0.3 });
  const reduced = useReducedMotion();
  // -1 is the monogram, 0 and up are the services
  const [view, setView] = useState(-1);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (!visible || held || reduced) return;
    const timer = setInterval(() => setView((v) => (v + 2 > services.length ? -1 : v + 1)), 2800);
    return () => clearInterval(timer);
  }, [visible, held, reduced]);

  const hold = (i: number) => {
    setView(i);
    setHeld(true);
  };

  return (
    <div ref={ref}>
      {/* the same heading as Work, so the two sections read as a pair */}
      <Reveal>
        <div className="flex items-center gap-5">
          <p className="inline-flex items-center gap-3 rounded-full border border-taupe/50 bg-[#fdf6ee] px-4 py-1 text-xs font-medium uppercase tracking-wide shadow-soft">
            <Sparkle aria-hidden className="size-3.5 fill-current" />
            Services
          </p>
          <span aria-hidden className="h-px w-40 bg-taupe/60 sm:w-80" />
        </div>
      </Reveal>
      <h2 className="mt-2 text-[clamp(2rem,min(3.5vw,6.6svh),3.2rem)] font-bold leading-[1.1] tracking-tight text-espresso lg:whitespace-nowrap">
        <RiseWords text={["Crafting", "digital", "solutions", "for", "a"]} className="sm:mr-[0.25em] sm:inline-block" />
        <span className="relative inline-block -rotate-2 whitespace-nowrap font-signature text-[1.25em] font-normal leading-[0.9] tracking-normal">
          <span className="px-[0.12em] text-plum">smarter tomorrow.</span>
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

      <div className="mt-8 grid items-center gap-8 lg:mt-[clamp(1.5rem,4.2svh,3.5rem)] xl:grid-cols-[1fr_1.55fr] xl:gap-10">
        <LaptopScene view={view} />

        <div>
          <p className="mb-4 text-sm text-muted sm:text-base lg:mb-6">
            From ideas to innovation — explore our key services designed to help you grow.
          </p>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 lg:gap-5 lg:grid-cols-3" onPointerLeave={() => setHeld(false)} onBlur={() => setHeld(false)}>
            {services.map((item, i) => {
              return (
                <motion.li key={item.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: (i % 3) * 0.1, ease }}>
                  <a
                    href="#contact"
                    onPointerEnter={(e) => e.pointerType === "mouse" && hold(i)}
                    onFocus={() => hold(i)}
                    className="group relative flex h-full flex-col max-sm:aspect-square rounded-2xl sm:min-h-48 sm:rounded-3xl border border-taupe/25 bg-[#fffaf5] p-3 shadow-soft transition duration-300 hover:-translate-y-1 sm:p-4 lg:min-h-0"
                  >
                    <div className="flex items-center gap-3 max-sm:flex-col max-sm:items-start max-sm:gap-1.5">
                      <span className="block size-10 max-sm:size-9 shrink-0 overflow-hidden rounded-xl sm:size-12 sm:rounded-2xl bg-[#f6e9dc]">
                        <ServiceScene index={i} />
                      </span>
                      <h3 className="min-w-0 flex-1 text-[0.95rem] font-bold leading-snug text-espresso max-sm:flex-none max-sm:text-sm max-sm:leading-tight">{item.title}</h3>
                    </div>
                    <ArrowRight aria-hidden className="absolute right-3 top-3 size-4 text-taupe transition duration-300 group-hover:translate-x-0.5" />
                    <p className="mb-2 mt-1.5 line-clamp-3 max-sm:mb-0 max-sm:mt-1 max-sm:text-[0.72rem] sm:mb-2.5 sm:mt-2 text-[0.8rem] leading-snug text-muted">{item.desc}</p>
                    {/* one row of tags; any that don't fit are hidden. Phones have no room for them in the square card */}
                    <ul className="mt-auto flex max-sm:hidden h-[1.35rem] shrink-0 flex-wrap gap-1 overflow-hidden">
                      {item.tags.map((tag) => (
                        <li key={tag} className="rounded-full border border-taupe/40 px-2 text-[0.7rem] font-medium leading-5 text-tan-deep">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </a>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-center gap-5 lg:mt-[clamp(1.5rem,4.2svh,3.5rem)]">
        <span aria-hidden className="hidden h-px w-52 bg-taupe/60 sm:block" />
        <Flicks />
        <a href="#contact" className="group flex h-12 shrink-0 items-center gap-3 whitespace-nowrap rounded-full bg-espresso px-8 text-sm font-medium text-cream shadow-[0_16px_30px_-12px_rgba(74,48,32,0.6)] transition hover:-translate-y-0.5">
          Start a project
          <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
        </a>
        <Flicks flip />
        <span aria-hidden className="hidden h-px w-52 bg-taupe/60 sm:block" />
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
    <div ref={ref} className="mt-16 lg:mt-20">
      {/* the same heading as Services and Work */}
      <Reveal>
        <div className="flex items-center gap-5">
          <p className="inline-flex items-center gap-3 rounded-full border border-taupe/50 bg-[#fdf6ee] px-4 py-1 text-xs font-medium uppercase tracking-wide shadow-soft">
            <Sparkle aria-hidden className="size-3.5 fill-current" />
            Process
          </p>
          <span aria-hidden className="h-px w-40 bg-taupe/60 sm:w-80" />
        </div>
      </Reveal>
      <h3 className="mt-2 text-[clamp(2rem,min(3.5vw,6.6svh),3.2rem)] font-bold leading-[1.1] tracking-tight text-espresso lg:whitespace-nowrap">
        <RiseWords text={["How", "a", "project"]} className="sm:mr-[0.25em] sm:inline-block" />
        <span className="relative inline-block -rotate-2 whitespace-nowrap font-signature text-[1.25em] font-normal leading-[0.9] tracking-normal">
          <span className="px-[0.12em] text-plum">comes to life.</span>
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
      </h3>
      <div className="relative mt-8">
        {/* the line runs from the first marker to the last: down on phones, across on desktop */}
        <div aria-hidden className="absolute bottom-10 left-5 top-5 w-0.5 -translate-x-1/2 bg-taupe/40 lg:bottom-auto lg:top-6 lg:left-[calc((100%-5rem)/12)] lg:right-[calc((100%-5rem)/12)] lg:h-0.5 lg:w-auto lg:translate-x-0">
          <motion.span className="block size-full origin-top bg-gradient-to-b from-tan to-espresso lg:hidden" style={{ scaleY: scrollYProgress }} />
          <motion.span className="hidden size-full origin-left bg-gradient-to-r from-tan to-espresso lg:block" style={{ scaleX: scrollYProgress }} />
        </div>
        <ol className="grid gap-2.5 lg:grid-cols-6 lg:gap-4">
          {process.map((p, i) => {
            const done = i <= reached;
            const current = i === reached;
            const Icon = stepIcons[i] ?? Rocket;
            // the card's surface, its decoration, and the little pointer that joins it to its marker
            const card = current
              ? "border-2 border-tan-deep bg-white shadow-[0_18px_34px_-14px_rgba(117,85,57,0.55)] lg:-translate-y-1.5"
              : done
                ? "border-tan/40 bg-white shadow-[0_12px_28px_-14px_rgba(117,85,57,0.4)] hover:-translate-y-1"
                : "border-dashed border-tan/50 bg-white/80";
            const notch = current ? "border-tan-deep bg-white" : done ? "border-tan/40 bg-white" : "border-tan/50 bg-white";
            return (
              <li key={p.step} className="relative flex gap-3 lg:flex-col lg:items-center lg:gap-5">
                <motion.span
                  aria-hidden
                  className={`relative grid size-10 shrink-0 place-items-center rounded-full ring-4 lg:size-12 transition-colors duration-300 ${current ? "bg-espresso text-cream ring-tan/30" : done ? "bg-gradient-to-br from-tan to-tan-deep text-cream ring-[#fdf4eb]" : "border-2 border-dashed border-taupe bg-[#fdf4eb] text-tan-deep ring-[#fdf4eb]"}`}
                  animate={{ scale: current ? 1.15 : 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                >
                  <Icon className="size-4 lg:size-5" />
                </motion.span>
                <div className={`relative w-full flex-1 rounded-2xl border transition duration-300 hover:shadow-soft lg:text-center ${card}`}>
                  <span aria-hidden className={`absolute -left-1.5 top-3.5 size-3 rotate-45 border-b border-l lg:-top-1.5 lg:left-[calc(50%-0.375rem)] lg:border-b-0 lg:border-t ${notch}`} />
                  {/* a small background design, clipped to the card: a corner curve, dots and the step's icon */}
                  <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
                    <span className="absolute -right-6 -top-6 size-12 rounded-full lg:size-16 bg-[#f8ecdf]" />
                    <span className="absolute -right-9 -top-9 size-20 rounded-full lg:size-24 border border-tan/20" />
                    <span className="absolute bottom-2.5 left-3 hidden h-4 w-10 lg:block bg-[radial-gradient(circle,var(--color-taupe)_1px,transparent_1.5px)] bg-[length:8px_8px]" />
                    <Icon strokeWidth={1.5} className="absolute -bottom-2 -right-1 size-10 -rotate-12 lg:size-12 text-tan/20" />
                  </div>
                  <div className="relative px-3 py-2.5 lg:pb-8 lg:pt-4">
                    <p className="absolute right-3 top-2.5 font-script text-base font-bold leading-none text-tan-deep lg:static lg:text-xl">Step {two(i + 1)}</p>
                    <p className="text-base font-extrabold leading-snug text-espresso lg:mt-1.5 lg:text-lg">{p.step}</p>
                    <p className="mt-0.5 text-[0.8rem] font-medium leading-snug text-espresso/85 lg:mt-1 lg:text-sm">{p.desc}</p>
                  </div>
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
      <section id="services" className="relative overflow-hidden bg-[#fdf4eb] lg:scroll-mt-[-4rem]">
        {/* corner sweeps; faded at both ends so no edge shows while scrolling */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-screen [mask-image:linear-gradient(transparent,black_14%,black_80%,transparent)]">
          <svg viewBox="0 0 320 260" className="absolute left-0 top-0 w-52 lg:w-72">
            <path d="M0 0h260C230 60 150 70 100 130S60 230 0 240Z" fill="#f5e6d7" />
            <path d="M0 0h150C120 50 60 60 40 100S20 150 0 160Z" fill="#efdccb" />
          </svg>
          <svg viewBox="0 0 320 260" className="absolute right-0 top-0 w-52 -scale-x-100 lg:w-72">
            <path d="M0 0h260C230 60 150 70 100 130S60 230 0 240Z" fill="#f5e6d7" />
            <path d="M0 265C90 250 130 170 170 120S260 50 320 40" fill="none" stroke="#e3ccb6" strokeWidth="1.5" />
          </svg>
        </div>

        {/* behind the process timeline */}
        <Flourish flip className="inset-x-0 bottom-0 h-[34rem]" />

        <div className="relative mx-auto max-w-[80rem] px-5 py-16 sm:px-8 lg:py-20">
          <Showcase />
          <Path />
        </div>
      </section>
    </MotionConfig>
  );
}
