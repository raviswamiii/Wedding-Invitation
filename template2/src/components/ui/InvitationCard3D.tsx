"use client";

import { motion } from "motion/react";
import { Card3D, group, item, Letters, letter, raised, rule } from "@/components/ui/Card3D";
import { Ornament } from "@/components/ui/ShapedCard";
import { wedding } from "@/data/wedding";
import { dateParts, formatTime } from "@/utils/date";

/**
 * The invitation card found in the envelope, as a layered 3D suite (see Card3D): it swings up as the envelope opens,
 * then its lines appear in turn, the names rising letter by letter in a raised arched panel. Vertical on phones and
 * tall screens; on wide screens the names and the details sit side by side.
 */
export function InvitationCard3D() {
  const { couple, hero, location, site, venue, weddingDate } = wedding;
  const date = dateParts(weddingDate, site);
  const time = formatTime(weddingDate, site);

  return (
    <Card3D trigger="envelope" back fit shallowWhenWide className="invite-card__panel" stageClassName="invite3d">
      <div className="invite3d__side invite3d__side--names">
        <motion.p variants={item} className="invite-card__preface">
          {hero.preface}
        </motion.p>

        <motion.div variants={raised} className="card3d__raised">
          <h1
            id="invite-card-names"
            className="invite-card__names"
            aria-label={`${couple.partnerOne.firstName} and ${couple.partnerTwo.firstName}`}
          >
            <Letters text={couple.partnerOne.firstName} />
            <motion.span variants={letter} className="invite-card__amp" aria-hidden="true">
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
        <motion.time variants={group} className="invite-card__date" dateTime={weddingDate}>
          <motion.span variants={item} className="invite-card__date-side">
            {date.weekday}
          </motion.span>
          <motion.span variants={rule} className="invite-card__date-rule" aria-hidden="true" />
          <motion.span variants={item} className="invite-card__date-middle">
            <span className="invite-card__date-side">{date.month}</span>
            <span className="invite-card__date-day">{date.day}</span>
            <span className="invite-card__date-side">{date.year}</span>
          </motion.span>
          <motion.span variants={rule} className="invite-card__date-rule" aria-hidden="true" />
          <motion.span variants={item} className="invite-card__date-side">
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
    </Card3D>
  );
}
