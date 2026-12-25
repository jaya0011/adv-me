"use client";

import { CodeXml, FolderOpen, House, Layers, Mail, UserRound } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import { Logo } from "./Logo";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

// the bar at the bottom of phone screens
const TABS = [
  { href: "#top", label: "Home", Icon: House },
  { href: "#about", label: "About", Icon: UserRound },
  { href: "#work", label: "Work", Icon: FolderOpen },
  { href: "#services", label: "Services", Icon: Layers },
  { href: "#skills", label: "Skills", Icon: CodeXml },
  { href: "#contact", label: "Contact", Icon: Mail },
];

export function Header() {
  const [active, setActive] = useState("#top");
  const [hidden, setHidden] = useState(false);

  // slide away when scrolling down, come back as soon as the visitor scrolls up
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      // the current section is the last one that has reached the upper part of the screen
      const passed = TABS.filter((t) => (document.getElementById(t.href.slice(1))?.getBoundingClientRect().top ?? Infinity) <= window.innerHeight * 0.4);
      setActive(passed.at(-1)?.href ?? "#top");
      // ignore tiny movements, so the header doesn't flicker
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 80);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
    <header className={`sticky top-0 z-50 bg-cream/90 backdrop-blur transition-transform duration-500 ease-out motion-reduce:transition-none has-[:focus-visible]:translate-y-0 ${hidden ? "-translate-y-full" : "translate-y-0"}`}>
      <div className="mx-auto flex max-w-hero items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="flex items-center gap-2 sm:gap-3">
          <Logo className="h-10 w-[3.85rem] sm:h-12 sm:w-[4.6rem]" />
          <span className="-rotate-3 border-b-2 border-tan/60 whitespace-nowrap font-script text-2xl leading-tight sm:text-3xl">
            {profile.name}
          </span>
        </a>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1 lg:gap-3">
            {LINKS.slice(0, -1).map((l) => (
              <li key={l.href}>
                <a href={l.href} className="relative block px-3 py-2 text-base font-medium after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-tan after:transition-transform hover:text-tan-deep hover:after:scale-x-100">
                  {l.label}
                </a>
              </li>
            ))}
            <li className="ml-2">
              <a href="#contact" className="block rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-cream shadow-soft transition-colors hover:bg-tan-deep">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>

    {/* outside the header: a transformed parent would drag this fixed bar along with it */}
    <MotionConfig reducedMotion="user">
      <nav aria-label="Sections" className="fixed inset-x-2 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-50 mx-auto max-w-md rounded-full border border-taupe/30 bg-ink p-1.5 shadow-soft md:hidden">
        <ul className="flex">
          {TABS.map(({ href, label, Icon }) => {
            const on = active === href;
            return (
              <li key={href} className="min-w-0 flex-1">
                <a href={href} aria-current={on ? "location" : undefined} className={`relative flex flex-col items-center gap-0.5 rounded-full py-2 text-[0.65rem] font-medium transition-colors ${on ? "text-ink" : "text-sand/80"}`}>
                  {on && <motion.span layoutId="tab-highlight" className="absolute inset-0 rounded-full bg-cream" transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} />}
                  <Icon aria-hidden className="relative size-5" />
                  <span className="relative">{label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </MotionConfig>
    </>
  );
}
