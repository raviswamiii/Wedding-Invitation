"use client";

import { useState } from "react";
import Image from "next/image";
import { wedding } from "@/data/wedding";
import { coupleName, formatFullDate, venueLocation } from "@/lib/wedding";

export function InvitationCover({ onOpen }: { onOpen: () => void }) {
  const [opening, setOpening] = useState(false);

  function open() {
    if (opening) return;
    setOpening(true);
    onOpen();
  }

  return (
    <div className={`invitation-cover${opening ? " is-opening" : ""}`}>
      <div className="cover-grain" aria-hidden="true" />
      <div className="cover-portrait" aria-hidden="true">
        <Image src={wedding.images.coast} alt="" fill priority sizes="(max-width: 700px) 100vw, 80vw" />
        <span className="cover-portrait__wash" />
      </div>
      <div className="cover-topline">
        <span>{venueLocation(wedding.venue)}</span>
        <span>{formatFullDate(wedding.weddingDate, wedding.locale, wedding.timeZone)}</span>
      </div>

      <div className="cover-envelope-stage">
        <div className="cover-letter">
          <p className="cover-letter__eyebrow">A celebration by the sea</p>
          <p className="cover-letter__names">{coupleName(wedding.couple)}</p>
          <span className="cover-letter__rule" aria-hidden="true">✦</span>
          <p className="cover-letter__date">{formatFullDate(wedding.weddingDate, wedding.locale, wedding.timeZone)}</p>
        </div>
        <div className="cover-envelope" aria-hidden="true">
          <div className="cover-envelope__back" />
          <div className="cover-envelope__card">
            <span className="cover-envelope__monogram">{wedding.couple.partnerOne[0]} <i>×</i> {wedding.couple.partnerTwo[0]}</span>
          </div>
          <div className="cover-envelope__flap" />
          <div className="cover-envelope__front" />
          <div className="cover-ribbon cover-ribbon--horizontal" />
          <div className="cover-ribbon cover-ribbon--vertical" />
          <div className="cover-bow">
            <span className="cover-bow__loop cover-bow__loop--left" />
            <span className="cover-bow__loop cover-bow__loop--right" />
            <span className="cover-bow__tail cover-bow__tail--left" />
            <span className="cover-bow__tail cover-bow__tail--right" />
            <span className="cover-bow__knot" />
          </div>
        </div>
        <button className="cover-open-button" type="button" onClick={open} aria-label={wedding.invitation.coverHint}>
          <span className="cover-open-button__ring" aria-hidden="true">↗</span>
          <span>{wedding.invitation.coverHint}</span>
        </button>
      </div>
      <div className="cover-bottomline">
        <span>Kindly join us</span>
        <span>{wedding.venue.name}</span>
      </div>
    </div>
  );
}
