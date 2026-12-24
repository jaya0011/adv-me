"use client";

import { ArrowDown, ArrowUpRight, Gamepad2 } from "lucide-react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";
import { HELLO, HELLO_STROKE } from "@/lib/pencil";

const WORDS = ["web apps", "mobile apps", "ecommerce stores", "SaaS platforms", "WordPress plugins", "HR systems", "APIs"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // the title hangs in space, then the camera flies straight through it
  const scale = useTransform(scrollYProgress, [0, 0.9], [1, 1.9]);
  const opacity = useTransform(scrollYProgress, [0.25, 0.8], [1, 0]);
  const blur = useTransform(scrollYProgress, [0.3, 0.85], ["blur(0px)", "blur(14px)"]);
  const actions = useTransform(scrollYProgress, [0.05, 0.4], [1, 0]);

  return (
    <section ref={ref} id="top" data-chapter="top" className="relative h-[230vh]">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        <div className="pointer-events-none flex items-start justify-between px-5 pt-20 font-mono text-[10px] uppercase leading-relaxed tracking-[0.24em] text-muted sm:px-8 lg:px-10">
          <p className="rise">
            Full-stack developer
            <br />
            Freelance · {profile.location.split(",")[0]}, IN
          </p>
          <p className="rise hidden text-right sm:block">
            31.6340° N · 74.8723° E
            <br />
            Web · iOS · Android
          </p>
        </div>

        <motion.div style={{ scale, opacity, filter: blur }} className="relative flex min-h-0 flex-1 flex-col items-center justify-center gap-4 px-5 text-center lg:flex-row-reverse lg:gap-[clamp(3rem,7vw,8rem)] lg:text-left">
          <span aria-hidden className="absolute left-1/2 top-1/2 h-[70%] w-[min(92vw,70rem)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--bg)_72%,transparent),transparent)]" />
          {/* an arch on wide screens, a round avatar on narrow ones */}
          <div className="rise relative shrink-0" style={{ ["--d" as string]: 200 }}>
            <span aria-hidden className="absolute inset-0 hidden translate-x-4 translate-y-4 rounded-t-full border border-accent/40 lg:block" />
            <div className="relative h-32 w-32 overflow-hidden rounded-full border border-line bg-gradient-to-b from-[color-mix(in_oklab,var(--accent-2)_22%,var(--bg))] to-[color-mix(in_oklab,var(--accent)_34%,var(--bg))] shadow-[0_30px_60px_-30px_var(--accent)] sm:h-40 sm:w-40 lg:h-[min(56svh,34rem)] lg:w-auto lg:rounded-b-none lg:rounded-t-full lg:[aspect-ratio:3/4]">
              <Image src="/jaya-arora-cutout.webp" alt={`Portrait of ${profile.name}`} fill preload sizes="(min-width: 1024px) 26rem, 10rem" className="object-cover object-top" />
            </div>
          </div>
          <div className="relative flex flex-col items-center lg:items-start">
            <svg id="hero-hello" viewBox="0 0 440 180" className="relative w-24 overflow-visible text-accent sm:w-36" fill="none" aria-hidden>
              <path d={HELLO} stroke="currentColor" strokeWidth={HELLO_STROKE} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <h1 aria-label={profile.name} className="poster relative mt-1 whitespace-nowrap text-[clamp(3.2rem,12vw,6rem)] tracking-[-0.055em] lg:text-[clamp(5rem,min(10vw,19svh),11rem)]">
              {[profile.firstName, profile.lastName].map((word, w) => (
                <span key={word} aria-hidden className="mr-[0.22em] inline-block overflow-hidden pb-[0.12em] align-bottom last:mr-0 lg:mr-0 lg:block">
                  {Array.from(word).map((ch, i) => (
                    <span key={i} className="rise inline-block" style={{ ["--d" as string]: 120 + (w * profile.firstName.length + i) * 45, ["--from" as string]: "108%" }}>
                      {ch}
                    </span>
                  ))}
                </span>
              ))}
            </h1>
            <p className="rise relative mt-2 text-[clamp(1.25rem,2.4vw,2.2rem)] tracking-[-0.02em]" style={{ ["--d" as string]: 300 }}>
              <span className="text-fg/85">I build</span> <RoleTicker />
            </p>
          </div>
        </motion.div>

        <motion.div style={{ opacity: actions }} className="flex flex-col items-center gap-5 pb-16 md:pb-14">
          <div className="rise flex flex-wrap justify-center gap-3" style={{ ["--d" as string]: 460 }}>
            <a href="#work" className="btn group">
              See the work
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a href="#arcade" className="btn btn-line group">
              <Gamepad2 className="h-4 w-4 text-accent transition-transform group-hover:rotate-12" />
              Play the arcade
            </a>
          </div>
          <p className="eyebrow flex items-center gap-2">
            <ArrowDown className="h-3 w-3 animate-bounce" /> Scroll to begin
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function RoleTicker() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setI((n) => (n + 1) % WORDS.length), 2400);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className="inline-grid min-w-[9ch] text-left align-bottom">
      <AnimatePresence initial={false}>
        <motion.span
          key={WORDS[i]}
          className="mark col-start-1 row-start-1 whitespace-nowrap pr-1"
          initial={{ y: "45%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-45%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.45 }}
        >
          {WORDS[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
