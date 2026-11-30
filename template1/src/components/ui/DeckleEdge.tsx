import { useId } from "react";

/** Irregular torn-paper outline. Fixed maths (no randomness) so server and browser match. */
function tornPath(seed: number): string {
  const points: string[] = [];
  for (let x = 0; x <= 1440; x += 10) {
    const i = x / 10;
    const y =
      18 +
      Math.sin(i * 0.43 + seed) * 4 +
      Math.sin(i * 1.7 + seed * 2.1) * 2.2 +
      (((i * 37 + seed * 11) % 7) - 3) * 0.7;
    points.push(`${x} ${Math.round(y * 10) / 10}`);
  }
  return `M0 40 L${points.join(" L")} L1440 40 Z`;
}

interface DeckleEdgeProps {
  /** Paper colour of the section the edge belongs to. */
  color: string;
  seed?: number;
}

/** Torn handmade-paper edge along the top of a section, so sections look like layered sheets. */
export function DeckleEdge({ color, seed = 1 }: DeckleEdgeProps) {
  const id = useId();
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 40"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 -top-[22px] h-6 w-full drop-shadow-[0_-6px_8px_rgb(75_58_46/0.08)] md:-top-[30px] md:h-8"
    >
      <defs>
        <pattern
          id={`${id}-paper`}
          patternUnits="userSpaceOnUse"
          width="480"
          height="480"
        >
          <rect width="480" height="480" fill={color} />
          <image href="/images/textures/paper.webp" width="480" height="480" />
        </pattern>
      </defs>
      <path d={tornPath(seed)} fill={`url(#${id}-paper)`} />
    </svg>
  );
}
