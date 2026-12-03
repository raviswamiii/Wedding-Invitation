"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Moves its children gently while the page scrolls past (parallax), for depth.
 * `y` is how many pixels it travels across the whole pass (positive = it moves up more slowly than the page),
 * `rotate` adds a slight turn in degrees. Only runs while on screen, and not at all with reduced motion.
 */
export function Drift({
  children,
  className = "",
  y = 40,
  x = 0,
  rotate = 0,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
  x?: number;
  rotate?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let visible = false;
    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const view = window.innerHeight || 1;
      // -1 when the element's centre enters at the bottom, +1 when it leaves at the top
      const progress = Math.max(
        -1,
        Math.min(1, (view / 2 - (rect.top + rect.height / 2)) / (view / 2 + rect.height / 2)),
      );
      element.style.transform = `translate3d(${(x * progress) / 2}px, ${(y * progress) / 2}px, 0) rotate(${(rotate * progress) / 2}deg)`;
    };
    const onScroll = () => {
      if (visible && !frame) frame = requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) onScroll();
    });
    observer.observe(element);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [x, y, rotate]);

  return (
    <div ref={ref} className={`drift ${className}`.trim()}>
      {children}
    </div>
  );
}
