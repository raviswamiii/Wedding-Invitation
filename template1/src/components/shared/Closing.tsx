"use client";

import { motion } from "motion/react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { DeckleEdge } from "@/components/ui/DeckleEdge";
import { Botanical } from "@/components/ui/Botanical";
import { Drift } from "@/components/ui/ScrollMotion";
import { wedding } from "@/data/wedding";
import { EASE_SOFT } from "@/lib/motion";
import { dateParts } from "@/utils/date";

const PAPER = "#efe5d3";
const SEAL = "/images/closing/wax-seal.webp";

/** Short rules around a small gold diamond, as on the rest of the invitation. */
function Divider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${className}`}
    >
      <span className="h-px w-14 bg-linear-to-r from-transparent to-gold/60" />
      <span className="size-1.5 rotate-45 bg-gold/80" />
      <span className="h-px w-14 bg-linear-to-l from-transparent to-gold/60" />
    </div>
  );
}

/** Satin ribbon that comes out from behind the right curtain and curls down; it draws itself in when the section appears. */
function Ribbon({ className }: { className: string }) {
  const path =
    "M470 40 C 360 50, 300 150, 250 250 S 130 440, 220 550 S 380 650, 290 720";
  const draw = {
    initial: { pathLength: 0 },
    whileInView: { pathLength: 1 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 2.6, ease: EASE_SOFT, delay: 0.6 },
  };
  return (
    <svg
      viewBox="0 0 400 730"
      aria-hidden="true"
      overflow="visible"
      className={`absolute drop-shadow-[0_10px_12px_rgb(75_58_46/0.18)] ${className}`}
    >
      <defs>
        <linearGradient id="satin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#efe0c6" />
          <stop offset="0.35" stopColor="#d8bf98" />
          <stop offset="0.6" stopColor="#f3e6cf" />
          <stop offset="1" stopColor="#cdb38a" />
        </linearGradient>
      </defs>
      <motion.path
        d={path}
        fill="none"
        stroke="url(#satin)"
        strokeWidth={34}
        strokeLinecap="round"
        {...draw}
      />
      <motion.path
        d={path}
        fill="none"
        stroke="rgb(255 250 240 / 0.55)"
        strokeWidth={5}
        strokeLinecap="round"
        transform="translate(-7 -5)"
        {...draw}
      />
    </svg>
  );
}

/** A wax seal that drops softly into place. */
function Seal({
  className,
  rotate,
  delay,
}: {
  className: string;
  rotate: number;
  delay: number;
}) {
  return (
    <motion.div
      aria-hidden="true"
      className={`absolute ${className}`}
      initial={{ opacity: 0, scale: 1.25, y: -24, rotate: rotate - 12 }}
      whileInView={{ opacity: 1, scale: 1, y: 0, rotate }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1.1, ease: EASE_SOFT, delay }}
    >
      <Image
        src={SEAL}
        alt=""
        width={320}
        height={320}
        className="h-auto w-full"
      />
    </motion.div>
  );
}

/**
 * Thank-you note laid on a cream table: a thick card in the middle, an envelope with a wax seal behind it,
 * a white rose and blossoms, loose seals and a satin ribbon, under drifting leaf shadows.
 */
export function Closing() {
  const { couple, closing, weddingDate, site } = wedding;
  const date = dateParts(weddingDate, site);

  return (
    <section
      id="closing"
      aria-labelledby="closing-title"
      // exactly one screen tall and wide, with the card centred
      className="paper relative flex h-svh min-h-[600px] w-full items-center justify-center overflow-hidden"
      style={{ "--paper": PAPER } as CSSProperties}
    >
      <DeckleEdge color={PAPER} seed={5} />

      {/* leaf shadows drifting across the table */}
      <Drift
        x={120}
        y={50}
        className="pointer-events-none absolute -inset-[8%]"
      >
        <div
          aria-hidden="true"
          className="size-full bg-cover bg-center opacity-80"
          style={{ backgroundImage: "url(/images/closing/leaf-shadows.webp)" }}
        />
      </Drift>

      {/* satin ribbon pinned to the right edge, its start hidden under the right curtain */}
      <Ribbon className="bottom-[4%] right-0 w-[30vw] lg:bottom-auto lg:top-[10%] lg:w-[min(22vw,320px)]" />

      {/*
        Everything is placed around the card itself, so the arrangement stays together on every screen:
        wide screens spread the envelope, flowers, seals and ribbon to  sides (as on desktop);
        phones and portrait tablets stack them above and below the carthed, where there is room.
      */}
      <div className="relative w-[min(82vw,560px)] lg:w-[min(46vw,600px)]">
        {/* envelope tucked behind the card, sealed with wax */}
        <motion.div
          aria-hidden="true"
          className="absolute -left-[6%] -top-[40%] aspect-[4/3] w-[60%] lg:-left-[44%] lg:-top-[6%] lg:w-[72%]"
          initial={{ opacity: 0, x: -50, rotate: -14 }}
          whileInView={{ opacity: 1, x: 0, rotate: -9 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.3, ease: EASE_SOFT }}
        >
          <div className="paper absolute inset-0 rounded-[3px] shadow-lift [--paper:#f3e9d8]" />
          <svg
            viewBox="0 0 400 300"
            preserveAspectRatio="none"
            className="absolute inset-0 size-full"
          >
            <path
              d="M0 0 L200 150 L400 0"
              fill="rgb(120 96 70 / 0.05)"
              stroke="rgb(120 96 70 / 0.22)"
              strokeWidth={1.2}
            />
            <path
              d="M0 300 L170 140 M400 300 L230 140"
              stroke="rgb(120 96 70 / 0.16)"
              strokeWidth={1}
            />
          </svg>
          <Seal
            className="left-[42%] top-[38%] w-[17%]"
            rotate={-6}
            delay={0.9}
          />
        </motion.div>

        {/* two loose seals on the right */}
        <Seal
          className="-top-[30%] right-[6%] z-10 w-[15%] lg:-right-[30%] lg:-top-[4%] lg:w-[15%]"
          rotate={8}
          delay={1.1}
        />
        <Seal
          className="-top-[17%] -right-[6%] z-10 w-[12%] lg:-right-[42%] lg:top-[14%] lg:w-[13%]"
          rotate={-14}
          delay={1.3}
        />

        {/* the card */}
        <motion.div
          className="paper relative z-10 w-full rounded-[4px] px-6 py-[clamp(1.75rem,5.5vh,3.75rem)] text-center shadow-[0_2px_2px_rgb(75_58_46/0.06),0_40px_70px_-30px_rgb(75_58_46/0.5)] [--paper:#f8efe0] sm:px-10 lg:px-14"
          initial={{ opacity: 0, y: 60, rotate: -2.5 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.4, ease: EASE_SOFT, delay: 0.2 }}
        >
          <p className="font-caps text-[0.65rem] uppercase tracking-[0.3em] text-umber sm:text-xs lg:text-sm">
            {closing.eyebrow}
          </p>
          <Divider className="mt-[clamp(0.6rem,1.6vh,1rem)]" />
          <h2
            id="closing-title"
            className="mt-[clamp(0.75rem,2.2vh,1.5rem)] font-display text-[clamp(2.6rem,min(10vw,8.5vh),5.5rem)] font-medium italic leading-none text-cocoa"
          >
            {closing.title}
          </h2>
          <p className="mx-auto mt-[clamp(0.75rem,2.2vh,1.5rem)] max-w-[20em] font-body text-[clamp(1.05rem,2.4vh,1.5rem)] italic leading-snug text-umber">
            {closing.message}
          </p>
          <Divider className="mt-[clamp(0.9rem,2.6vh,1.75rem)]" />
          {/* couple names wrapper */}
          <div className="relative mt-[clamp(0.9rem,2.6vh,1.75rem)]">
            <p className="font-display text-[clamp(1.9rem,min(7vw,5.5vh),3rem)] font-medium leading-tight text-cocoa">
              {couple.partnerOne.firstName}{" "}
              <span className="text-gold">&amp;</span>{" "}
              {couple.partnerTwo.firstName}
            </p>
          </div>

          {/* botanical illustration */}
          <Botanical
            name="rose"
            rotate={-35}
            pivot="50% 100%"
            duration={9}
            delay={1.5}
            parallax={20}
            className="pointer-events-none absolute left-[-8%] sm:left-[-3%] md:left-[-10%] lg:left-[-25%] top-[95%] sm:top-[85%] md:top-[80%] z-0 w-[38vw] min-w-[145px] max-w-[260px] -translate-y-1/2 sm:w-[min(24vw,190px)] xl:w-[38vw]"
          />
          <p className="mt-[clamp(0.5rem,1.4vh,1rem)] font-caps text-[0.7rem] uppercase tracking-[0.28em] text-umber sm:text-sm">
            {date.day}
            <span aria-hidden="true" className="mx-2 text-gold">
              ·
            </span>
            {date.month}
            <span aria-hidden="true" className="mx-2 text-gold">
              ·
            </span>
            {date.year}
          </p>
          {/* small flourish */}
          <svg
            viewBox="0 0 120 16"
            aria-hidden="true"
            className="mx-auto mt-[clamp(0.9rem,2.4vh,1.5rem)] w-20 text-gold/80 sm:w-24"
          >
            <path d="M2 8h38M80 8h38" stroke="currentColor" strokeWidth="0.8" />
            <path
              d="M44 8c6-7 12-7 16 0c4 7 10 7 16 0c-6 6-12 6-16 0c-4-6-10-6-16 0Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.9"
            />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
