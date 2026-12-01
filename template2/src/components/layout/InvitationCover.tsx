"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { wedding } from "@/data/wedding";

type CoverPhase = "idle" | "untying" | "opening";

const UNTYING_MS = 1200;
const OPENING_MS = 1100;

/**
 * Full-screen layered cotton-paper envelope tied vertically with a silk satin ribbon & 5-part bow.
 * Clicking the vertical ribbon unties the bow visibly first; once untied, the top flap lifts up
 * and the bottom pocket slides completely down to unveil the Hero section beneath.
 */
export function InvitationCover({ onOpened }: { onOpened: () => void }) {
  const [phase, setPhase] = useState<CoverPhase>("idle");
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const id of timers) window.clearTimeout(id);
    };
  }, []);

  function handleUntie() {
    if (phase !== "idle") return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setPhase("opening");
      timersRef.current.push(window.setTimeout(onOpened, 80));
      return;
    }

    setPhase("untying");
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase("opening");
      }, UNTYING_MS),
    );
    timersRef.current.push(
      window.setTimeout(() => {
        onOpened();
      }, UNTYING_MS + OPENING_MS),
    );
  }

  const { images, opening } = wedding;

  return (
    <div
      className={`invitation-cover${phase !== "idle" ? ` is-${phase}` : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={opening.openLabel}
    >
      {/* Bottom Envelope Part: coastal pocket + left floral wing + right & bottom folds */}
      <div className="cover-bottom-part" aria-hidden="true">
        <div className="cover-pocket-coast">
          <Image
            src={images.coastalVilla.src}
            alt=""
            fill
            priority
            sizes="100vw"
          />
          <div className="cover-pocket-coast__grain" />
        </div>

        <div className="cover-wing cover-wing--left">
          <div className="cover-wing__paper" />
          <Image
            src={images.florals.src}
            alt=""
            width={images.florals.width}
            height={images.florals.height}
            priority
            className="cover-wing__florals"
          />
        </div>

        <div className="cover-wing cover-wing--right">
          <div className="cover-wing__paper" />
        </div>

        <div className="cover-bottom-fold">
          <div className="cover-bottom-fold__paper" />
        </div>
      </div>

      {/* Top Envelope Flap: full-width textured cream cardstock + olive canopy + scalloped cut edge */}
      <div className="cover-top-part" aria-hidden="true">
        <div className="cover-top-flap">
          <div className="cover-top-flap__paper" />
          <Image
            src={images.oliveBranch.src}
            alt=""
            width={images.oliveBranch.width}
            height={images.oliveBranch.height}
            priority
            className="cover-top-flap__olive"
          />
          <Image
            src={images.floralCluster.src}
            alt=""
            width={images.floralCluster.width}
            height={images.floralCluster.height}
            priority
            className="cover-top-flap__florals"
          />
        </div>
        <div className="cover-top-scallop" />
      </div>

      {/* Vertically Aligned Silk Satin Ribbon & Multi-Part 3D Bow */}
      <div className="cover-ribbon-assembly">
        <div className="cover-ribbon-strap cover-ribbon-strap--top" aria-hidden="true" />
        <div className="cover-ribbon-strap cover-ribbon-strap--bottom" aria-hidden="true" />

        <div className="cover-bow-assembly" aria-hidden="true">
          <Image
            src={images.bowTailLeft.src}
            alt=""
            width={images.bowTailLeft.width}
            height={images.bowTailLeft.height}
            priority
            className="bow-part bow-tail-left"
          />
          <Image
            src={images.bowTailRight.src}
            alt=""
            width={images.bowTailRight.width}
            height={images.bowTailRight.height}
            priority
            className="bow-part bow-tail-right"
          />
          <Image
            src={images.bowLoopLeft.src}
            alt=""
            width={images.bowLoopLeft.width}
            height={images.bowLoopLeft.height}
            priority
            className="bow-part bow-loop-left"
          />
          <Image
            src={images.bowLoopRight.src}
            alt=""
            width={images.bowLoopRight.width}
            height={images.bowLoopRight.height}
            priority
            className="bow-part bow-loop-right"
          />
          <Image
            src={images.bowKnot.src}
            alt=""
            width={images.bowKnot.width}
            height={images.bowKnot.height}
            priority
            className="bow-part bow-knot"
          />
        </div>

        <button
          type="button"
          className="cover-ribbon-trigger"
          onClick={handleUntie}
          aria-label={opening.openLabel}
          disabled={phase !== "idle"}
        >
          <span className="cover-tap-pill">{opening.tapLabel}</span>
        </button>
      </div>
    </div>
  );
}
