"use client";

import { useRef } from "react";
import { getImageProps } from "next/image";
import { motion, MotionConfig, type Variants } from "motion/react";
import { Birds } from "@/components/ui/Birds";
import { item, Letters } from "@/components/ui/Card3D";
import { Reveal } from "@/components/ui/Reveal";
import { wedding } from "@/data/wedding";
import { coupleDisplayNames, dateParts, formatLongDate } from "@/utils/date";
import { useOnScreen } from "@/utils/useOnScreen";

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

/** A small line-drawn lotus between two fine rules fading out at their ends. */
function LotusRule() {
  return (
    <span className="closing-lotus" aria-hidden="true">
      <svg viewBox="0 0 40 24" width="40" height="24">
        <path d="M20 3c-3.4 4.4-4.2 9.4 0 15 4.2-5.6 3.4-10.6 0-15Z" />
        <path d="M20 18c-5-1-9-5-10.5-11 5.5 1 8.8 5 10.5 11Z" />
        <path d="M20 18c5-1 9-5 10.5-11-5.5 1-8.8 5-10.5 11Z" />
        <path d="M20 19c-6 .8-12-1-16.5-5 6-.6 12 1.4 16.5 5Z" />
        <path d="M20 19c6 .8 12-1 16.5-5-6-.6-12 1.4-16.5 5Z" />
      </svg>
    </span>
  );
}

/** A fine swash under the place name: two rules curling in towards a small diamond. */
function Flourish() {
  const half = "M6 12H138c10 0 14-6 9-9s-10 3-4 6c4 2 10 3 19 3h6";
  return (
    <svg className="closing-flourish" viewBox="0 0 360 24" aria-hidden="true">
      <path d={half} />
      <path d={half} transform="translate(360 0) scale(-1 1)" />
      <path d="M180 6l6 6-6 6-6-6Z" />
      <circle cx="180" cy="12" r="1.4" className="closing-flourish__bead" />
    </svg>
  );
}

/** The closing lines appear one after another as they scroll into view. */
const lines: Variants = {
  hidden: {},
  shown: { transition: { delayChildren: 0.2, staggerChildren: 0.18 } },
};

/** The title: its small lead line, then the place name. */
const heading: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.3 } },
};

/** The place name rises letter by letter. */
const word: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.07 } },
};

/** The light band appears once the letters have risen (its sweep is a CSS animation). */
const sheen: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { delay: 0.5, duration: 0.6 } },
};

/**
 * Closing: the lake from a palm-lined terrace fills the screen, softly fading in from the paper above. The closing
 * words sit over it on a soft haze of light so they read clearly, in navy ink with fine antique-gold line ornaments:
 * a lotus rule, the thanks, "See you in" in spaced capitals, the place name in a large flowing script (rising letter
 * by letter, then a band of light sweeping across it now and then), a swash, the message, the names, a second lotus
 * rule and the date. A quiet line of names, hashtag and date closes the page.
 */
export function ClosingSection() {
  const { closing, couple, site, weddingDate } = wedding;
  // the sheen's sweep runs only while the word is on screen (data-on-screen)
  const sheenRef = useRef<HTMLSpanElement>(null);
  useOnScreen(sheenRef);
  const names = coupleDisplayNames(couple.partnerOne, couple.partnerTwo);
  const date = formatLongDate(weddingDate, site);
  const parts = dateParts(weddingDate, site);
  // "See you in Udaipur": the last word set large, the words before it as a small lead line
  const titleWords = closing.title.trim().split(/\s+/);
  const place = titleWords[titleWords.length - 1];
  const lead = titleWords.slice(0, -1).join(" ");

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
            <motion.div variants={item}>
              <LotusRule />
            </motion.div>
            <motion.p variants={item} className="eyebrow-caps">
              {closing.eyebrow}
            </motion.p>
            <motion.h2 variants={heading} id="closing-title" className="closing-title" aria-label={closing.title}>
              {lead ? (
                <motion.span variants={item} className="closing-title__lead" aria-hidden="true">
                  {lead}
                </motion.span>
              ) : null}
              <motion.span variants={word} className="closing-title__word">
                <Letters text={place} />
                {/* a band of light that sweeps across the word now and then */}
                <motion.span ref={sheenRef} variants={sheen} className="closing-title__sheen" aria-hidden="true">
                  {place}
                </motion.span>
              </motion.span>
            </motion.h2>
            <motion.div variants={item} className="closing-divider">
              <Flourish />
            </motion.div>
            <motion.p variants={item} className="closing-message">
              {closing.message}
            </motion.p>
            <motion.p variants={item} className="closing-signature">
              {names}
            </motion.p>
            <motion.div variants={item} className="closing-lotus-foot">
              <LotusRule />
            </motion.div>
            <motion.p variants={item} className="closing-date">
              <time dateTime={weddingDate}>
                {[parts.weekday, parts.day, parts.month, parts.year].join(" · ")}
              </time>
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
