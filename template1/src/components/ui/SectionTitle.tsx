"use client";

import { motion, type Variants } from "motion/react";
import { Fragment } from "react";
import { EASE_SOFT, fadeUp, staggerContainer } from "@/lib/motion";
import { cx } from "@/utils/cx";

const grow: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  show: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 1.2, ease: EASE_SOFT },
  },
};

/** Short soft rules around a small gold diamond. */
export function Ornament({ className }: { className?: string }) {
  return (
    <motion.div
      variants={grow}
      className={cx("flex items-center gap-3", className)}
      aria-hidden="true"
    >
      <span className="h-px w-12 bg-linear-to-r from-transparent to-gold/60" />
      <span className="size-1.5 rotate-45 bg-gold/80" />
      <span className="h-px w-12 bg-linear-to-l from-transparent to-gold/60" />
    </motion.div>
  );
}

const unfold: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.028 } },
};

const letter: Variants = {
  hidden: { opacity: 0, y: "0.45em", rotateX: -60 },
  show: {
    opacity: 1,
    y: "0em",
    rotateX: 0,
    transition: { duration: 0.8, ease: EASE_SOFT },
  },
};

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: SectionTitleProps) {
  const centered = align === "center";
  return (
    <motion.div
      className={cx(
        centered ? "mx-auto text-center" : "text-left",
        "max-w-3xl",
        className,
      )}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={staggerContainer(0.14)}
    >
      {eyebrow ? (
        <motion.p
          variants={fadeUp}
          className="font-caps text-xs uppercase tracking-[0.32em] text-umber md:text-sm"
        >
          {eyebrow}
        </motion.p>
      ) : null}
      {/* The title unfolds letter by letter; each word stays whole so lines never break mid-word */}
      <motion.h2
        variants={unfold}
        aria-label={title}
        className="mt-3 font-display text-[clamp(2.6rem,5vw,4.6rem)] font-medium leading-[1.05] text-cocoa"
      >
        {title.split(" ").map((word, w, words) => (
          <Fragment key={`${word}-${w}`}>
            <span aria-hidden="true" className="inline-block whitespace-nowrap">
              {[...word].map((char, c) => (
                <motion.span key={c} variants={letter} className="inline-block">
                  {char}
                </motion.span>
              ))}
            </span>
            {w < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </motion.h2>
      <Ornament
        className={cx("mt-5", centered ? "justify-center" : "justify-start")}
      />
      {subtitle ? (
        <motion.p
          variants={fadeUp}
          className="mt-5 font-body text-lg italic text-umber md:text-xl"
        >
          {subtitle}
        </motion.p>
      ) : null}
    </motion.div>
  );
}
