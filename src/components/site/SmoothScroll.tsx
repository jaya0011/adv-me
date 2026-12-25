"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

/** Eases mouse-wheel scrolling and in-page links. Touch screens keep their own momentum,
 *  and Lenis turns itself down for visitors who ask for reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    // anchors already stop below the header, because Lenis reads scroll-padding-top
    const lenis = new Lenis({ autoRaf: true, lerp: 0.1, anchors: true, allowNestedScroll: true });
    return () => lenis.destroy();
  }, []);

  return null;
}
