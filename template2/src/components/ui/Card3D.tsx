"use client";

import { Fragment, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import {
  motion,
  MotionConfig,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionStyle,
  type Variants,
} from "motion/react";
import { ENVELOPE_OPENING_EVENT } from "@/components/layout/InvitationCover";
import { ShapedCard, type ShapedVariant } from "@/components/ui/ShapedCard";
import { useOnScreen } from "@/utils/useOnScreen";

/*
 * The 3D paper card used across the invitation (the hero card, the venue and thank-you cards, the countdown cards):
 *   - an optional sage backing card set askew behind (globals.css: .card3d__back);
 *   - the die-cut card with a visible paper edge, a soft shadow, and a sheen and raised panel that move with the tilt;
 *   - it rises into place (swinging up from lying back, or flipping up for small cards) when the envelope opens or
 *     when it scrolls into view, and its content (elements using the variants below) appears line by line;
 *   - then it tilts gently toward the pointer, or sways slowly on touch screens (a CSS animation, run by the GPU).
 * --tx / --ty (-1..1) carry the pointer tilt to the CSS. The shadows are fixed: redrawing a large blurred shadow on
 * every frame is what makes a page lag.
 */

const ease = [0.16, 1, 0.3, 1] as const;
const easeText = [0.2, 0.7, 0.2, 1] as const;

/** Seconds after the ribbon is untied before the hero card rises (the envelope is sliding away by then). */
const ENVELOPE_RISE_DELAY = 1.1;

const RISES = {
  /** a large card swinging up from lying back */
  swing: { from: { opacity: 0, y: 220, rotateX: 64, scale: 0.84 }, duration: 1.7, content: 1.1 },
  /** a small card flipping up into place */
  flip: { from: { opacity: 0, y: 40, rotateX: -80, scale: 0.92 }, duration: 1.1, content: 0.5 },
};

/**
 * Where the sage backing card settles: set askew down and to the left. On phones it sits closer and less turned, so
 * it never reaches the edge of the screen.
 */
const BACK_REST = {
  wide: { opacity: 1, rotate: -4.2, x: -24, y: 18, z: -20, scale: 1.02 },
  narrow: { opacity: 1, rotate: -3, x: -16, y: 16, z: -20, scale: 1.01 },
};

const NARROW_QUERY = "(max-width: 700px)";

function subscribeNarrow(onChange: () => void) {
  const query = window.matchMedia(NARROW_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** Whether the screen is phone-narrow (false while rendering on the server). */
function useNarrow() {
  return useSyncExternalStore(
    subscribeNarrow,
    () => window.matchMedia(NARROW_QUERY).matches,
    () => false,
  );
}

/** The card's content: its children appear one after another once the card has risen. */
const content: Variants = {
  hidden: {},
  shown: (delay: number) => ({ transition: { delayChildren: delay, staggerChildren: 0.14 } }),
};

/** A line of the card fading up into place. */
export const item: Variants = {
  hidden: { opacity: 0, y: 14 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeText } },
};

/** A row whose own children appear one after another. */
export const group: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.1 } },
};

/** The raised panel lifts off the card, then the letters inside it rise one by one. */
export const raised: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  shown: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.9, ease: easeText, delayChildren: 0.25, staggerChildren: 0.04 },
  },
};

export const letter: Variants = {
  hidden: { opacity: 0, y: "0.45em", rotateX: -70 },
  shown: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.7, ease: easeText } },
};

/** A fine upright rule drawing out from its middle. */
export const rule: Variants = {
  hidden: { scaleY: 0, opacity: 0 },
  shown: { scaleY: 1, opacity: 0.7, transition: { duration: 0.9, ease: easeText } },
};

/** Text that rises letter by letter (inside a `raised` panel); words never break apart. Label the heading itself. */
export function Letters({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <span className="card3d__name" aria-hidden="true">
      {words.map((word, w) => (
        <Fragment key={w}>
          {w > 0 ? " " : null}
          <span className="card3d__word">
            {[...word].map((ch, i) => (
              <motion.span key={i} variants={letter} className="card3d__letter">
                {ch}
              </motion.span>
            ))}
          </span>
        </Fragment>
      ))}
    </span>
  );
}

