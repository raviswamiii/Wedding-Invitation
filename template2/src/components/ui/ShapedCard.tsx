"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { wedding } from "@/data/wedding";

/*
 * Die-cut invitation card, like printed Indian wedding stationery: cream card stock cut to a Mughal outline (a pointed
 * onion-dome top, small notches in the sides, a shallow point at the foot), a fine double border in soft ink
 * following the outline, a lotus at the top point, a silk tassel hanging from the right shoulder, watercolour leaf
 * sprigs on the left shoulder and at the foot, and a faint palace at the bottom.
 *
 *   full  - the invitation, venue and thank-you cards (everything above)
 *   tile  - a small arched card (countdown numbers): the outline and border only
 *   strip - a slim rounded strip (a date line): the outline and border only
 *
 * The outline is computed for the card's exact size (so curves never stretch) and rebuilt when it resizes.
 */

export type ShapedVariant = "full" | "tile" | "strip";

type Geometry = { w: number; h: number; T: number; B: number; notch: number };

const f = (n: number) => n.toFixed(1);

function geometry(variant: ShapedVariant, w: number, h: number): Geometry {
  if (variant === "strip") return { w, h, T: 0, B: 0, notch: 0 };
  if (variant === "tile") return { w, h, T: Math.min(w * 0.26, 60), B: Math.min(w * 0.07, 12), notch: 0 };
  return { w, h, T: Math.min(w * 0.27, 150), B: Math.min(w * 0.07, 34), notch: Math.min(10, w * 0.022) };
}

/** The outline, `inset` px inside the card's edge. */
function outline(g: Geometry, variant: ShapedVariant, inset: number) {
  const x0 = inset;
  const x1 = g.w - inset;
  const y0 = inset;
  const y1 = g.h - inset;
  if (variant === "strip") {
    const r = (y1 - y0) / 2;
    return `M${f(x0 + r)} ${f(y0)}H${f(x1 - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x1 - r)} ${f(y1)}H${f(x0 + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x0 + r)} ${f(y0)}Z`;
  }
  const cx = g.w / 2;
  const L = cx - x0;
  const { T, B } = g;
  const n = g.notch;
  const top = y0 + T;
  const foot = y1 - B;
  const d = [`M${f(x0)} ${f(top)}`];
  // left shoulder: a full curve rising into the onion dome's point
  d.push(`C${f(x0)} ${f(y0 + T * 0.5)} ${f(cx - L * 0.55)} ${f(y0 + T * 0.62)} ${f(cx - L * 0.22)} ${f(y0 + T * 0.28)}`);
  d.push(`C${f(cx - L * 0.08)} ${f(y0 + T * 0.12)} ${f(cx - 1.5)} ${f(y0 + T * 0.04)} ${f(cx)} ${f(y0)}`);
  // right shoulder, mirrored
  d.push(`C${f(cx + 1.5)} ${f(y0 + T * 0.04)} ${f(cx + L * 0.08)} ${f(y0 + T * 0.12)} ${f(cx + L * 0.22)} ${f(y0 + T * 0.28)}`);
  d.push(`C${f(cx + L * 0.55)} ${f(y0 + T * 0.62)} ${f(x1)} ${f(y0 + T * 0.5)} ${f(x1)} ${f(top)}`);
  // right side, with a small notch near the top and near the foot
  if (n > 0) {
    d.push(`L${f(x1)} ${f(top + n)}A${f(n)} ${f(n)} 0 0 0 ${f(x1)} ${f(top + 3 * n)}`);
    d.push(`L${f(x1)} ${f(foot - 3 * n)}A${f(n)} ${f(n)} 0 0 0 ${f(x1)} ${f(foot - n)}`);
  }
  d.push(`L${f(x1)} ${f(foot)}`);
  // the foot: a shallow point
  d.push(`C${f(x1)} ${f(y1 - B * 0.35)} ${f(cx + L * 0.25)} ${f(y1 - B * 0.15)} ${f(cx)} ${f(y1)}`);
  d.push(`C${f(cx - L * 0.25)} ${f(y1 - B * 0.15)} ${f(x0)} ${f(y1 - B * 0.35)} ${f(x0)} ${f(foot)}`);
  if (n > 0) {
    d.push(`L${f(x0)} ${f(foot - n)}A${f(n)} ${f(n)} 0 0 0 ${f(x0)} ${f(foot - 3 * n)}`);
    d.push(`L${f(x0)} ${f(top + 3 * n)}A${f(n)} ${f(n)} 0 0 0 ${f(x0)} ${f(top + n)}`);
  }
  d.push("Z");
  return d.join("");
}

/** Where the right shoulder's outline crosses x (for hanging the tassel on it). */
function shoulderY(g: Geometry, x: number) {
  const cx = g.w / 2;
  const L = cx;
  const p0 = [cx + L * 0.22, g.T * 0.28];
  const p1 = [cx + L * 0.55, g.T * 0.62];
  const p2 = [g.w, g.T * 0.5];
  const p3 = [g.w, g.T];
  let best = g.T * 0.4;
  let bestDx = Infinity;
  for (let i = 0; i <= 60; i++) {
    const t = i / 60;
    const u = 1 - t;
    const px = u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0];
    const py = u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1];
    if (Math.abs(px - x) < bestDx) {
      bestDx = Math.abs(px - x);
      best = py;
    }
  }
  return best;
}

