"use client";

import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import { wedding } from "@/data/wedding";

/*
 * A card of thick handmade cotton paper: soft, feathered deckle edges (no straight cut, no outline), a jute twine
 * bow tied across the top-right corner and a sprig of dried baby's breath laid along the right edge.
 *
 * The deckle edge is an SVG mask built for the card's exact size (rebuilt when it resizes): an uneven outer fringe
 * of thinner, half-translucent paper and the full-strength sheet just inside it.
 */

const f = (n: number) => n.toFixed(1);

/** Small seeded random, so each card keeps the same edge on every visit. */
function random(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Points round a rounded rectangle (inset m, corner radius r), each with its inward normal. */
function perimeter(w: number, h: number, m: number, r: number, step: number) {
  const pts: { x: number; y: number; nx: number; ny: number }[] = [];
  const line = (x0: number, y0: number, x1: number, y1: number, nx: number, ny: number) => {
    const len = Math.hypot(x1 - x0, y1 - y0);
    const n = Math.max(1, Math.round(len / step));
    for (let i = 0; i < n; i++) pts.push({ x: x0 + ((x1 - x0) * i) / n, y: y0 + ((y1 - y0) * i) / n, nx, ny });
  };
  const arc = (cx: number, cy: number, a0: number) => {
    const n = Math.max(2, Math.round((Math.PI * r) / 2 / step));
    for (let i = 0; i < n; i++) {
      const a = a0 + ((Math.PI / 2) * i) / n;
      pts.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r, nx: -Math.cos(a), ny: -Math.sin(a) });
    }
  };
  line(m + r, m, w - m - r, m, 0, 1);
  arc(w - m - r, m + r, -Math.PI / 2);
  line(w - m, m + r, w - m, h - m - r, -1, 0);
  arc(w - m - r, h - m - r, 0);
  line(w - m - r, h - m, m + r, h - m, 0, -1);
  arc(m + r, h - m - r, Math.PI / 2);
  line(m, h - m - r, m, m + r, 1, 0);
  arc(m + r, m + r, Math.PI);
  return pts;
}

function edgePath(w: number, h: number, inset: number, depth: number, rand: () => number) {
  const pts = perimeter(w, h, inset, 6, 2.5);
  // a slow wave, a quicker ripple and a ragged per-point tear, like pulp drying unevenly at the mould's edge
  const p1 = rand() * 6.28;
  const p2 = rand() * 6.28;
  let s = 0;
  const parts = pts.map((p, i) => {
    if (i > 0) s += Math.hypot(p.x - pts[i - 1].x, p.y - pts[i - 1].y);
    const wave = 0.5 + 0.5 * Math.sin(s / 41 + p1);
    const ripple = 0.5 + 0.5 * Math.sin(s / 9.5 + p2);
    const d = depth * (0.45 * wave + 0.25 * ripple + 0.3 * rand());
    return `${i === 0 ? "M" : "L"}${f(p.x + p.nx * d)} ${f(p.y + p.ny * d)}`;
  });
  return `${parts.join("")}Z`;
}

function deckleMask(w: number, h: number, seed: number) {
  const rand = random(seed);
  const fringe = edgePath(w, h, 1, 5, rand);
  const sheet = edgePath(w, h, 4.5, 4, rand);
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${f(w)}" height="${f(h)}" viewBox="0 0 ${f(w)} ${f(h)}">` +
    `<filter id="s"><feGaussianBlur stdDeviation="0.6"/></filter><g filter="url(#s)">` +
    `<path d="${fringe}" fill="#000" fill-opacity="0.82"/><path d="${sheet}" fill="#000"/></g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

export function DeckleCard({
  children,
  className = "",
  seed = 1,
}: {
  children: ReactNode;
  className?: string;
  /** Picks this card's own uneven edge. */
  seed?: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const { cardTwine, cardSprig } = wedding.images;

  useEffect(() => {
    const card = cardRef.current;
    const paper = paperRef.current;
    if (!card || !paper) return;
    let last = "";
    const cut = () => {
      const w = Math.round(card.offsetWidth);
      const h = Math.round(card.offsetHeight);
      if (w < 40 || h < 40 || `${w}x${h}` === last) return;
      last = `${w}x${h}`;
      const mask = deckleMask(w, h, seed);
      paper.style.maskImage = mask;
      paper.style.setProperty("-webkit-mask-image", mask);
    };
    const observer = new ResizeObserver(cut);
    observer.observe(card);
    cut();
    return () => observer.disconnect();
  }, [seed]);

  return (
    <div ref={cardRef} className={`deckle ${className}`.trim()}>
      <div className="deckle__shadow" aria-hidden="true">
        <div ref={paperRef} className="deckle__paper" />
      </div>
      {children}
      <Image
        src={cardSprig.src}
        alt={cardSprig.alt}
        width={cardSprig.width}
        height={cardSprig.height}
        sizes="120px"
        className="deckle__sprig"
        draggable={false}
      />
      <Image
        src={cardTwine.src}
        alt={cardTwine.alt}
        width={cardTwine.width}
        height={cardTwine.height}
        sizes="160px"
        className="deckle__twine"
        draggable={false}
      />
    </div>
  );
}

/** Small gold flourish set between parts of a card (two scrolls and a bead, fading rules either side). */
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
