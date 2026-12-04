"use client";

import { getImageProps } from "next/image";
import { motion } from "motion/react";
import { Birds } from "@/components/ui/Birds";
import { Card3D, item, Letters, raised } from "@/components/ui/Card3D";
import { Ornament } from "@/components/ui/ShapedCard";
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

/**
 * Closing: the lake from a palm-lined terrace fills the screen, softly fading in from the paper above,
 * with the layered 3D card in the middle (see Card3D): it swings up as it scrolls into view, the title rising letter
 * by letter in a raised panel. A quiet line of names, hashtag and date closes the page.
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
        <Card3D back className="closing-card" stageClassName="closing-card-reveal closing3d">
          <motion.p variants={item} className="eyebrow-caps">
            {closing.eyebrow}
          </motion.p>
          <motion.div variants={raised} className="card3d__raised">
            <h2 id="closing-title" className="closing-title" aria-label={closing.title}>
              <Letters text={closing.title} />
            </h2>
          </motion.div>
          <motion.div variants={item}>
            <Ornament />
          </motion.div>
          <motion.p variants={item} className="closing-message">
            {closing.message}
          </motion.p>
          <motion.p variants={item} className="closing-signature">
            {names}
          </motion.p>
          <motion.p variants={item} className="closing-date">
            {date}
          </motion.p>
        </Card3D>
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
