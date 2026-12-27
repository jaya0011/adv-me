"use client";

import { ArrowRight, Heart, Laptop, Play, Rocket, Sparkle } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import Image from "next/image";
import { Reveal, RiseWords } from "../ui/Reveal";
import { profile, projects } from "@/data/portfolio";

const ease = [0.16, 1, 0.3, 1] as const;

const stats = [
  { value: "3+", label: "Platforms", Icon: Laptop },
  { value: `${projects.length}+`, label: "Projects Built", Icon: Rocket },
  { value: "100%", label: "Passion for Tech", Icon: Heart },
];

/* The floating tiles, cut out of the design mockup: [file, width, height, left, top, box width], the last three in % of the scene. */
const badges = [
  ["python", 97, 97, 4.6, 59.8, 12.5],
  ["react", 92, 87, 11.4, 7.9, 11.9],
  ["code", 113, 113, 63.5, 1.5, 14.6],
  ["wordpress", 108, 110, 79.7, 31.3, 13.9],
  ["php", 90, 87, 78.1, 72.8, 11.6],
] as const;

/** The four layers standing on a podium, with two rings and the tool tiles around them. */
function StackScene() {
  return (
    <div className="@container relative mx-auto aspect-[775/610] w-full max-w-[40rem]">
      {/* viewBox is in the mockup's own pixels, so the shapes line up with the cut-outs */}
      <svg aria-hidden viewBox="975 70 775 610" className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <linearGradient id="ring" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#6b4a8c" />
            <stop offset="0.45" stopColor="#6b4a8c" stopOpacity="0.15" />
            <stop offset="1" stopColor="#6b4a8c" />
          </linearGradient>
        </defs>
        <circle cx="1360" cy="320" r="270" fill="#f3e2d1" opacity="0.75" />
        {/* podium: two shallow discs */}
        <ellipse cx="1335" cy="640" rx="248" ry="52" fill="#e9d3bd" opacity="0.6" />
        <ellipse cx="1335" cy="626" rx="240" ry="50" fill="#f1ddc9" />
        <ellipse cx="1335" cy="615" rx="240" ry="50" fill="#fffaf3" />
        <ellipse cx="1335" cy="610" rx="236" ry="46" fill="#fbf0e4" />
        <ellipse cx="1335" cy="605" rx="140" ry="22" fill="#9b7655" opacity="0.16" />
        <g fill="none" stroke="url(#ring)" strokeWidth="2">
          <ellipse cx="1361" cy="293" rx="388" ry="108" transform="rotate(-9 1361 293)" />
          <ellipse cx="1372" cy="435" rx="362" ry="92" transform="rotate(-14 1372 435)" />
        </g>
      </svg>

      <motion.div
        className="absolute left-[18.2%] top-[8.5%] w-[58.2%]"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.1, ease }}
      >
        <Image src="/about/stack.webp" alt="My stack, top to bottom: interface, API integrations, backend, database" width={451} height={490} unoptimized className="h-auto w-full" />
      </motion.div>

      {badges.map(([name, width, height, left, top, size], i) => (
        <Image key={name} src={`/about/${name}.webp`} alt="" width={width} height={height} unoptimized className="absolute h-auto animate-float drop-shadow-[0_10px_10px_rgba(74,48,32,0.2)]" style={{ left: `${left}%`, top: `${top}%`, width: `${size}%`, animationDelay: `${-i * 1.4}s` }} />
      ))}
      {["left-[1%] top-[26%] w-[4%]", "left-[91%] top-[63%] w-[3%]"].map((place) => (
        <Sparkle key={place} aria-hidden className={`absolute h-auto animate-float fill-ink text-ink ${place}`} />
      ))}
    </div>
  );
}

