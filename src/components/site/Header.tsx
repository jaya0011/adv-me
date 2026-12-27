"use client";

import { BriefcaseBusiness, CodeXml, House, LayoutGrid, Mail, UserRound } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import { Logo } from "./Logo";

// the desktop menu, and the bar at the bottom of phone screens
const TABS = [
  { href: "#top", label: "Home", Icon: House },
  { href: "#about", label: "About", Icon: UserRound },
  { href: "#work", label: "Work", Icon: BriefcaseBusiness },
  { href: "#services", label: "Services", Icon: LayoutGrid },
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
    <header className={`sticky top-0 z-50 bg-[#fbf3ea]/90 backdrop-blur transition-transform duration-500 ease-out motion-reduce:transition-none has-[:focus-visible]:translate-y-0 ${hidden ? "-translate-y-full" : "translate-y-0"}`}>
      <div className="mx-auto max-w-hero px-5 py-3 sm:px-8 lg:px-12">
        <div className="relative flex items-center gap-6 lg:gap-10">
          {/* the rule starts under her name: past the logo (4.2rem), the divider and the two gaps */}
          <span aria-hidden className="absolute bottom-0 left-[calc(6.2rem+1px)] right-0 hidden h-px bg-taupe/50 md:block" />
          <a href="#top" className="flex shrink-0 items-center gap-3 sm:gap-4">
            <Logo className="h-10 w-[3.85rem] sm:h-11 sm:w-[4.2rem]" />
            <span aria-hidden className="h-10 w-px bg-ink/30" />
            {/* her handwritten name, taken from the design mockup */}
            <Image src="/hero/name.webp" alt={profile.name} width={480} height={148} unoptimized loading="eager" className="h-8 w-auto sm:h-9" />
          </a>
          <nav aria-label="Main" className="hidden flex-1 py-2 md:block">
            <ul className="flex items-center justify-end gap-1 xl:gap-4">
              {TABS.map(({ href, label, Icon }) => {
                const on = active === href;
                return (
                  <li key={href}>
                    <a href={href} aria-current={on ? "location" : undefined} className={`flex items-center gap-2 rounded-full px-2.5 py-2 text-sm font-medium transition-colors lg:px-4 ${on ? "bg-espresso text-cream shadow-soft" : "hover:bg-[#f1e4d3]"}`}>
                      <Icon aria-hidden className="hidden size-4 lg:block" />
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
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
