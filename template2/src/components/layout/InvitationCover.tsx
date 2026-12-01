"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { SilkRibbon } from "@/components/layout/SilkRibbon";
import { wedding } from "@/data/wedding";

type CoverPhase = "idle" | "opening";

const OPENING_MS = 2400;

/**
 * Full-screen cotton-paper envelope:
 * - Top V-shaped flap that hinges and lifts upward in 3D when opened.
 * - Bottom M-shaped pocket that slides down.
 * - Interactive ivory silk satin ribbon & bow (`SilkRibbon`) that unties visibly
 *   via drag/pull or tap before the envelope begins opening.
 */
export function InvitationCover({ onOpened }: { onOpened: () => void }) {
  const [phase, setPhase] = useState<CoverPhase>("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleRibbonUntied = useCallback(() => {
    if (phase !== "idle") return;
    setPhase("opening");

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timerRef.current = window.setTimeout(onOpened, reduced ? 80 : OPENING_MS);
  }, [onOpened, phase]);

  const { images, opening } = wedding;

  return (
    <div
      className={`invitation-cover${phase === "opening" ? " is-opening" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={opening.openLabel}
    >
      {/* Bottom M-Shaped Envelope Pocket: clean plain thick textured cream cardstock */}
      <div className="cover-bottom-part" aria-hidden="true">
        <div className="cover-bottom-m-shell">
          <div className="cover-bottom-base" />
        </div>
      </div>

      {/* Top V-Shaped Envelope Flap: lifts in 3D from top hinge */}
      <div className="cover-top-part" aria-hidden="true">
        <div className="cover-top-v-shell">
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
        </div>
      </div>

      {/* Interactive Ivory Silk Satin Ribbon & Bow */}
      <SilkRibbon onUntied={handleRibbonUntied} label={opening.openLabel} />
    </div>
  );
}
