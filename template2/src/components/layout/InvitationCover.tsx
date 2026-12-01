"use client";

import { useState } from "react";
import Image from "next/image";
import { wedding } from "@/data/wedding";
import { coupleDisplayNames, formatLongDate } from "@/utils/date";

/**
 * Tactile diagonal cotton-paper envelope tied with a silk satin ribbon & bow.
 * On tap, the bow unties, the scalloped flap folds open in 3D, and the envelope glides away
 * to reveal the thick scalloped invitation card beneath.
 */
export function InvitationCover({ onOpen }: { onOpen: () => void }) {
  const [opening, setOpening] = useState(false);
  const names = coupleDisplayNames(
    wedding.couple.partnerOne,
    wedding.couple.partnerTwo,
  );
  const formattedDate = formatLongDate(wedding.weddingDate, wedding.site);

  function handleOpen() {
    if (opening) return;
    setOpening(true);
    onOpen();
  }

  return (
    <div className={`invitation-cover${opening ? " is-opening" : ""}`}>
      <Image
        src={wedding.images.oliveBranch.src}
        alt=""
        width={wedding.images.oliveBranch.width}
        height={wedding.images.oliveBranch.height}
        priority
        aria-hidden="true"
        className="cover-backdrop-olive"
      />
      <Image
        src={wedding.images.floralCluster.src}
        alt=""
        width={wedding.images.floralCluster.width}
        height={wedding.images.floralCluster.height}
        priority
        aria-hidden="true"
        className="cover-backdrop-florals"
      />

      <div className="cover-envelope-stage">
        {/* Thick card nestled inside the envelope, rising gently as the flap opens */}
        <div className="cover-inner-card" aria-hidden="true">
          <p className="eyebrow-caps">{wedding.opening.eyebrow}</p>
          <p className="cover-inner-card__names">{names}</p>
          <p className="cover-inner-card__meta">{formattedDate}</p>
        </div>

        <div className="cover-envelope-shell" aria-hidden="true">
          <div className="cover-envelope-pocket">
            <div className="cover-envelope-liner">
              <Image
                src={wedding.images.coastalVilla.src}
                alt=""
                fill
                priority
                sizes="(max-width: 640px) 92vw, 460px"
              />
            </div>
            <div className="cover-pocket-fold" />
          </div>

          <div className="cover-flap-pivot">
            <div className="cover-flap-paper" />
          </div>

          <div className="cover-satin-band" />
          <div className="cover-satin-bow">
            <Image
              src={wedding.images.satinBow.src}
              alt=""
              width={wedding.images.satinBow.width}
              height={wedding.images.satinBow.height}
              priority
            />
          </div>
        </div>

        <button
          type="button"
          className="cover-open-trigger"
          onClick={handleOpen}
          aria-label={wedding.opening.openLabel}
        >
          <span className="cover-tap-pill">{wedding.opening.tapLabel}</span>
        </button>
      </div>
    </div>
  );
}
