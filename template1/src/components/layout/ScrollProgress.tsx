"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useIntro } from "@/components/shared/IntroProvider";

/** Thin line along the top that fills as the guest scrolls. */
export function ScrollProgress() {
  const { opened } = useIntro();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[75] h-[2px] origin-left bg-linear-to-r from-sage via-gold to-sage-deep"
      style={{ scaleX }}
      animate={{ opacity: opened ? 0.8 : 0 }}
    />
  );
}
