"use client";

import { AppWindow, ArrowRight, ArrowUp, ArrowUpRight, Check, Copy, Globe, Mail, MapPin, Shapes, ShoppingBag, Smartphone, Sparkle } from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useState } from "react";
import { profile } from "@/data/portfolio";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "../ui/icons";
import { Reveal, RiseWords } from "../ui/Reveal";
import { Flourish } from "./Decor";
import { Logo } from "./Logo";

const ease = [0.16, 1, 0.3, 1] as const;
const TYPES = [
  { label: "Website", icon: Globe },
  { label: "Web app", icon: AppWindow },
  { label: "Mobile app", icon: Smartphone },
  { label: "Online store", icon: ShoppingBag },
  { label: "Something else", icon: Shapes },
];
const BUDGETS = ["< ₹10k", "₹10k – ₹25k", "₹25k – ₹50k", "> ₹50k"];
// the box draws the focus ring, around its label and input together
const FIELD = "block cursor-text rounded-xl border border-taupe/50 bg-cream px-4 py-2.5 transition focus-within:border-tan-deep focus-within:bg-white focus-within:ring-4 focus-within:ring-tan/15";
const LABEL = "block text-xs font-medium text-muted";
const INPUT = "mt-0.5 w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted/60 focus-visible:outline-none";

