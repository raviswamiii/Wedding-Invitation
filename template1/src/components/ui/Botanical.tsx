"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { wedding } from "@/data/wedding";
import { EASE_SOFT } from "@/lib/motion";
import type { FloralName } from "@/types/wedding";
import { cx } from "@/utils/cx";

interface BotanicalProps {
  name: FloralName;
  className?: string;
  /** Turn the painting, in degrees. */
  rotate?: number;
  /** Mirror the painting left to right. */
  flip?: boolean;
  /** Point the branch sways around, as a CSS transform-origin. Usually the end of the stem. */
  pivot?: string;
  /** How far it sways each way, in degrees. */
  sway?: number;
  /** Seconds for one full sway. */
  duration?: number;
  /** Seconds to offset the sway, so branches don't move in step. */
  delay?: number;
  /** Pixels the branch drifts while scrolling past, for depth. */
  parallax?: number;
  sizes?: string;
  preload?: boolean;
}

/** A watercolour branch that sways gently in a breeze and drifts with scroll. */
export function Botanical({
  name,
  className,
  rotate = 0,
  flip = false,
  pivot = "50% 100%",
  sway = 1.8,
  duration = 7,
  delay = 0,
  parallax = 0,
  sizes = "(min-width: 1024px) 30vw, 50vw",
  preload = false,
}: BotanicalProps) {
  const ref = useRef<HTMLDivElement>(null);
  const image = wedding.images.florals[name];
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [parallax, -parallax]);

  const swayStyle = {
    transformOrigin: pivot,
    "--sway-from": `${-sway}deg`,
    "--sway-to": `${sway}deg`,
    "--sway-duration": `${duration}s`,
    "--sway-delay": `${-delay}s`,
  } as CSSProperties;

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className={cx(
        "pointer-events-none select-none will-change-transform",
        className,
      )}
      style={{ y }}
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 1.8, ease: EASE_SOFT }}
    >
      <div style={{ rotate: `${rotate}deg`, scale: flip ? "-1 1" : undefined }}>
        <div className="animate-sway" style={swayStyle}>
          <Image
            src={image.src}
            alt=""
            width={image.width}
            height={image.height}
            sizes={sizes}
            preload={preload}
            draggable={false}
            className="h-auto w-full drop-shadow-[0_10px_12px_rgb(75_58_46/0.12)]"
          />
        </div>
      </div>
    </motion.div>
  );
}
