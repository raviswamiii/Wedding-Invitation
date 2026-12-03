"use client";

import { getImageProps } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { RibbonBow } from "@/components/layout/RibbonBow";
import { wedding } from "@/data/wedding";

type CoverPhase = "sealed" | "opening";

/** Time from the ribbon sliding off to the envelope being gone (flap lifts slowly, then the envelope slides away). */
const OPENING_MS = 3200;

/**
 * The painted envelope. Body and flap are cut from one painting, so the picture runs across the flap's edge
 * unbroken; the edge shows only through the soft shadow the flap casts. Portrait art on tall screens, landscape art
 * on wide ones.
 */
function EnvelopeArt() {
  const { envelopePortrait, envelopeLandscape } = wedding.images;
  const common = { alt: "", sizes: "100vw", fetchPriority: "high" as const, loading: "eager" as const };
  const {
    props: { srcSet: wide },
  } = getImageProps({ ...common, ...envelopeLandscape });
  const {
    props: { srcSet: tall, ...rest },
  } = getImageProps({ ...common, ...envelopePortrait });
  return (
    <picture className="envelope-art">
      <source media="(orientation: landscape)" srcSet={wide} />
      <source srcSet={tall} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- decorative, alt="" comes from getImageProps */}
      <img {...rest} draggable={false} />
    </picture>
  );
}

/**
 * Full-screen envelope tied with a silk ribbon.
 * 1. The guest pulls (or taps) the ribbon; it unties and slides off.
 * 2. The flap lifts on its top hinge, the envelope slides down, and the invitation card behind it is revealed.
 */
export function InvitationCover({ onOpened }: { onOpened: () => void }) {
  const [phase, setPhase] = useState<CoverPhase>("sealed");
  const [touched, setTouched] = useState(false);
  const timerRef = useRef<number | null>(null);
  const { opening } = wedding;

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleTouched = useCallback(() => setTouched(true), []);

  const handleUntied = useCallback(() => {
    setPhase("opening");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timerRef.current = window.setTimeout(onOpened, reduced ? 250 : OPENING_MS);
  }, [onOpened]);

  return (
    <div className="envelope" data-phase={phase} data-touched={touched || undefined}>
      <div className="envelope-body-wrap" aria-hidden="true">
        <div className="envelope-body">
          <EnvelopeArt />
        </div>
      </div>

      <div className="envelope-flap" aria-hidden="true">
        <div className="envelope-flap-front">
          <div className="envelope-flap-face">
            <EnvelopeArt />
          </div>
        </div>
        <div className="envelope-flap-back" />
      </div>

      {phase === "sealed" ? (
        <RibbonBow label={opening.openLabel} onTouched={handleTouched} onUntied={handleUntied} />
      ) : null}

      <p className="envelope-hint" aria-hidden="true">
        {opening.tapLabel}
      </p>
    </div>
  );
}
