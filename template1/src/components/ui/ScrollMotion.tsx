"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { EASE_SOFT } from "@/lib/motion";

/** Slides in from one side with a soft fade the first time it scrolls into view. */
export function SlideIn({
  children,
  from,
  delay = 0,
  className,
}: {
  children: ReactNode;
  from: "left" | "right";
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x: from === "left" ? -70 : 70 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 1.2, ease: EASE_SOFT, delay }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Moves gently while its section scrolls past, for depth. `x` and `y` are how far (px) it travels
 * from the moment it enters the screen to the moment it leaves.
 */
export function Drift({
  children,
  x = 0,
  y = 0,
  className,
}: {
  children: ReactNode;
  x?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const dx = useTransform(scrollYProgress, [0, 1], [x / 2, -x / 2]);
  const dy = useTransform(scrollYProgress, [0, 1], [y / 2, -y / 2]);
  return (
    <motion.div ref={ref} className={className} style={{ x: dx, y: dy }}>
      {children}
    </motion.div>
  );
}
