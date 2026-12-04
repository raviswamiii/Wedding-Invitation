"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Birds } from "@/components/ui/Birds";
import { Card3D, item, Letters, raised } from "@/components/ui/Card3D";
import { Ornament } from "@/components/ui/ShapedCard";
import { Reveal } from "@/components/ui/Reveal";
import { wedding } from "@/data/wedding";

/**
 * Venue: a wide painting of Lake Pichola from the palace, fading softly into the paper, with the layered 3D card
 * (see Card3D) resting on its lower part. It swings up as it scrolls into view: the palace's name rises letter by
 * letter in a raised panel, then the address and how guests arrive. On wide screens the name and the arrival notes
 * sit side by side.
 */
export function VenueSection() {
  const { images, venue } = wedding;
  const view = images.venueView;

  return (
    <section className="venue" id="venue" aria-labelledby="venue-title">
      <Reveal variant="fade" className="venue-view kenburns">
        <Image src={view.src} alt={view.alt} fill sizes="100vw" loading="eager" />
        <Birds seed={3} />
      </Reveal>

      <div className="venue-card-wrap">
        <Card3D back shallowWhenWide className="venue-card" stageClassName="venue3d">
          <div className="venue3d__side venue3d__side--name">
            <motion.p variants={item} className="eyebrow-caps">
              {venue.eyebrow}
            </motion.p>
            <motion.div variants={raised} className="card3d__raised">
              <h2 id="venue-title" className="section-title venue3d__title" aria-label={venue.venue.name}>
                <Letters text={venue.venue.name} />
              </h2>
            </motion.div>
            <motion.p variants={item} className="venue-address">
              {venue.venue.address}
            </motion.p>
          </div>

          <div className="venue3d__side venue3d__side--arrival">
            <motion.div variants={item} className="venue3d__ornament">
              <Ornament />
            </motion.div>
            <dl className="venue-arrival">
              {venue.arrival.map((note) => (
                <motion.div key={note.label} variants={item}>
                  <dt>{note.label}</dt>
                  <dd>{note.detail}</dd>
                </motion.div>
              ))}
            </dl>
          </div>
        </Card3D>
      </div>
    </section>
  );
}