/** The enquiry form. Sending opens the visitor's email app with the message filled in. */
function ProjectForm() {
  const [type, setType] = useState(TYPES[0].label);
  const [budget, setBudget] = useState(BUDGETS[1]);
  const [sent, setSent] = useState(false);

  const send = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const phone = String(data.get("phone") ?? "");
    const email = String(data.get("email") ?? "");
    const subject = `${type} enquiry${name ? ` from ${name}` : ""}`;
    const body = `Hi ${profile.firstName},\n\n${data.get("message")}\n\nBudget: ${budget}\n\n${[name, email, phone].filter(Boolean).join("\n")}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-taupe/30 bg-white text-ink shadow-[0_30px_60px_-30px_rgb(74_48_32/0.45)]">
      {/* the form stays mounted while hidden, so nothing typed is lost */}
      <motion.form onSubmit={send} inert={sent} initial={false} animate={sent ? { opacity: 0, y: -24 } : { opacity: 1, y: 0 }} transition={{ duration: 0.4, ease }} className="space-y-3.5 p-5 sm:p-8">
        <fieldset>
          <legend className="text-sm font-medium text-muted">What do you need?</legend>
          <div className="mt-2.5 grid grid-cols-3 gap-2.5 sm:grid-cols-5">
            {TYPES.map(({ label, icon: Icon }) => (
              <label key={label} className="cursor-pointer rounded-xl border border-taupe/50 px-1 py-3 text-center text-[0.8125rem] font-medium transition hover:-translate-y-0.5 hover:border-tan-deep has-[:checked]:border-tan-deep has-[:checked]:bg-tan-deep has-[:checked]:text-cream has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-tan/30">
                <input type="radio" name="type" value={label} checked={type === label} onChange={() => setType(label)} className="sr-only" />
                <Icon aria-hidden className={`mx-auto mb-1.5 size-5 ${type === label ? "text-cream" : "text-tan-deep"}`} />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <label className={FIELD}>
            <span className={LABEL}>Your name</span>
            <input name="name" required autoComplete="name" placeholder="Full name" className={INPUT} />
          </label>
          <label className={FIELD}>
            <span className={LABEL}>Mobile number (optional)</span>
            <input name="phone" type="tel" autoComplete="tel" placeholder="+91 98765 43210" className={INPUT} />
          </label>
        </div>
        <label className={FIELD}>
          <span className={LABEL}>Your email</span>
          <input name="email" type="email" required autoComplete="email" placeholder="you@email.com" className={INPUT} />
        </label>
        <label className={FIELD}>
          <span className={LABEL}>Your message</span>
          <textarea name="message" required rows={3} placeholder="Tell me about your project: what it should do and when you need it." className={`${INPUT} block resize-none`} />
        </label>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <fieldset>
            <legend className="text-sm font-medium text-muted">Budget</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {BUDGETS.map((b) => (
                <label key={b} className="cursor-pointer rounded-full border border-taupe/50 px-4 py-2 text-[0.8125rem] font-medium transition hover:border-tan-deep has-[:checked]:border-tan-deep has-[:checked]:bg-tan-deep has-[:checked]:text-cream has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-tan/30">
                  <input type="radio" name="budget" value={b} checked={budget === b} onChange={() => setBudget(b)} className="sr-only" />
                  {b}
                </label>
              ))}
            </div>
          </fieldset>
          <button type="submit" className="group flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-espresso px-7 py-3.5 text-sm font-semibold text-cream transition hover:bg-tan-deep active:scale-[0.98] max-sm:w-full">
            Send enquiry
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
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
    { label: "LinkedIn", href: profile.linkedin, icon: LinkedInIcon },
    { label: "GitHub", href: profile.github, icon: GitHubIcon },
    { label: "Instagram", href: profile.instagram, icon: InstagramIcon },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <footer id="contact" className="overflow-clip lg:scroll-mt-[-5rem]">
        {/* one screen on desktop, with room left for the header */}
        <div className="relative flex flex-col justify-center overflow-hidden bg-[#fdf4eb] py-14 lg:min-h-svh lg:pb-5 lg:pt-[5.5rem]">
          <Flourish flip bars={false} />
          {/* in from the sand of the section above */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-sand to-transparent" />

          {/* two sweeping ribbons behind the content: a loop up on the right, a wave along the bottom */}
          <svg aria-hidden viewBox="0 0 420 420" fill="none" className="pointer-events-none absolute -right-10 top-12 hidden h-[60%] lg:block">
            <path d="M40 190C90 60 220 20 250 90S170 190 160 120S270 20 340 70S390 260 440 390" stroke="#d9bfa6" strokeWidth="24" strokeLinecap="round" />
          </svg>
          <svg aria-hidden viewBox="0 0 1000 200" preserveAspectRatio="none" fill="none" className="pointer-events-none absolute bottom-0 left-0 h-28 w-[65%]">
            <motion.path d="M-10 40C130 100 300 170 480 170S800 110 1010 30" stroke="var(--color-tan)" strokeWidth="22" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, delay: 0.2, ease: "easeInOut" }} />
          </svg>

          <div className="relative mx-auto grid w-full max-w-[76rem] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <div>
              <Reveal>
                <div className="flex items-center gap-5">
                  <p className="inline-flex items-center gap-3 rounded-full border border-taupe/50 bg-[#fdf6ee] px-4 py-1 text-xs font-medium uppercase tracking-wide shadow-soft">
                    <Sparkle aria-hidden className="size-3.5 fill-current" />
                    Contact
                  </p>
                  <span aria-hidden className="h-px flex-1 bg-taupe/60" />
                </div>
              </Reveal>
              <h2 className="mt-5 text-[clamp(2.6rem,4.6vw,4.4rem)] font-extrabold leading-[1.02] tracking-tight text-espresso">
                <RiseWords text={["Got", "an", "idea?"]} />
                <span className="relative mt-1 inline-block -rotate-2 whitespace-nowrap font-signature text-[1.1em] font-normal leading-[1.05] tracking-normal">
                  <span className="pr-[0.15em] text-plum">Let’s build it.</span>
                  {/* a brush swoosh, thick to thin, that wipes in from the left */}
                  <motion.svg
                    aria-hidden
                    viewBox="0 0 300 24"
                    preserveAspectRatio="none"
                    className="absolute -bottom-[0.1em] left-0 h-[0.3em] w-full"
                    initial={{ clipPath: "inset(0 100% 0 0)" }}
                    whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: 0.5, ease: "easeInOut" }}
                  >
                    <path d="M4 17C70 6 180 1 297 6C190 6 90 11 6 21C2 21 1 18 4 17Z" className="fill-plum" />
                    <path d="M96 20C150 14 205 13 258 15C206 16 152 18 98 23Z" className="fill-plum" />
                  </motion.svg>
                </span>
              </h2>

              <Reveal delay={0.2}>
                <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">Have a website or an app in mind? Send me a few details and I&rsquo;ll get back to you by email with the next steps.</p>

                <div className="mt-5 space-y-2 text-sm font-semibold text-espresso">
                  <div className="flex items-center gap-3">
                    <Mail aria-hidden className="size-4 shrink-0 text-tan-deep" />
                    <a href={`mailto:${profile.email}`} className="min-w-0 break-all underline-offset-4 hover:underline">
                      {profile.email}
                    </a>
                    <button type="button" onClick={copy} aria-label="Copy email address" className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-full border border-taupe/60 transition hover:bg-espresso hover:text-cream">
                      {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                    </button>
                    <span role="status" className="sr-only">{copied ? "Copied" : ""}</span>
                  </div>
                  <p className="flex items-center gap-3">
                    <MapPin aria-hidden className="size-4 shrink-0 text-tan-deep" />
                    {profile.location}
                  </p>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {socials.map(({ label, href, icon: Icon }) => (
                    <li key={label}>
                      <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 rounded-full border border-taupe/40 bg-white px-4 py-2.5 text-sm font-semibold text-espresso shadow-soft transition hover:-translate-y-0.5">
                        <Icon className="size-4" />
                        {label}
                        <ArrowUpRight aria-hidden className="size-3.5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal delay={0.15}>
              <ProjectForm />
            </Reveal>
          </div>
        </div>

        <div className="bg-ink text-cream">
        <div className="mx-auto max-w-site px-5 sm:px-8">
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
        </div>
      </footer>
    </MotionConfig>
  );
}
