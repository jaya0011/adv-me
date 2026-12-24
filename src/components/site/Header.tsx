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

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-hero items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="flex items-center gap-3">
          <Logo className="h-12 w-[4.6rem]" />
          <span className="-rotate-3 border-b-2 border-tan/60 font-script text-3xl leading-tight">
            {profile.name}
          </span>
        </a>
        <button onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="menu" className="cursor-pointer rounded-full border border-taupe/50 bg-cream px-5 py-2 text-sm font-semibold uppercase tracking-wide shadow-soft hover:bg-sand">
          {open ? "Close ✕" : "Menu ☰"}
        </button>
      </div>
      {open && (
        <nav id="menu" className="absolute inset-x-0 top-full border-y border-taupe/60 bg-cream">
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
