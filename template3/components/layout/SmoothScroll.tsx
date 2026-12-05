"use client";

import { useEffect } from "react";
import gsap from "gsap";
import Lenis from "lenis";

/** Runs one site-wide Lenis instance on the GSAP ticker. */
export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.025,
      smoothWheel: true,
      wheelMultiplier: 1.8,
      touchMultiplier: 1,
      syncTouch: false,
      anchors: true,
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
    });

    const updateLenis = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(updateLenis);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, []);

  return null;
}
