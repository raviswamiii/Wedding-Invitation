"use client";

import { getImageProps } from "next/image";
import { motion, MotionConfig, type Variants } from "motion/react";
import { Birds } from "@/components/ui/Birds";
import { item, Letters } from "@/components/ui/Card3D";
import { Reveal } from "@/components/ui/Reveal";
import { wedding } from "@/data/wedding";
import { coupleDisplayNames, formatLongDate } from "@/utils/date";

/** The terrace painting, landscape on wide screens and a tall crop on phones. */
function ClosingArt() {
  const { closingView, closingViewTall } = wedding.images;
  const common = { alt: "", sizes: "100vw", loading: "eager" as const };
  const {
    props: { srcSet: wide },
  } = getImageProps({ ...common, ...closingView });
  const {
    props: { srcSet: tall, ...rest },
  } = getImageProps({ ...common, ...closingViewTall });
  return (
    <picture>
      <source media="(orientation: landscape)" srcSet={wide} />
      <source srcSet={tall} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- decorative, alt="" comes from getImageProps */}
      <img {...rest} draggable={false} />
    </picture>
  );
}

/** The closing lines appear one after another as they scroll into view. */
const lines: Variants = {
  hidden: {},
  shown: { transition: { delayChildren: 0.2, staggerChildren: 0.18 } },
};

/** The title rises letter by letter. */
const title: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.04 } },
};

/**
 * Closing: the lake from a palm-lined terrace fills the screen, softly fading in from the paper above. The closing
 * words sit in its sky, on a soft haze of light so they read clearly; the title rises letter by letter. A quiet line
 * of names, hashtag and date closes the page.
 */
export function ClosingSection() {
  const { closing, couple, site, weddingDate } = wedding;
  const names = coupleDisplayNames(couple.partnerOne, couple.partnerTwo);
  const date = formatLongDate(weddingDate, site);

  return (
    <section className="closing" id="closing" aria-labelledby="closing-title">
      <Reveal variant="fade" className="closing-view kenburns">
        <ClosingArt />
        <Birds seed={4} />
      </Reveal>

      <div className="closing-stage">
        <MotionConfig reducedMotion="user">
          <motion.div
            className="closing-text"
            variants={lines}
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, amount: 0.4 }}
          >
            <motion.p variants={item} className="eyebrow-caps">
              {closing.eyebrow}
            </motion.p>
            <motion.h2 variants={title} id="closing-title" className="closing-title" aria-label={closing.title}>
              <Letters text={closing.title} />
            </motion.h2>
            <motion.p variants={item} className="closing-message">
              {closing.message}
            </motion.p>
            <motion.p variants={item} className="closing-signature">
              {names}
            </motion.p>
            <motion.p variants={item} className="closing-date">
              {date}
            </motion.p>
          </motion.div>
        </MotionConfig>
      </div>

      <footer className="closing-footer">
        <span>{names}</span>
        <span className="gold-dot" aria-hidden="true" />
        <span>{couple.hashtag}</span>
        <span className="gold-dot" aria-hidden="true" />
        <span>{date}</span>
      </footer>
    </section>
  );
}
