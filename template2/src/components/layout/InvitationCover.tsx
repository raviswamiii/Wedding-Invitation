"use client";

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
 *
 * The files are used exactly as stored (not resized on request), the same files the page head preloads (see
 * layout.tsx), so the painting is already there when the envelope is first drawn.
 */
function EnvelopeArt() {
  const { envelopePortrait, envelopeLandscape } = wedding.images;
  return (
    <picture className="envelope-art">
      <source media="(orientation: landscape)" srcSet={envelopeLandscape.src} />
      <img
        src={envelopePortrait.src}
        alt=""
        width={envelopePortrait.width}
        height={envelopePortrait.height}
        fetchPriority="high"
        loading="eager"
        decoding="sync"
        draggable={false}
      />
    </picture>
  );
}

/**
 * Full-screen envelope tied with a silk ribbon.
 * 1. The guest pulls (or taps) the ribbon; it unties and slides off.
 * 2. The flap lifts on its top hinge, the envelope slides down, and the invitation card behind it is revealed.
 */
/** Sent on window when the ribbon is untied and the envelope starts to open (the invitation card rises then). */
export const ENVELOPE_OPENING_EVENT = "invitation:envelope-opening";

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

  // a refresh always starts at the top, under the envelope (the browser must not restore an old scroll position)
  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const handleTouched = useCallback(() => setTouched(true), []);

  const handleUntied = useCallback(() => {
    setPhase("opening");
    window.dispatchEvent(new Event(ENVELOPE_OPENING_EVENT));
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