export function Card3D({
  children,
  trigger = "view",
  rise = "swing",
  delay = 0,
  back = false,
  tilt = 1,
  variant = "full",
  shallowWhenWide = false,
  fit = false,
  className = "",
  stageClassName = "",
}: {
  children: ReactNode;
  /** Rise when the envelope opens (the hero card) or when the card scrolls into view. */
  trigger?: "envelope" | "view";
  rise?: keyof typeof RISES;
  /** Extra seconds before rising (to stagger a row of cards). */
  delay?: number;
  /** Show the sage backing card behind. */
  back?: boolean;
  /** Tilt strength (1 = up to about 7 degrees). */
  tilt?: number;
  variant?: ShapedVariant;
  shallowWhenWide?: boolean;
  /** Shrink the card (with its backing card) to fit inside its parent's content box, e.g. a section one screen tall. */
  fit?: boolean;
  /** Class of the card itself (ShapedCard). */
  className?: string;
  /** Class of the outer stage (for sizing and layout). */
  stageClassName?: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const seen = useInView(stageRef, { once: true, amount: 0.3 });
  // data-on-screen on the stage while in view: the sway pauses off screen (CSS), the pointer is ignored
  useOnScreen(stageRef);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const risen = trigger === "envelope" ? envelopeOpen : seen;
  const wait = delay + (trigger === "envelope" ? ENVELOPE_RISE_DELAY : 0);
  const preset = RISES[rise];
  const backRest = BACK_REST[useNarrow() ? "narrow" : "wide"];

  // tilt, -1..1 on each axis, eased by springs
  const tx = useMotionValue(0);
  const ty = useMotionValue(0);
  const sx = useSpring(tx, { stiffness: 50, damping: 16, mass: 1 });
  const sy = useSpring(ty, { stiffness: 50, damping: 16, mass: 1 });
  const rotateY = useTransform(sx, (v) => v * 7 * tilt);
  const rotateX = useTransform(sy, (v) => v * -5 * tilt);

  useEffect(() => {
    if (trigger !== "envelope") return;
    const open = () => setEnvelopeOpen(true);
    if (document.body.classList.contains("invitation-is-open")) open();
    window.addEventListener(ENVELOPE_OPENING_EVENT, open, { once: true });
    return () => window.removeEventListener(ENVELOPE_OPENING_EVENT, open);
  }, [trigger]);

  // fit: scale the stage down (never up) until the card and its askew backing card fit the parent's content box
  useEffect(() => {
    const stage = stageRef.current;
    const parent = stage?.parentElement;
    if (!fit || !stage || !parent) return;
    const measure = () => {
      const css = getComputedStyle(parent);
      const [padT, padR, padB, padL] = ["Top", "Right", "Bottom", "Left"].map((side) =>
        parseFloat(css.getPropertyValue(`padding-${side.toLowerCase()}`)),
      );
      // layout size, unaffected by the scale set here or by the rise animation
      const w = stage.offsetWidth;
      const h = stage.offsetHeight;
      if (!w || !h) return;
      // the stage is centred in the parent's content box (and may be nudged sideways by a CSS translate); the
      // card may use the padding around it, keeping a small gap from the parent's edges
      const gap = 12;
      const shift = parseFloat(getComputedStyle(stage).translate) || 0;
      const centreX = padL + (parent.clientWidth - padL - padR) / 2 + shift;
      const centreY = padT + (parent.clientHeight - padT - padB) / 2;
      const room = {
        left: centreX - gap,
        right: parent.clientWidth - centreX - gap,
        top: centreY - gap,
        bottom: parent.clientHeight - centreY - gap,
      };
      // how far the card reaches from its centre on each side
      const reach = { left: w / 2, right: w / 2, top: h / 2, bottom: h / 2 };
      if (back) {
        // the backing card at rest: turned, enlarged a touch and offset, so its corners reach past the card
        const rest = BACK_REST[window.matchMedia(NARROW_QUERY).matches ? "narrow" : "wide"];
        const turn = (Math.abs(rest.rotate) * Math.PI) / 180;
        const backHalfW = rest.scale * ((w / 2) * Math.cos(turn) + (h / 2) * Math.sin(turn));
        const backHalfH = rest.scale * ((w / 2) * Math.sin(turn) + (h / 2) * Math.cos(turn));
        reach.left = Math.max(reach.left, backHalfW - rest.x);
        reach.right = Math.max(reach.right, backHalfW + rest.x);
        reach.top = Math.max(reach.top, backHalfH - rest.y);
        reach.bottom = Math.max(reach.bottom, backHalfH + rest.y);
      }
      const scale = Math.min(
        1,
        room.left / reach.left,
        room.right / reach.right,
        room.top / reach.top,
        room.bottom / reach.bottom,
      );
      stage.style.setProperty("--card-fit", scale.toFixed(4));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(parent);
    observer.observe(stage);
    measure();
    return () => observer.disconnect();
  }, [fit, back]);

  // once risen and while on screen, with a mouse: follow the pointer. (Touch screens sway in CSS instead, see
  // .card3d__tilt[data-sway]: a rotation the GPU runs on its own, so it costs nothing per frame.)
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !risen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      if (!stage.hasAttribute("data-on-screen")) return;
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
  }, [risen, tx, ty]);

  // each card sways at its own pace, so a row of them never moves in lockstep
  const swayPace = 1 + (delay % 0.5);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={stageRef} className={`card3d-stage ${stageClassName}`.trim()}>
        <motion.div
          className="card3d"
          initial={preset.from}
          animate={risen ? { opacity: 1, y: 0, rotateX: 0, scale: 1 } : undefined}
          transition={{ duration: preset.duration, ease, delay: wait, opacity: { duration: 0.6, delay: wait } }}
        >
          <motion.div
            className="card3d__tilt"
            data-sway={risen ? "" : undefined}
            style={
              {
                rotateX,
                rotateY,
                "--tx": sx,
                "--ty": sy,
                "--sway-y": `${(7 * swayPace).toFixed(2)}s`,
                "--sway-x": `${(9.5 * swayPace).toFixed(2)}s`,
              } as MotionStyle
            }
          >
            {back ? (
              <motion.div
                className="card3d__back"
                aria-hidden="true"
                initial={{ opacity: 0, rotate: 0, x: 0, y: 0, z: -2, scale: 1 }}
                animate={risen ? backRest : undefined}
                transition={{ duration: 1.4, ease, delay: wait + 0.9 }}
              >
                <ShapedCard bare variant={variant} shallowWhenWide={shallowWhenWide} className="card3d__back-card" />
              </motion.div>
            ) : null}

            <motion.div
              className="card3d__front"
              variants={content}
              custom={wait + preset.content}
              initial="hidden"
              animate={risen ? "shown" : "hidden"}
            >
              <ShapedCard variant={variant} shallowWhenWide={shallowWhenWide} className={className}>
                {children}
              </ShapedCard>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </MotionConfig>
  );
}