type Shape = { w: number; h: number; line1: string; line2: string; style: CSSProperties };

export function ShapedCard({
  children,
  className = "",
  variant = "full",
}: {
  children: ReactNode;
  className?: string;
  variant?: ShapedVariant;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [shape, setShape] = useState<Shape | null>(null);
  const { cardTassel, cardLeavesTop, cardLeavesBottom, cardPalace } = wedding.images;

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    let last = "";
    const measure = () => {
      const w = Math.round(card.offsetWidth);
      const h = Math.round(card.offsetHeight);
      if (w < 40 || h < 30 || `${w}x${h}` === last) return;
      last = `${w}x${h}`;
      const g = geometry(variant, w, h);
      const edge = outline(g, variant, 0);
      const mask = `url("data:image/svg+xml,${encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><path d="${edge}" fill="#000"/></svg>`,
      )}")`;
      const inner = variant === "strip" ? 5 : variant === "tile" ? 6 : 11;
      const palaceW = Math.min(w * 0.56, 230);
      // the tassel hangs near the right edge, well clear of the text
      const tasselX = w * 0.9;
      setShape({
        w,
        h,
        line1: outline(g, variant, inner),
        line2: outline(g, variant, inner + (variant === "full" ? 5 : 3.5)),
        style: {
          "--shape-mask": mask,
          "--arch-top": `${f(g.T)}px`,
          "--arch-foot": `${f(g.B)}px`,
          "--palace-w": `${f(palaceW)}px`,
          "--palace-h": `${f(palaceW * (cardPalace.height / cardPalace.width))}px`,
          "--tassel-x": `${f(tasselX)}px`,
          "--tassel-y": `${f(shoulderY(g, tasselX))}px`,
        } as CSSProperties,
      });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(card);
    measure();
    return () => observer.disconnect();
  }, [variant, cardPalace.height, cardPalace.width]);

  return (
    <div
      ref={cardRef}
      className={`shaped shaped--${variant} ${className}`.trim()}
      data-shaped={shape ? "true" : undefined}
      style={shape?.style}
    >
      <div className="shaped__shadow" aria-hidden="true">
        <div className="shaped__paper" />
      </div>
      {shape ? (
        <svg className="shaped__lines" viewBox={`0 0 ${shape.w} ${shape.h}`} aria-hidden="true">
          <path d={shape.line1} />
          <path d={shape.line2} className="shaped__line-fine" />
        </svg>
      ) : null}

      {variant === "full" ? (
        <>
          <Image
            src={cardPalace.src}
            alt=""
            width={cardPalace.width}
            height={cardPalace.height}
            sizes="300px"
            className="shaped__palace"
            draggable={false}
          />
          <Lotus />
        </>
      ) : null}

      {children}

      {variant === "full" ? (
        <>
          <Image
            src={cardLeavesTop.src}
            alt=""
            width={cardLeavesTop.width}
            height={cardLeavesTop.height}
            sizes="110px"
            className="shaped__leaves shaped__leaves--top"
            draggable={false}
          />
          <Image
            src={cardLeavesBottom.src}
            alt=""
            width={cardLeavesBottom.width}
            height={cardLeavesBottom.height}
            sizes="120px"
            className="shaped__leaves shaped__leaves--left"
            draggable={false}
          />
          <Image
            src={cardLeavesBottom.src}
            alt=""
            width={cardLeavesBottom.width}
            height={cardLeavesBottom.height}
            sizes="120px"
            className="shaped__leaves shaped__leaves--right"
            draggable={false}
          />
          <Image
            src={cardTassel.src}
            alt=""
            width={cardTassel.width}
            height={cardTassel.height}
            sizes="50px"
            className="shaped__tassel"
            draggable={false}
          />
        </>
      ) : null}
    </div>
  );
}

/** A small lotus at the card's top point, in soft ink. */
function Lotus() {
  return (
    <svg className="shaped__lotus" viewBox="0 0 40 24" aria-hidden="true">
      <path d="M20 2c-3 4-4 9 0 16 4-7 3-12 0-16Z" />
      <path d="M20 18c-5-1-9-5-10-11 5 1 8 5 10 11Z" />
      <path d="M20 18c5-1 9-5 10-11-5 1-8 5-10 11Z" />
      <path d="M20 19c-6 1-12-1-16-5 6-1 12 1 16 5Z" opacity="0.75" />
      <path d="M20 19c6 1 12-1 16-5-6-1-12 1-16 5Z" opacity="0.75" />
    </svg>
  );
}

/** Small ink flourish set between parts of a card (two scrolls and a bead, fading rules either side). */
export function Ornament() {
  return (
    <span className="ornament" aria-hidden="true">
      <svg viewBox="0 0 64 14" width="64" height="14">
        <path
          d="M32 7c-3-4-8-4-10-1 2 3 7 3 10 1Zm0 0c3-4 8-4 10-1-2 3-7 3-10 1Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle cx="32" cy="7" r="1.6" fill="currentColor" />
        <circle cx="16" cy="7" r="0.9" fill="currentColor" />
        <circle cx="48" cy="7" r="0.9" fill="currentColor" />
      </svg>
    </span>
  );
}
