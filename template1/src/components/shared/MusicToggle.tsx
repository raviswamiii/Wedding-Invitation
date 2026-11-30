"use client";

import { AnimatePresence, motion } from "motion/react";
import { wedding } from "@/data/wedding";
import { EASE_SOFT } from "@/lib/motion";
import { useIntro } from "./IntroProvider";

const BARS = [0.5, 1, 0.7, 0.9];

/** Round paper button that plays or pauses the background music. Bars move while it plays. */
export function MusicToggle() {
  const { opened, musicOn, toggleMusic } = useIntro();
  const { music } = wedding;

  return (
    <AnimatePresence>
      {opened && (
        <motion.button
          type="button"
          onClick={toggleMusic}
          aria-label={musicOn ? music.pauseLabel : music.playLabel}
          aria-pressed={musicOn}
          className="paper fixed right-4 top-4 z-[70] flex size-12 items-center justify-center gap-[3px] rounded-full border border-cocoa/15 shadow-lift [--paper:#f8f1e6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoa md:right-6 md:top-6"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.5, ease: EASE_SOFT, delay: 1.2 }}
        >
          {BARS.map((height, index) => (
            <motion.span
              key={index}
              className="block w-[3px] origin-bottom rounded-full bg-cocoa"
              style={{ height: 15 }}
              animate={
                musicOn
                  ? { scaleY: [height * 0.4, height, height * 0.3, height] }
                  : { scaleY: 0.2 }
              }
              transition={
                musicOn
                  ? {
                      duration: 1.1 + index * 0.15,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
                  : { duration: 0.3 }
              }
            />
          ))}
        </motion.button>
      )}
    </AnimatePresence>
  );
}
