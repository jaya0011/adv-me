"use client";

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

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  // slide away when scrolling down, come back as soon as the visitor scrolls up
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      // ignore tiny movements, so the header doesn't flicker
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 80);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`sticky top-0 z-50 bg-cream/90 backdrop-blur transition-transform duration-500 ease-out motion-reduce:transition-none has-[:focus-visible]:translate-y-0 ${hidden && !open ? "-translate-y-full" : "translate-y-0"}`}>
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
        <button onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="menu" className="cursor-pointer shrink-0 whitespace-nowrap rounded-full md:hidden border border-taupe/50 bg-cream px-4 sm:px-5 py-2 text-sm font-semibold uppercase tracking-wide shadow-soft hover:bg-sand">
          {open ? "Close ✕" : "Menu ☰"}
        </button>
      </div>
      {open && (
        <nav id="menu" className="absolute inset-x-0 top-full border-y border-taupe/60 bg-cream shadow-soft md:hidden">
          <ul className="mx-auto max-w-hero px-5 py-4 sm:px-8">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-2 text-3xl font-medium tracking-tight hover:text-tan">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
