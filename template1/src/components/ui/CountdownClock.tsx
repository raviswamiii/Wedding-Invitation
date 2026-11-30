"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type CSSProperties } from "react";
import { EASE_SOFT } from "@/lib/motion";
import { StationeryCard } from "./StationeryCard";

interface CountdownClockProps {
  /** ISO date and time the countdown runs to. */
  target: string;
  units: { days: string; hours: string; minutes: string; seconds: string };
  /** Shown instead of the numbers once the moment has passed. */
  doneLabel: string;
}

/** A single thread of pearls, the same pearls as the curtains. */
const PEARLS: CSSProperties = {
  backgroundImage: "url(/images/opening/pearl.webp)",
  backgroundSize: "9px 9px",
  backgroundRepeat: "repeat-x",
  backgroundPosition: "center",
};

function split(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

/** A small printed frame whose number rolls softly when it changes. */
function Unit({
  value,
  label,
  index,
}: {
  value: number | null;
  label: string;
  index: number;
}) {
  const text = value === null ? "--" : String(value).padStart(2, "0");
  return (
    <motion.div
      // the cards rise in one after another as the countdown scrolls into view
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 1, ease: EASE_SOFT, delay: index * 0.14 }}
      className="w-[clamp(68px,19vw,170px)]"
    >
      <StationeryCard compact className="px-2 pb-5 pt-6 md:pb-7 md:pt-8">
        <div className="relative mx-auto h-[1.05em] overflow-hidden font-display text-[clamp(2.2rem,6.2vw,5.2rem)] font-medium leading-none tabular-nums text-cocoa">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.span
              key={text}
              className="block"
              initial={{ y: "-90%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={{ y: "90%", opacity: 0 }}
              transition={{ duration: 0.55, ease: EASE_SOFT }}
            >
              {text}
            </motion.span>
          </AnimatePresence>
        </div>
        <span
          aria-hidden="true"
          className="mx-auto mt-4 block h-[9px] w-3/5"
          style={PEARLS}
        />
        <span className="mt-3 block font-caps text-[0.5rem] uppercase tracking-[0.12em] text-umber sm:text-[0.62rem] sm:tracking-[0.22em] md:text-xs md:tracking-[0.28em]">
          {label}
        </span>
      </StationeryCard>
    </motion.div>
  );
}

/** Live days / hours / minutes / seconds to the wedding. Shows dashes until the page is running in the browser. */
export function CountdownClock({
  target,
  units,
  doneLabel,
}: CountdownClockProps) {
  const [now, setNow] = useState<number | null>(null);
  const goal = new Date(target).getTime();

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (now !== null && now >= goal) {
    return (
      <p className="text-center font-display text-[clamp(3rem,8vw,6rem)] italic text-cocoa">
        {doneLabel}
      </p>
    );
  }

  const left = now === null ? null : split(goal - now);
  return (
    <div
      className="flex justify-center gap-[clamp(0.6rem,2.4vw,2rem)]"
      role="timer"
      aria-live="off"
    >
      <Unit index={0} value={left?.days ?? null} label={units.days} />
      <Unit index={1} value={left?.hours ?? null} label={units.hours} />
      <Unit index={2} value={left?.minutes ?? null} label={units.minutes} />
      <Unit index={3} value={left?.seconds ?? null} label={units.seconds} />
    </div>
  );
}
