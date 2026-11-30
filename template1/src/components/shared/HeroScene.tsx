"use client";

import { motion, useScroll, useTransform, type Variants } from "motion/react";
import { useRef } from "react";
import { wedding } from "@/data/wedding";
import { EASE_SOFT } from "@/lib/motion";
import type { DateParts } from "@/utils/date";
import { useIntro } from "./IntroProvider";

const content: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18, delayChildren: 3.8 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 26, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.3, ease: EASE_SOFT },
  },
};

const grow: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  show: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 1.2, ease: EASE_SOFT },
  },
};

export function HeroScene({ date }: { date: DateParts }) {
  const { opened } = useIntro();
  const { couple, hero, location } = wedding;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const state = opened ? "show" : "hidden";

  return (
    <section
      ref={ref}
      id="home"
      className="paper relative min-h-svh overflow-hidden [--paper:#f5ecdf]"
    >
      {/* Only the invitation text, centred on the stage between the curtains */}
      <div className="relative flex min-h-svh items-center justify-center px-[max(4.25rem,17vw)] pb-20 lg:px-[22vw] pt-[clamp(110px,17vh,180px)] lg:pb-16">
        <motion.div style={{ y: textY }} className="relative z-20 text-center">
          <motion.div initial="hidden" animate={state} variants={content}>
            <motion.p
              variants={rise}
              className="font-caps text-xs uppercase tracking-[0.35em] text-umber md:text-sm"
            >
              {hero.preface}
            </motion.p>
            <motion.h1
              variants={rise}
              className="mt-6 font-display text-[clamp(3.2rem,6vw,7rem)] font-medium italic leading-[0.95] text-cocoa"
            >
              {/* On phones: bride, then "&", then groom, each on its own line */}
              <span className="max-sm:block">
                {couple.partnerOne.firstName}
              </span>
              <span className="mx-[0.18em] inline-block text-[0.6em] not-italic text-gold max-sm:my-2 max-sm:block">
                &amp;
              </span>
              <span className="max-sm:block">
                {couple.partnerTwo.firstName}
              </span>
            </motion.h1>
            <motion.div
              variants={grow}
              className="mt-7 flex items-center justify-center gap-3"
              aria-hidden="true"
            >
              <span className="h-px w-16 bg-linear-to-r from-transparent to-gold/60" />
              <span className="size-1.5 rotate-45 bg-gold/80" />
              <span className="h-px w-16 bg-linear-to-l from-transparent to-gold/60" />
            </motion.div>
            <motion.p
              variants={rise}
              className="mt-6 font-body text-xl italic text-umber md:text-2xl"
            >
              {hero.invite}
            </motion.p>
            <motion.div
              variants={rise}
              className="mt-10 inline-flex flex-col items-center gap-2 border-y border-gold/35 px-6 py-5 xl:flex-row xl:gap-5"
            >
              <span className="whitespace-nowrap font-caps text-xs uppercase tracking-[0.3em] text-umber md:text-sm">
                {date.weekday}
              </span>
              <span
                aria-hidden="true"
                className="hidden size-1 rounded-full bg-gold xl:block"
              />
              <span className="whitespace-nowrap font-display text-3xl font-medium text-cocoa md:text-4xl">
                {date.day} {date.month} {date.year}
              </span>
              <span
                aria-hidden="true"
                className="hidden size-1 rounded-full bg-gold xl:block"
              />
              <span className="whitespace-nowrap font-caps text-xs uppercase tracking-[0.3em] text-umber md:text-sm">
                {location}
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* A quiet hint to scroll (not a link) */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 font-caps text-[0.65rem] uppercase tracking-[0.35em] text-umber max-lg:hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: opened ? 1 : 0 }}
        transition={{ delay: 2.4, duration: 1 }}
      >
        {hero.scrollLabel}
        <span className="relative block h-10 w-px overflow-hidden bg-cocoa/15">
          <motion.span
            className="absolute inset-x-0 top-0 h-3 bg-cocoa/60"
            animate={{ y: [-12, 40] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}
