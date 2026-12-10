"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion, useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { categories, projects, type Category, type Project } from "@/data/portfolio";
import { openedProject, sfx, useHydrated, useLoop } from "@/lib/store";
import { ICONS } from "../ui/icons";
import { Eyebrow } from "../ui/Reveal";

const domainOf = (url?: string) => (url ? url.replace(/^https?:\/\//, "").replace(/\/.*$/, "") : "private build");

export function Projects() {
  const [filter, setFilter] = useState<"All" | Category>("All");
  const [openId, setOpenId] = useState<string | null>(null);
  const shown = projects.filter((p) => filter === "All" || p.categories.includes(filter));

  const open = useCallback((id: string) => {
    setOpenId(id);
    openedProject(id);
    sfx("flip");
  }, []);

  useEffect(() => {
    const onOpen = (e: Event) => open((e as CustomEvent<string>).detail);
    window.addEventListener("loop:project", onOpen);
    return () => window.removeEventListener("loop:project", onOpen);
  }, [open]);

  return (
    <section id="work" data-chapter="work" className="relative bg-bg">
      <Grid shown={shown} filter={filter} setFilter={setFilter} onOpen={open} />
      <AnimatePresence>{openId && <ProjectDrawer id={openId} onClose={() => setOpenId(null)} onNavigate={open} />}</AnimatePresence>
    </section>
  );
}

/** Every project on one moving shelf. */
function Grid({
  shown,
  filter,
  setFilter,
  onOpen,
}: {
  shown: Project[];
  filter: "All" | Category;
  setFilter: (c: "All" | Category) => void;
  onOpen: (id: string) => void;
}) {
  return (
    <div className="mx-auto max-w-site px-5 py-24 sm:px-8 md:py-28 lg:px-10">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6">
        <div>
          <Eyebrow numeral="IV">The work</Eyebrow>
          <h2 className="poster mt-4 text-[clamp(2.4rem,5vw,4.5rem)]">
            Selected <span className="mark">work.</span>
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-0.5 rounded-3xl border border-line bg-bg-2 p-1">
          <LayoutGroup>
            {categories.map((c) => (
              <button key={c} onClick={() => setFilter(c)} aria-pressed={filter === c} className={`relative isolate rounded-full px-3 py-1 text-sm transition-colors ${filter === c ? "text-bg" : "text-muted hover:text-fg"}`}>
                {filter === c && <motion.span layoutId="filter-pill" className="absolute inset-0 -z-10 rounded-full bg-fg" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                {c}
              </button>
            ))}
          </LayoutGroup>
        </div>
      </div>

      <Rail key={filter} shown={shown} onOpen={onOpen} />
    </div>
  );
}

/** pixels per second the rail drifts on its own */
const DRIFT = 40;

/**
 * Scrolls sideways by itself and loops forever. It waits while you point at it or tab
 * through it, and can still be swiped or stepped with the arrows.
 */
function Rail({ shown, onOpen }: { shown: Project[]; onOpen: (id: string) => void }) {
  const rail = useRef<HTMLUListElement>(null);
  const hover = useRef(false);
  const focus = useRef(false);
  const holdUntil = useRef(0);
  const inView = useInView(rail, { amount: 0.2 });
  const reduce = useReducedMotion();
  // a short list fits on screen, so repeating it would only look like a mistake
  const loops = shown.length >= 4;

  /** width of one full copy of the list */
  const lap = () => {
    const items = rail.current?.children;
    return items && loops ? (items[shown.length] as HTMLElement).offsetLeft - (items[0] as HTMLElement).offsetLeft : 0;
  };

  useEffect(() => {
    const el = rail.current;
    if (!el || !loops || !inView || reduce) return;
    let raf = 0;
    let last = performance.now();
    let x = el.scrollLeft;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (hover.current || focus.current || now < holdUntil.current) {
        x = el.scrollLeft;
        return;
      }
      // scrollLeft rounds to whole pixels, so the real position is kept here
      if (Math.abs(el.scrollLeft - x) > 2) x = el.scrollLeft;
      x += DRIFT * dt;
      const width = lap();
      if (width && x >= width) x -= width;
      el.scrollLeft = x;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  });

  const step = (dir: 1 | -1) => {
    const el = rail.current;
    const card = el?.children[0] as HTMLElement | undefined;
    if (!el || !card) return;
    const by = card.offsetWidth + 24;
    const width = lap();
    // jump a whole copy first, which looks identical, so there is always room to move
    if (width && dir < 0 && el.scrollLeft < by) el.scrollLeft += width;
    if (width && dir > 0 && el.scrollLeft >= width) el.scrollLeft -= width;
    holdUntil.current = performance.now() + 2500;
    el.scrollBy({ left: dir * by, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      <ul
        ref={rail}
       
        onPointerEnter={(e) => (hover.current = e.pointerType === "mouse")}
        onPointerLeave={() => (hover.current = false)}
        onPointerDown={() => (holdUntil.current = performance.now() + 4000)}
        onTouchMove={() => (holdUntil.current = performance.now() + 4000)}
        onFocus={() => (focus.current = true)}
        onBlur={() => (focus.current = false)}
        className="relative -mx-5 mt-10 flex gap-6 overflow-x-auto px-5 py-3 [mask-image:linear-gradient(to_right,transparent,black_3rem,black_calc(100%-3rem),transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10"
      >
        {(loops ? [...shown, ...shown] : shown).map((project, i) => {
          const copy = i >= shown.length;
          return (
            <li key={`${project.id}-${i}`} aria-hidden={copy || undefined} className="w-[min(82vw,26rem)] shrink-0">
              <button
                onClick={() => onOpen(project.id)}
                tabIndex={copy ? -1 : undefined}
                aria-label={`Open the ${project.name} case file`}
                className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-line bg-bg-2 text-left transition duration-300 hover:-translate-y-1 hover:border-accent/50"
              >
                <span className="relative block aspect-[16/10] w-full overflow-hidden border-b border-line">
                  <span className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                    <Cover project={project} sizes="(max-width: 640px) 82vw, 26rem" bare />
                  </span>
                </span>
                <span className="flex flex-1 flex-col gap-2 p-5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">{project.type}</span>
                  <span className="flex items-center justify-between gap-4">
                    <span className="text-2xl tracking-[-0.025em]">{project.name}</span>
                    <ArrowUpRight aria-hidden className="h-5 w-5 shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </span>
                  <span className="text-sm leading-relaxed text-muted">{project.tagline}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-6 flex items-center justify-between gap-4">
        <CaseCounter />
        <div className="ml-auto flex gap-2">
          <button onClick={() => step(-1)} aria-label="Previous project" className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:border-accent hover:text-accent">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button onClick={() => step(1)} aria-label="Next project" className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:border-accent hover:text-accent">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </>
  );
}

function CaseCounter() {
  const hydrated = useHydrated();
  const opened = useLoop((s) => s.projectsOpened.length);
  if (!hydrated) return null;
  return (
    <span className="font-mono text-xs text-muted">
      {opened}/{projects.length} opened
    </span>
  );
}

/** `bare` drops the tagline from posters where it is already printed beside them. */
function Cover({ project: p, sizes, priority, eager, bare }: { project: Project; sizes: string; priority?: boolean; eager?: boolean; bare?: boolean }) {
  if (p.shot) {
    return <Image src={p.shot} alt={`${p.name}, ${p.type.toLowerCase()}`} fill sizes={sizes} preload={priority} loading={eager ? "eager" : undefined} className="object-cover object-top" />;
  }
  const Icon = ICONS[p.icon];
  const { bg, fg } = p.poster ?? { bg: "#0c1118", fg: "#e9eef6" };
  return (
    <span className="absolute inset-0 flex flex-col justify-between overflow-hidden p-[5cqw] [container-type:size]" style={{ background: bg, color: fg }}>
      <span className="relative z-10 max-w-[70%] text-[max(0.85rem,1.9cqw)] font-medium leading-snug opacity-80">{bare ? null : p.tagline}</span>
      {Icon && <Icon aria-hidden strokeWidth={0.6} className="absolute -right-[4cqw] -top-[8cqh] h-[62cqh] w-[62cqh] opacity-20" />}
      <span className="poster relative z-10 text-[min(13cqw,32cqh)]">
        {p.name.split(" ").map((w) => (
          <span key={w} className="block">
            {w}
          </span>
        ))}
      </span>
    </span>
  );
}

function ProjectDrawer({ id, onClose, onNavigate }: { id: string; onClose: () => void; onNavigate: (id: string) => void }) {
  const idx = projects.findIndex((p) => p.id === id);
  const p = projects[idx];
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate(next.id);
      if (e.key === "ArrowLeft") onNavigate(prev.id);
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose, onNavigate, next.id, prev.id]);

  if (!p) return null;

  return (
    <motion.div className="fixed inset-0 z-[300] flex justify-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <motion.aside
        role="dialog"
        aria-label={`${p.name} case file`}
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "tween", duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex h-full w-full max-w-2xl flex-col overflow-hidden border-l border-line bg-bg-2 text-fg shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <span className="eyebrow">
            Case file {idx + 1} / {projects.length}
          </span>
          <div className="flex items-center gap-1">
            <button onClick={() => onNavigate(prev.id)} className="grid h-9 w-9 place-items-center rounded-md hover:bg-surface-2" aria-label="Previous project">
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button onClick={() => onNavigate(next.id)} className="grid h-9 w-9 place-items-center rounded-md hover:bg-surface-2" aria-label="Next project">
              <ArrowRight className="h-4 w-4" />
            </button>
            <button onClick={onClose} className="ml-1 grid h-9 w-9 place-items-center rounded-md bg-fg text-bg" aria-label="Close">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={p.id}
            data-lenis-prevent
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.25 }}
            className="flex-1 overflow-y-auto"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-bg">
              <Cover project={p} sizes="(max-width: 768px) 100vw, 42rem" priority />
            </div>
            <div className="p-6 sm:p-10">
              <p className="text-muted">{p.type}</p>
              <h3 className="poster mt-1 text-[clamp(2.4rem,5vw,3.5rem)]">{p.name}</h3>
              <p className="mt-5 text-lg leading-relaxed">{p.overview}</p>

              {p.url && (
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn mt-7">
                  Visit {domainOf(p.url)} <ArrowUpRight className="h-4 w-4" />
                </a>
              )}

              <h4 className="eyebrow mb-2 mt-10">Key features</h4>
              <ul>
                {p.features.map((f) => (
                  <li key={f} className="border-t border-line py-2">
                    {f}
                  </li>
                ))}
              </ul>

              {p.roadmap && (
                <>
                  <h4 className="eyebrow mb-2 mt-10">On the roadmap</h4>
                  <ul>
                    {p.roadmap.map((f) => (
                      <li key={f} className="border-t border-dashed border-line py-2 text-muted">
                        {f}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {p.contribution && (
                <>
                  <h4 className="eyebrow mb-2 mt-10">My contribution</h4>
                  <p className="leading-relaxed">{p.contribution}</p>
                </>
              )}

              {p.tech.length > 0 && (
                <>
                  <h4 className="eyebrow mb-2 mt-10">Built with</h4>
                  <p className="font-mono text-sm leading-loose">{p.tech.join(" · ")}</p>
                </>
              )}

              <button onClick={() => onNavigate(next.id)} className="group/next mt-12 flex w-full items-end justify-between border-t border-line pt-5 text-left">
                <span>
                  <span className="eyebrow block">Next up</span>
                  <span className="poster mt-1 block text-3xl">{next.name}</span>
                </span>
                <ArrowRight className="mb-1 h-5 w-5 transition-transform group-hover/next:translate-x-1" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.aside>
    </motion.div>
  );
}
