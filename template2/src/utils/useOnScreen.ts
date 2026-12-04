"use client";

import { useEffect, type RefObject } from "react";

/**
 * Marks an element with a `data-on-screen` attribute while any part of it is in view, so CSS can pause its
 * animations off screen. Set on the element directly (no React state), so crossing the screen's edge while
 * scrolling costs no re-render.
 */
export function useOnScreen(ref: RefObject<Element | null>) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      element.setAttribute("data-on-screen", "");
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      element.toggleAttribute("data-on-screen", entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);
}