export function About() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="about" className="relative overflow-hidden bg-[#fdf4eb]">
        {/* corner shape and dot grids */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <svg viewBox="0 0 240 180" className="absolute left-0 top-0 w-40 lg:w-56">
            <path d="M0 0h170C150 70 90 130 0 140Z" fill="#f3e2d1" />
            <path d="M0 165C110 155 170 70 215 0" fill="none" stroke="#d9bfa6" strokeWidth="1.5" />
          </svg>
          {["left-3 top-[24%]", "right-6 top-10", "bottom-[30%] right-4"].map((place) => (
            <span key={place} className={`absolute hidden size-24 bg-[radial-gradient(circle,rgb(155_118_85/0.3)_2px,transparent_2.5px)] bg-[length:1.25rem_1.25rem] lg:block ${place}`} />
          ))}
        </div>

        <div className="relative mx-auto max-w-hero px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
            <div>
              <Reveal>
                <div className="flex items-center gap-5">
                  <p className="inline-flex items-center gap-3 rounded-full border border-taupe/50 bg-[#fdf6ee] px-5 py-2 text-sm font-medium uppercase tracking-wide shadow-soft">
                    <Sparkle aria-hidden className="size-4 fill-current" />
                    About
                  </p>
                  <span aria-hidden className="h-px flex-1 bg-taupe/50 sm:max-w-80" />
                </div>
              </Reveal>
              <h2 className="mt-5 text-[clamp(2.1rem,4.2vw,3.6rem)] font-bold leading-[1.1] tracking-tight text-espresso">
                <RiseWords text={["One", "developer,", "the"]} />
                <span className="block">
                  <span className="relative mr-[0.25em] inline-block font-signature text-[1.3em] font-normal leading-[0.9] tracking-normal text-plum">
                    whole
                    <svg aria-hidden viewBox="0 0 200 20" preserveAspectRatio="none" className="absolute -bottom-[0.08em] left-0 h-[0.16em] w-full">
                      <path d="M3 17C55 8 120 3 197 5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                  </span>
                  stack.
                </span>
              </h2>
              <div className="mt-6 max-w-xl space-y-4 text-base leading-relaxed text-muted">
                {profile.summary.map((p, i) => (
                  // phones drop the last paragraph, which mostly repeats the heading
                  <Reveal key={p} delay={0.1 + i * 0.1} className={i > 2 ? "max-sm:hidden" : undefined}>
                    <p>{p}</p>
                  </Reveal>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                <a href="#contact" className="group flex h-12 items-center gap-3 rounded-full bg-espresso px-7 text-sm font-medium text-cream shadow-[0_16px_30px_-12px_rgba(74,48,32,0.6)] transition hover:-translate-y-0.5">
                  Let&rsquo;s Build Together
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 text-sm font-medium">
                  <span aria-hidden className="grid size-12 place-items-center rounded-full border-[1.5px] border-espresso transition-colors group-hover:bg-[#f1e4d3]">
                    <Play className="size-4" />
                  </span>
                  <span className="border-b border-taupe pb-1">Know More About Me</span>
                </a>
              </div>
            </div>

            <div>
              <StackScene />
              <Reveal>
                <dl className="mx-auto mt-6 grid max-w-md grid-cols-3 sm:max-w-xl sm:grid-cols-[repeat(3,auto)] divide-x divide-taupe/40 rounded-2xl border border-taupe/30 bg-[#fdf8f2]/90 py-3 shadow-soft">
                  {stats.map(({ value, label, Icon }) => (
                    // phone: icon and number side by side, label underneath; wider: icon beside both
                    <div key={label} className="grid grid-cols-[auto_auto] content-center items-center justify-center gap-x-1.5 px-1 sm:gap-x-2 sm:px-2 xl:gap-x-3">
                      <span aria-hidden className="grid size-8 place-items-center rounded-full bg-[#f1e4d3] max-sm:size-7 sm:row-span-2 sm:size-10">
                        <Icon className="size-3.5 sm:size-5" />
                      </span>
                      <dt className="text-[0.95rem] font-bold leading-tight sm:self-end sm:text-xl">{value}</dt>
                      <dd className="whitespace-nowrap text-[0.65rem] leading-tight text-muted max-sm:col-span-2 max-sm:mt-1 max-sm:text-center sm:self-start sm:text-xs">{label}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </div>

      </section>
    </MotionConfig>
  );
}
