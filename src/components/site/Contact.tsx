"use client";

import { ArrowUp, Check, Copy, Send } from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useRef, useState } from "react";
import { profile } from "@/data/portfolio";
import { Reveal, RiseWords } from "../ui/Reveal";
import { Logo } from "./Logo";

const ease = [0.16, 1, 0.3, 1] as const;
const STARTERS = ["a website", "a web app", "a mobile app", "an online store"];
// the red-and-blue airmail edge, redrawn in the site's browns
const AIRMAIL = "bg-[repeating-linear-gradient(135deg,var(--color-tan)_0_14px,var(--color-cream)_14px_22px,var(--color-taupe)_22px_36px,var(--color-cream)_36px_44px)]";

function Plane({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 48" className={className} aria-hidden>
      <path d="M2 22 62 2 40 46 28 30Z" fill="var(--color-cream)" />
      <path d="M28 30 62 2 24 27v17Z" fill="var(--color-taupe)" />
    </svg>
  );
}

/** A letter to write. Sending opens the visitor's email app, and the letter leaves as a paper plane. */
function Letter() {
  const message = useRef<HTMLTextAreaElement>(null);
  const [sent, setSent] = useState(false);

  const send = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const subject = `Project enquiry${name ? ` from ${name}` : ""}`;
    const body = `Hi ${profile.firstName},\n\n${data.get("message")}\n\n${name}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const start = (idea: string) => {
    const field = message.current!;
    field.value = `I'd like to build ${idea}. `;
    field.focus();
  };

  return (
    <div className="relative">
      {/* the form stays mounted while hidden, so nothing typed is lost */}
      <motion.div
        inert={sent}
        initial={false}
        animate={sent ? { scale: 0.05, rotate: -18, x: 60, y: -40, opacity: 0 } : { scale: 1, rotate: 1, x: 0, y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease }}
        className={`rounded-2xl p-2.5 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] ${AIRMAIL}`}
      >
        <form onSubmit={send} className="rounded-lg bg-cream p-6 text-ink sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <p className="font-script text-4xl font-bold text-tan-deep">Dear {profile.firstName},</p>
            {/* stamp and postmark */}
            <div className="relative shrink-0" aria-hidden>
              <motion.div whileHover={{ rotate: -6, scale: 1.08 }} className="rotate-6 border-4 border-dotted border-taupe bg-sand p-2">
                <Logo className="h-10 w-16" />
              </motion.div>
              <svg viewBox="0 0 90 50" className="absolute -left-14 top-5 w-24 text-tan-deep/60">
                {["M2 12q11-8 22 0t22 0t22 0", "M2 24q11-8 22 0t22 0t22 0", "M2 36q11-8 22 0t22 0t22 0"].map((d, i) => (
                  <motion.path key={d} d={d} fill="none" stroke="currentColor" strokeWidth="1.5" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.5 + i * 0.12 }} />
                ))}
              </svg>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="text-sm text-muted">I want to build</span>
            {STARTERS.map((s) => (
              <button key={s} type="button" onClick={() => start(s)} className="cursor-pointer rounded-full border border-taupe px-3 py-1 text-sm font-medium transition hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-cream">
                {s}
              </button>
            ))}
          </div>

          {/* ruled paper: the lines repeat at the line height and scroll with the text */}
          <textarea
            ref={message}
            name="message"
            required
            rows={5}
            aria-label="Tell me about your project"
            placeholder="Tell me about your project…"
            className="mt-4 block w-full resize-none bg-[repeating-linear-gradient(transparent_0_2.25rem,var(--color-taupe)_2.25rem_calc(2.25rem+1px),transparent_calc(2.25rem+1px)_2.375rem)] bg-local text-lg leading-[2.375rem] outline-none placeholder:text-muted/70"
          />

          <div className="mt-6 flex flex-wrap items-end justify-between gap-5">
            <label className="min-w-40 flex-1">
              <span className="font-script text-2xl text-tan-deep">Yours truly,</span>
              <input name="name" autoComplete="name" placeholder="Your name" className="block w-full border-b-2 border-dashed border-taupe bg-transparent py-1 font-script text-2xl outline-none placeholder:text-muted/60 focus:border-ink" />
            </label>
            <button type="submit" className="group flex cursor-pointer items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-cream transition hover:bg-tan-deep active:scale-95">
              Send letter
              <Send className="size-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </button>
          </div>
        </form>
      </motion.div>

      <AnimatePresence>
        {sent && (
          <motion.div className="absolute inset-0 grid place-items-center text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div
              className="pointer-events-none absolute left-1/2 top-1/2 -ml-12 -mt-9"
              initial={{ x: 0, y: 0, rotate: 0, scale: 0.4, opacity: 0 }}
              animate={{ x: [0, -90, 60, 420], y: [0, 40, -110, -320], rotate: [0, -20, -8, 4], scale: [0.4, 1.4, 1.2, 0.5], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2.2, delay: 0.35, times: [0, 0.3, 0.6, 1], ease: "easeInOut" }}
            >
              <Plane className="w-24" />
            </motion.div>
            <motion.div role="status" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8, duration: 0.7, ease }}>
              <p className="font-script text-5xl font-bold text-taupe">Almost there!</p>
              <p className="mx-auto mt-3 max-w-xs text-sand/80">Your email app should open with the letter written. Press send there to reach me.</p>
              <button type="button" onClick={() => setSent(false)} className="mt-6 cursor-pointer rounded-full border border-taupe px-5 py-2 text-sm font-semibold transition hover:bg-cream hover:text-ink">
                Back to the letter
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const socials = [
    { label: "GitHub", href: profile.github },
    { label: "LinkedIn", href: profile.linkedin },
    { label: "Instagram", href: profile.instagram },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <footer id="contact" className="overflow-clip bg-ink text-cream">
        <div className="mx-auto grid max-w-site items-center gap-14 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
              <RiseWords text={["Got", "an", "idea?"]} />
              <span className="relative mt-2 inline-block font-script text-5xl font-bold tracking-normal text-taupe md:text-7xl">
                <RiseWords text={["Let’s", "build", <span key="i" className="pr-2">it.</span>]} delay={0.25} />
                <svg viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute -bottom-3 left-0 h-4 w-full text-tan" aria-hidden>
                  <motion.path d="M4 14 C 70 4, 160 4, 296 9 M40 18 C 120 11, 190 11, 262 15" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.9 }} />
                </svg>
              </span>
            </h2>

            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a href={`mailto:${profile.email}`} className="break-all text-xl underline decoration-tan underline-offset-8 hover:text-taupe">
                  {profile.email}
                </a>
                <button type="button" onClick={copy} aria-label="Copy email address" className="grid size-9 cursor-pointer place-items-center rounded-full border border-taupe/40 transition hover:bg-cream hover:text-ink">
                  {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                </button>
                <span role="status" className="text-sm text-taupe">{copied ? "Copied" : ""}</span>
              </div>
              <p className="mt-3 text-taupe">{profile.location}</p>
              <ul className="mt-8 flex flex-wrap gap-3">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="block rounded-full border border-taupe/40 px-4 py-2 text-sm font-semibold transition hover:-translate-y-1 hover:bg-cream hover:text-ink">
                      {s.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* a small plane drifting on its flight path */}
            <div aria-hidden className="relative mt-10 hidden h-20 max-w-sm lg:block">
              <svg viewBox="0 0 320 80" className="absolute inset-0 size-full text-taupe/40">
                <path d="M4 66C60 10 110 90 170 50S230 14 262 26" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="3 8" strokeLinecap="round" />
              </svg>
              <Plane className="absolute right-4 top-0 w-12 animate-float" />
            </div>
          </div>

          <Reveal delay={0.15}>
            <Letter />
          </Reveal>
        </div>

        <div className="mx-auto flex max-w-site items-center justify-between border-t border-taupe/30 px-5 py-6 text-sm text-taupe sm:px-8">
          <p>© {profile.name}</p>
          <a href="#top" className="group flex items-center gap-2 hover:text-cream">
            Back to top
            <ArrowUp className="size-4 transition-transform group-hover:-translate-y-1" />
          </a>
        </div>
      </footer>
    </MotionConfig>
  );
}
