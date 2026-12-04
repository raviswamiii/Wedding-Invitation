"use client";

import { useEffect, useState } from "react";
import {
  animate,
  motion,
  MotionConfig,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionStyle,
  type Variants,
} from "motion/react";
import { ENVELOPE_OPENING_EVENT } from "@/components/layout/InvitationCover";
import { Ornament, ShapedCard } from "@/components/ui/ShapedCard";
import { wedding } from "@/data/wedding";
import { dateParts, formatTime } from "@/utils/date";

/** Seconds after the ribbon is untied before the card rises (the envelope is sliding away by then). */
const RISE_DELAY = 1.1;

const ease = [0.2, 0.7, 0.2, 1] as const;

/** The card's content appears line by line once the card has risen. */
const content: Variants = {
  hidden: {},
  shown: { transition: { delayChildren: 1.1, staggerChildren: 0.14 } },
};

const dateRow: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 14 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

/** The raised panel lifts up off the card, then the names rise letter by letter inside it. */
const raised: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  shown: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.9,
      ease,
      delayChildren: 0.25,
      staggerChildren: 0.045,
    },
  },
};

const letter: Variants = {
  hidden: { opacity: 0, y: "0.45em", rotateX: -70 },
  shown: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.7, ease } },
};

/** The fine rules either side of the date draw out from their middle. */
const rule: Variants = {
  hidden: { scaleY: 0, opacity: 0 },
  shown: { scaleY: 1, opacity: 0.7, transition: { duration: 0.9, ease } },
};

