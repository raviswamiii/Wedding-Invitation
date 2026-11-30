"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { wedding } from "@/data/wedding";
import { useIntro } from "./IntroProvider";

/*
 * Opening: thick sage-green card doors covered in small pressed leaves, with a 3D "Tap to open" badge across the seam.
 * A tap splits the badge and the doors open slowly like a book, all the way, revealing the hero curtain.
 * All textures are pre-rendered images, so only transforms animate (smooth on phones).
 */

const ASSETS = [
  "/images/textures/paper.webp",
  "/images/opening/emboss-pattern.webp",
  "/images/opening/badge.webp",
  "/images/opening/curtain.webp",
  "/images/opening/valance.webp",
  "/images/opening/pearl.webp",
];

/** Milliseconds after the tap. */
const HERO_STARTS_AT = 2600;
const DOORS_REMOVED_AT = 5800;
const DOOR_SECONDS = 5.2;

/*
 * On screen a turning door looks as wide as cos(angle), which shrinks fastest near the end of the turn.
 * So instead of easing the angle, we ease the visible width (slow start, slow finish) and convert it back to angles.
 * The door then narrows evenly and gently all the way to the edge, with no rush at the end.
 */
const DOOR_STEPS = 30;
const DOOR_ANGLES = Array.from({ length: DOOR_STEPS + 1 }, (_, i) => {
  const p = i / DOOR_STEPS;
  const eased = -(Math.cos(Math.PI * p) - 1) / 2;
  const width = Math.min(1, Math.max(0, 1 - eased));
  return Math.round(((Math.acos(width) * 180) / Math.PI) * 100) / 100;
}).concat(96);
const SAGE = "#8e9a7b";
/** Card thickness. */
const EDGE = "clamp(7px, 0.9vw, 12px)";

type Phase = "idle" | "opening" | "done";

/** Sage card face: pressed olive sprays in a staggered (half-drop) pattern that runs across both doors. */
const cardFace = (left: boolean): CSSProperties => ({
  backgroundColor: SAGE,
  backgroundImage:
    "url(/images/opening/emboss-pattern.webp), url(/images/textures/paper.webp)",
  // Tile width comes from --pattern (set on the door): smaller tiles on phones mean smaller, more numerous sprigs.
  backgroundSize: "var(--pattern) auto, 480px 480px",
  backgroundPosition: left ? "0 0, 0 0" : "-50vw 0, 0 0",
  backgroundRepeat: "repeat, repeat",
  boxShadow:
    "inset 0 2px 0 rgb(255 255 255 / 0.22), inset 0 -3px 6px rgb(30 38 24 / 0.25)",
});

/** Cut edge of thick card stock: a cream core with soft shading. */
const CARD_EDGE: CSSProperties = {
  backgroundImage:
    "linear-gradient(90deg, rgb(190 180 155) 0%, rgb(246 240 226) 35%, rgb(236 228 210) 65%, rgb(176 166 140) 100%), url(/images/textures/paper.webp)",
  backgroundSize: "100% 100%, 480px 480px",
};

/** Die-cut scalloped cartouche of thick card stock (cut edge, scroll border, printed fleurs). Each door holds one half, so it splits down the seam. */
function Badge({ label }: { label: string }) {
  return (
    <span className="relative block size-full [filter:drop-shadow(0_1px_1px_rgb(24_31_19/0.35))_drop-shadow(0_6px_10px_rgb(24_31_19/0.22))]">
      <span
        className="absolute inset-0 bg-contain bg-no-repeat"
        style={{ backgroundImage: "url(/images/opening/badge.webp)" }}
      />
      {/* Same paper grain as the card, clipped to the badge, so it reads as a real paper seal */}
      <span
        aria-hidden="true"
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: "url(/images/textures/paper.webp)",
          backgroundSize: "240px 240px",
          maskImage: "url(/images/opening/badge.webp)",
          maskSize: "contain",
          maskRepeat: "no-repeat",
          WebkitMaskImage: "url(/images/opening/badge.webp)",
          WebkitMaskSize: "contain",
          WebkitMaskRepeat: "no-repeat",
        }}
      />
      <span className="absolute inset-x-[20%] bottom-[43.5%] top-[41.5%] flex items-center justify-center whitespace-nowrap text-center font-caps text-[clamp(0.62rem,1.4vw,0.74rem)] uppercase leading-none tracking-[0.12em] text-umber/85 [text-shadow:0_1px_0_rgb(255_255_255/0.9),0_-1px_0_rgb(75_58_46/0.22)]">
        {label}
      </span>
    </span>
  );
}

