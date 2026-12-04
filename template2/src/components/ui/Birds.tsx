"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { wedding } from "@/data/wedding";

/*
 * Painted birds drifting across a painting's sky: loose flocks of small grey-blue distant birds and, now and then, a
 * pair of white egrets. Each bird beats its wings (a painted sprite sheet stepped by CSS); each flock crosses slowly,
 * rising and falling a little, at its own height, speed and direction. CSS motion run by the GPU; the flocks fly only
 * while their painting is on screen (paused otherwise, so the page does no work for birds nobody can see).
 * Place it inside a painting's box; it fills the box and never takes clicks. Hidden for reduced motion.
 */

type Bird = { x: number; y: number; size: number; flap: number; phase: number };
type Flock = { kind: "distant" | "egret"; top: number; duration: number; delay: number; reverse: boolean; birds: Bird[] };

/** Small deterministic random, so the server and the browser draw the same flocks. */
function random(seed: number) {
  let s = seed * 9301 + 49297;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function makeFlocks(seed: number): Flock[] {
  const r = random(seed);
  const flocks: Flock[] = [];
  for (let k = 0; k < 2; k++) {
    const count = 3 + Math.floor(r() * 4);
    const duration = 38 + r() * 24;
    flocks.push({
      kind: "distant",
      top: 6 + k * 16 + r() * 10,
      duration,
      delay: -r() * duration,
      reverse: (seed + k) % 2 === 1,
      birds: Array.from({ length: count }, (_, i) => ({
        x: i * 26 + r() * 22,
        y: (i % 2) * 14 + r() * 16,
        size: 0.7 + r() * 0.45,
        flap: 0.7 + r() * 0.35,
        phase: -r(),
      })),
    });
  }
  const egretDuration = 56 + r() * 16;
  flocks.push({
    kind: "egret",
    top: 14 + r() * 14,
    duration: egretDuration,
    delay: -r() * egretDuration,
    reverse: seed % 2 === 0,
    birds: [0, 1].map((i) => ({
      x: i * 86 + r() * 16,
      y: i * 20 + r() * 8,
      size: 0.85 + r() * 0.25,
      flap: 1.45 + r() * 0.3,
      phase: -r() * 1.5,
    })),
  });
  return flocks;
}

export function Birds({ seed = 1, className = "" }: { seed?: number; className?: string }) {
  const { birdDistant, birdEgret } = wedding.images;
  const sprites = {
    "--bird-distant": `url("${birdDistant.src}")`,
    "--bird-egret": `url("${birdEgret.src}")`,
  } as CSSProperties;
  const ref = useRef<HTMLDivElement>(null);

  // fly only while on screen
  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) {
      element?.setAttribute("data-flying", "");
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      element.toggleAttribute("data-flying", entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`birds ${className}`.trim()} style={sprites} aria-hidden="true">
      {makeFlocks(seed).map((flock, index) => (
        <div
          key={index}
          className={`flock${flock.reverse ? " flock--back" : ""}`}
          style={
            {
              "--flock-top": `${flock.top}%`,
              "--flock-duration": `${flock.duration.toFixed(1)}s`,
              "--flock-delay": `${flock.delay.toFixed(1)}s`,
            } as CSSProperties
          }
        >
          <div className="flock__drift">
            {flock.birds.map((bird, i) => (
              <span
                key={i}
                className={`bird bird--${flock.kind}`}
                style={
                  {
                    "--bird-x": `${bird.x.toFixed(0)}px`,
                    "--bird-y": `${bird.y.toFixed(0)}px`,
                    "--bird-size": bird.size.toFixed(2),
                    "--bird-flap": `${bird.flap.toFixed(2)}s`,
                    "--bird-phase": `${bird.phase.toFixed(2)}s`,
                  } as CSSProperties
                }
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