function Letters({ text }: { text: string }) {
  return (
    <span className="invite3d__name" aria-hidden="true">
      {[...text].map((ch, i) => (
        <motion.span key={i} variants={letter} className="invite3d__letter">
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

/**
 * The invitation as a layered 3D suite resting on the painting: a sage-washed backing card set askew behind, the cream
 * die-cut card with a visible paper edge, and a raised panel holding the names. When the envelope opens the card swings
 * up from lying flat to face the guest and its lines appear in turn; after that it tilts gently toward the pointer
 * (a slow sway on touch screens), its layers moving at different depths while a soft sheen crosses the paper.
 */
export function InvitationCard3D() {
  const { couple, hero, location, site, venue, weddingDate } = wedding;
  const date = dateParts(weddingDate, site);
  const time = formatTime(weddingDate, site);
  const [risen, setRisen] = useState(false);

  // tilt, -1..1 on each axis, eased by springs
  const tx = useMotionValue(0);
  const ty = useMotionValue(0);
  const sx = useSpring(tx, { stiffness: 50, damping: 16, mass: 1 });
  const sy = useSpring(ty, { stiffness: 50, damping: 16, mass: 1 });
  const rotateY = useTransform(sx, (v) => v * 7);
  const rotateX = useTransform(sy, (v) => v * -5);

  // rise when the envelope starts to open
  useEffect(() => {
    let timer = 0;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const rise = () => {
      timer = window.setTimeout(
        () => setRisen(true),
        reduced ? 0 : RISE_DELAY * 1000,
      );
    };
    if (document.body.classList.contains("invitation-is-open")) rise();
    window.addEventListener(ENVELOPE_OPENING_EVENT, rise, { once: true });
    return () => {
      window.removeEventListener(ENVELOPE_OPENING_EVENT, rise);
      window.clearTimeout(timer);
    };
  }, []);

  // then follow the pointer, or sway slowly where there is none
  useEffect(() => {
    if (!risen || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const move = (e: PointerEvent) => {
        tx.set((e.clientX / window.innerWidth - 0.5) * 2);
        ty.set((e.clientY / window.innerHeight - 0.5) * 2);
      };
      const leave = () => {
        tx.set(0);
        ty.set(0);
      };
      window.addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
      return () => {
        window.removeEventListener("pointermove", move);
        document.documentElement.removeEventListener("pointerleave", leave);
      };
    }
    const swayX = animate(tx, [-0.5, 0.5], {
      duration: 7,
      repeat: Infinity,
      repeatType: "mirror",
      ease: "easeInOut",
    });
    const swayY = animate(ty, [-0.4, 0.4], {
      duration: 9.5,
      repeat: Infinity,
      repeatType: "mirror",
      ease: "easeInOut",
    });
    return () => {
      swayX.stop();
      swayY.stop();
    };
  }, [risen, tx, ty]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="invite3d-stage">
        <motion.div
          className="invite3d"
          initial={{ opacity: 0, y: 220, rotateX: 64, scale: 0.84 }}
          animate={
            risen ? { opacity: 1, y: 0, rotateX: 0, scale: 1 } : undefined
          }
          transition={{
            duration: 1.7,
            ease: [0.16, 1, 0.3, 1],
            opacity: { duration: 0.6 },
          }}
        >
          <motion.div
            className="invite3d__tilt"
            style={{ rotateX, rotateY, "--tx": sx, "--ty": sy } as MotionStyle}
          >
            {/* the backing card, set askew a little way behind */}
            <motion.div
              className="invite3d__back"
              aria-hidden="true"
              initial={{ opacity: 0, rotate: 0, x: 0, y: 0, z: -2, scale: 1 }}
              animate={
                risen
                  ? {
                      opacity: 1,
                      rotate: -4.2,
                      x: -24,
                      y: 18,
                      z: -20,
                      scale: 1.02,
                    }
                  : undefined
              }
              transition={{
                duration: 1.4,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.9,
              }}
            >
              <ShapedCard
                bare
                shallowWhenWide
                className="invite3d__back-card"
              />
            </motion.div>

            <motion.div
              className="invite3d__front"
              variants={content}
              initial="hidden"
              animate={risen ? "shown" : "hidden"}
            >
              <ShapedCard shallowWhenWide className="invite-card__panel">
                {/* on wide screens these two halves sit side by side: the names, then the details */}
                <div className="invite3d__side invite3d__side--names">
                  <motion.p variants={item} className="invite-card__preface">
                    {hero.preface}
                  </motion.p>

                  <motion.div variants={raised} className="invite3d__raised">
                    <h1
                      id="invite-card-names"
                      className="invite-card__names"
                      aria-label={`${couple.partnerOne.firstName} and ${couple.partnerTwo.firstName}`}
                    >
                      <Letters text={couple.partnerOne.firstName} />
                      <motion.span
                        variants={letter}
                        className="invite-card__amp"
                        aria-hidden="true"
                      >
                        &amp;
                      </motion.span>
                      <Letters text={couple.partnerTwo.firstName} />
                    </h1>
                  </motion.div>
                </div>

                <div className="invite3d__side invite3d__side--details">
                  <motion.p variants={item} className="invite-card__invite">
                    {hero.invite}
                  </motion.p>

                  {/* SATURDAY | FEBRUARY 20 2027 | AT 5:30 PM */}
                  <motion.time
                    variants={dateRow}
                    className="invite-card__date"
                    dateTime={weddingDate}
                  >
                    <motion.span
                      variants={item}
                      className="invite-card__date-side"
                    >
                      {date.weekday}
                    </motion.span>
                    <motion.span
                      variants={rule}
                      className="invite-card__date-rule"
                      aria-hidden="true"
                    />
                    <motion.span
                      variants={item}
                      className="invite-card__date-middle"
                    >
                      <span className="invite-card__date-side">
                        {date.month}
                      </span>
                      <span className="invite-card__date-day">{date.day}</span>
                      <span className="invite-card__date-side">
                        {date.year}
                      </span>
                    </motion.span>
                    <motion.span
                      variants={rule}
                      className="invite-card__date-rule"
                      aria-hidden="true"
                    />
                    <motion.span
                      variants={item}
                      className="invite-card__date-side"
                    >
                      {hero.timeLabel} {time}
                    </motion.span>
                  </motion.time>

                  <motion.div variants={item}>
                    <Ornament />
                  </motion.div>
                  <motion.p variants={item} className="invite-card__venue">
                    {venue.venue.name}
                    <span>{location}</span>
                  </motion.p>
                </div>
              </ShapedCard>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </MotionConfig>
  );
}