function Door({
  side,
  open,
  label,
}: {
  side: "left" | "right";
  open: boolean;
  label: string;
}) {
  const left = side === "left";
  const seam = left ? "right" : "left";
  return (
    <motion.div
      className={`absolute inset-y-0 ${left ? "left-0 origin-left" : "right-0 origin-right"} w-[calc(50%+1px)] transform-3d will-change-transform`}
      initial={false}
      animate={{ rotateY: open ? DOOR_ANGLES.map((a) => (left ? -a : a)) : 0 }}
      transition={{ duration: DOOR_SECONDS, ease: "linear", delay: 0.25 }}
    >
      {/* Front of the card */}
      <div
        className="absolute inset-0 overflow-hidden backface-hidden [--pattern:180px] md:[--pattern:clamp(340px,36vw,520px)]"
        style={cardFace(left)}
      >
        {/* Where the two covers meet: a rounded card edge (lit on one side, shaded on the other) and a hairline gap */}
        {left ? (
          <>
            <div className="absolute inset-y-0 right-0 w-px bg-[rgb(24_31_19/0.6)]" />
            <div className="absolute inset-y-0 right-px w-[5px] bg-linear-to-l from-[rgb(30_38_24/0.38)] to-transparent" />
            <div className="absolute inset-y-0 right-[6px] w-12 bg-linear-to-l from-[rgb(30_38_24/0.12)] to-transparent" />
          </>
        ) : (
          <>
            <div className="absolute inset-y-0 left-0 w-[2px] bg-[rgb(246_248_232/0.32)]" />
            <div className="absolute inset-y-0 left-[2px] w-[5px] bg-linear-to-r from-[rgb(246_248_232/0.16)] to-transparent" />
            <div className="absolute inset-y-0 left-[7px] w-10 bg-linear-to-r from-[rgb(30_38_24/0.07)] to-transparent" />
          </>
        )}
        {/* Half of the badge; the other half is on the other door */}
        <div
          className="absolute top-1/2 aspect-[756/1002] w-[clamp(140px,19vw,190px)]"
          style={{
            [seam]: 0,
            transform: `translate(${left ? "50%" : "-50%"}, -50%)`,
          }}
        >
          <Badge label={label} />
        </div>
        {/* Light falls off as the cover turns */}
        <motion.div
          className="absolute inset-0 bg-[rgb(30_38_24)]"
          initial={false}
          animate={{ opacity: open ? [0, 0.3, 0.5] : 0 }}
          transition={{ duration: DOOR_SECONDS, delay: 0.25 }}
        />
      </div>

      {/* Visible thickness while the card turns */}
      <div
        className="absolute inset-y-0"
        style={{
          ...CARD_EDGE,
          [seam]: 0,
          width: EDGE,
          transformOrigin: `${seam} center`,
          transform: `rotateY(${left ? -90 : 90}deg)`,
        }}
      />

      {/* Inside of the card, set back by the card thickness */}
      <div
        className="absolute inset-0 backface-hidden"
        style={{
          transform: `rotateY(180deg) translateZ(${EDGE})`,
          backgroundColor: "#efe6d6",
          backgroundImage: "url(/images/textures/paper.webp)",
          backgroundSize: "480px 480px",
        }}
      >
        <div
          className={`absolute inset-y-0 ${left ? "left-0 bg-linear-to-r" : "right-0 bg-linear-to-l"} w-1/3 from-[rgb(75_58_46/0.2)] to-transparent`}
        />
      </div>
    </motion.div>
  );
}

export function CardOpening() {
  const { open, startMusic } = useIntro();
  const { opening } = wedding;
  const [phase, setPhase] = useState<Phase>("idle");
  const [ready, setReady] = useState(false);
  const timers = useRef<number[]>([]);
  const sealed = phase !== "done";
  const isOpening = phase === "opening";

  // Load every texture before showing the doors, so the first tap never stutters.
  useEffect(() => {
    let alive = true;
    const load = (src: string) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = src;
      });
    const fallback = window.setTimeout(() => alive && setReady(true), 4000);
    void Promise.all(ASSETS.map(load)).then(() => {
      if (alive) setReady(true);
    });
    return () => {
      alive = false;
      window.clearTimeout(fallback);
    };
  }, []);

  // Always start at the top, and keep the page still until the doors are gone.
  useEffect(() => {
    if ("scrollRestoration" in window.history)
      window.history.scrollRestoration = "manual";
  }, []);

  useEffect(() => {
    if (!sealed) return;
    const { style } = document.documentElement;
    const previous = style.overflow;
    style.overflow = "hidden";
    return () => {
      style.overflow = previous;
    };
  }, [sealed]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((id) => window.clearTimeout(id));
  }, []);

  function begin() {
    if (phase !== "idle" || !ready) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    startMusic();
    setPhase("opening");
    timers.current.push(
      window.setTimeout(open, HERO_STARTS_AT),
      window.setTimeout(() => setPhase("done"), DOORS_REMOVED_AT),
    );
  }

  return (
    <AnimatePresence>
      {sealed && (
        <motion.div
          key="opening"
          className="fixed inset-0 z-[90] overflow-hidden perspective-[2600px]"
          // Sage fill from the first frame, so the hero curtain never shows while the card textures load.
          style={{ backgroundColor: phase === "idle" ? SAGE : "transparent" }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
        >
          {/* The card is drawn from the very first frame (its textures are preloaded in the page head) */}
          <div className="absolute inset-0 transform-3d">
            <Door side="left" open={isOpening} label={opening.tapLabel} />
            <Door side="right" open={isOpening} label={opening.tapLabel} />
          </div>

          <button
            type="button"
            onClick={begin}
            disabled={phase !== "idle"}
            aria-label={opening.openLabel}
            className="absolute inset-0 z-20 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-8 focus-visible:outline-paper"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
