"use client";

import { ArrowUp, Check, Copy, Send } from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useState } from "react";
import { profile } from "@/data/portfolio";
import { Reveal, RiseWords } from "../ui/Reveal";
import { Logo } from "./Logo";

const ease = [0.16, 1, 0.3, 1] as const;
const TYPES = ["Website", "Web app", "Mobile app", "Online store", "Something else"];
// the focus ring is drawn by the box itself, in place of the page-wide outline
const FIELD = "peer w-full rounded-xl border border-taupe/60 bg-white/60 px-4 pb-2.5 pt-6 text-ink outline-none transition placeholder:text-transparent focus:border-tan-deep focus:bg-white focus:ring-4 focus:ring-tan/15 focus-visible:outline-none";
// sits in the middle of an empty field, then moves up out of the way
const LABEL = "pointer-events-none absolute left-4 top-2 text-xs font-semibold text-tan-deep transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:font-normal peer-placeholder-shown:text-muted peer-focus:top-2 peer-focus:text-xs peer-focus:font-semibold peer-focus:text-tan-deep";

function Plane({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 48" className={className} aria-hidden>
      <path d="M2 22 62 2 40 46 28 30Z" fill="var(--color-cream)" />
      <path d="M28 30 62 2 24 27v17Z" fill="var(--color-taupe)" />
    </svg>
  );
}

/** The enquiry form. Sending opens the visitor's email app with the message filled in. */
function ProjectForm() {
  const [type, setType] = useState(TYPES[0]);
  const [sent, setSent] = useState(false);

  const send = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const company = String(data.get("company") ?? "");
    const subject = `${type} enquiry${name ? ` from ${name}` : ""}`;
    const body = `Hi ${profile.firstName},\n\n${data.get("message")}\n\n${[name, company].filter(Boolean).join("\n")}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-cream text-ink shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)]">
      <motion.span aria-hidden className="absolute inset-x-0 top-0 h-1.5 origin-left bg-gradient-to-r from-tan-deep via-tan to-taupe" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.3, ease }} />

      {/* the form stays mounted while hidden, so nothing typed is lost */}
      <motion.form onSubmit={send} inert={sent} initial={false} animate={sent ? { opacity: 0, y: -24 } : { opacity: 1, y: 0 }} transition={{ duration: 0.4, ease }} className="space-y-5 p-6 sm:p-8">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight">Start a project</h3>
          <p className="mt-1 text-sm text-muted">Share a few details and I&rsquo;ll get back to you by email.</p>
        </div>

        <fieldset>
          <legend className="text-sm font-semibold">What do you need?</legend>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {TYPES.map((t) => (
              <label key={t} className="relative cursor-pointer rounded-full border border-taupe/70 px-4 py-1.5 text-sm font-medium transition hover:border-ink has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-tan/30">
                <input type="radio" name="type" value={t} checked={type === t} onChange={() => setType(t)} className="sr-only" />
                {type === t && <motion.span layoutId="project-type" className="absolute -inset-px rounded-full bg-ink" transition={{ duration: 0.4, ease }} />}
                <span className={`relative transition-colors ${type === t ? "text-cream" : "text-muted"}`}>{t}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="relative block">
            <input name="name" required autoComplete="name" placeholder="Your name" className={FIELD} />
            <span className={LABEL}>Your name</span>
          </label>
          <label className="relative block">
            <input name="company" autoComplete="organization" placeholder="Company (optional)" className={FIELD} />
            <span className={LABEL}>Company (optional)</span>
          </label>
        </div>
        <label className="relative block">
          <textarea name="message" required rows={4} placeholder="Project details" className={`${FIELD} block resize-none`} />
          <span className={LABEL}>Project details</span>
        </label>

        <button type="submit" className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-ink py-3.5 font-semibold text-cream transition hover:bg-tan-deep active:scale-[0.98]">
          Send enquiry
          <Send className="size-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
        </button>
      </motion.form>

      <AnimatePresence>
        {sent && (
          <motion.div role="status" className="absolute inset-0 grid place-content-center justify-items-center px-8 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: 0.2 }}>
            <svg viewBox="0 0 80 80" className="size-20 text-tan-deep" aria-hidden>
              <motion.circle cx="40" cy="40" r="36" fill="none" stroke="currentColor" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, delay: 0.3 }} />
              <motion.path d="M25 41l11 11 20-22" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 0.45, delay: 1 }} />
            </svg>
            <p className="mt-5 text-2xl font-semibold tracking-tight">Your email is ready</p>
            <p className="mt-2 max-w-xs text-muted">Your email app should open with the message filled in. Press send there to reach me.</p>
            <button type="button" onClick={() => setSent(false)} className="mt-6 cursor-pointer rounded-full border border-taupe px-5 py-2 text-sm font-semibold transition hover:bg-ink hover:text-cream">
              Back to the form
            </button>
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
            <ProjectForm />
          </Reveal>
        </div>

        <div className="mx-auto max-w-site border-t border-taupe/30 px-5 sm:px-8">
          <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
            <div className="sm:col-span-2 lg:col-span-1">
              <a href="#top" className="inline-flex items-center gap-3">
                <Logo className="h-12 w-[4.6rem] [&_g]:stroke-cream [&>path]:fill-cream" />
                <span className="font-script text-3xl">{profile.name}</span>
              </a>
              <p className="mt-4 max-w-xs text-sm text-taupe">{profile.title} from Amritsar, building websites, web apps and mobile apps.</p>
            </div>

            <nav aria-label="Footer">
              <p className="text-sm font-semibold uppercase tracking-widest">Explore</p>
              <ul className="mt-4 space-y-2.5 text-taupe">
                {["About", "Work", "Services", "Skills", "Contact"].map((label) => (
                  <li key={label}>
                    <a href={`#${label.toLowerCase()}`} className="transition-colors hover:text-cream">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="text-sm font-semibold uppercase tracking-widest">Connect</p>
              <ul className="mt-4 space-y-2.5 text-taupe">
                {[...socials, { label: "Email", href: `mailto:${profile.email}` }].map((l) => (
                  <li key={l.label}>
                    <a href={l.href} {...(l.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })} className="transition-colors hover:text-cream">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-taupe/30 py-6 text-sm text-taupe max-md:pb-28">
            <p>© {profile.name}. All rights reserved.</p>
            <a href="#top" className="group flex shrink-0 items-center gap-2 hover:text-cream">
              Back to top
              <ArrowUp className="size-4 transition-transform group-hover:-translate-y-1" />
            </a>
          </div>
        </div>
      </footer>
    </MotionConfig>
  );
}
