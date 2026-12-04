"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/** How the element arrives: rises, grows from slightly smaller, or slides in from a side. */
export type RevealVariant = "rise" | "zoom" | "left" | "right" | "fade";

/** Shows its children with a soft entrance the first time they scroll into view. */
export function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "rise",
  style,
}: {
  children: ReactNode;
  className?: string;
  /** Seconds to wait after it comes into view. */
  delay?: number;
  variant?: RevealVariant;
  /** Extra inline styles (e.g. grid placement). */
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      element.dataset.visible = "true";
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.visible = "true";
        observer.unobserve(element);
      },
      { threshold: 0.16, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`.trim()}
      style={{ ...style, "--reveal-delay": `${delay}s` } as CSSProperties}
      data-variant={variant}
      data-visible="false"
    >
      {children}
    </div>
  );
}
