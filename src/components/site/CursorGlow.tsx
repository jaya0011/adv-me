"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef } from "react";

/** A warm pool of light that trails the mouse across its parent. */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  const sx = useSpring(x, { stiffness: 80, damping: 20 });
  const sy = useSpring(y, { stiffness: 80, damping: 20 });

  useEffect(() => {
    // the layer ignores the pointer itself, so listen on the section around it
    const area = ref.current?.closest("section");
    if (!area || reduced) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const box = ref.current!.getBoundingClientRect();
      x.set(e.clientX - box.left);
      y.set(e.clientY - box.top);
    };
    area.addEventListener("pointermove", move);
    return () => area.removeEventListener("pointermove", move);
  }, [reduced, x, y]);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0">
      <motion.span style={{ x: sx, y: sy }} className="absolute -left-48 -top-48 size-96 rounded-full bg-[radial-gradient(closest-side,rgb(206_165_122/0.35),transparent)]" />
    </div>
  );
}
