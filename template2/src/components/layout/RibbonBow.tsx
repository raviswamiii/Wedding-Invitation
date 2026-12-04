"use client";

import { useEffect, useRef } from "react";

/*
 * Ivory silk chiffon ribbon tied in a bow across the envelope.
 *
 * The ribbon is never drawn with outlines or fills. A photographic silk texture (frayed raw edges, lengthwise
 * threads) is laid along each piece of ribbon in thin slices, so it bends like fabric. Light comes only from soft
 * shading on top of the silk and a blurred shadow underneath.
 *
 * The guest unties it like a real bow:
 *   - drag a tail: the tail follows the finger, the loops shrink into the knot, the knot loosens;
 *     let go after pulling far enough and it finishes on its own (otherwise it springs back);
 *   - or tap / click the bow or the ribbon, which plays the same pull on its own. Keyboard users can press
 *     Enter / Space on the (invisible) bow, which plays it too.
 * Once untied, the ribbon slides off the envelope (one end down and out with the pull, the other off the bottom)
 * and `onUntied` fires. Nothing fades out.
 */

const SILK_SRC = "/images/opening/ribbon-silk.webp";
const END_SRC = "/images/opening/ribbon-silk-end.webp";
const GATHER_SRC = "/images/opening/ribbon-gather.webp";
/** Silk texture size: 128 texels across the ribbon, 1024 along it (tiles), 192 for the frayed end, 64 for creases. */
const TEX_W = 128;
const TEX_L = 1024;
const END_L = 192;
const GATHER_L = 64;

/** Default knot height as a share of the screen height (globals.css sets `--knot-x` / `--knot-y` at the flap's point). */
export const KNOT_Y = 0.56;
/** Slice length along the ribbon, in CSS pixels. */
const STEP = 2;
/** Shadow is drawn at a quarter of the size and scaled up, which blurs it for free. */
const SHADOW_SCALE = 0.25;

const PULL_SECONDS = 1.5;
const SPRING_SECONDS = 0.45;
const SLIDE_SECONDS = 1.05;
/** Pull (0-1) past which letting go finishes the untie instead of springing back. */
const COMMIT_AT = 0.4;
/** Pixels a press may travel and still count as a tap. */
const TAP_SLOP = 7;

type Vec = { x: number; y: number };

interface Strip {
  /** Centreline, sampled about every STEP px. */
  pts: Vec[];
  /** Width in CSS px at position t (0 = start, 1 = end). */
  width: (t: number) => number;
  /** > 0 darker, < 0 lighter. */
  shade?: (t: number) => number;
  /** Creases where the silk is gathered (0-1). */
  gather?: (t: number) => number;
  /** Rounded, tube-like shading across the width (0-1), for loops and the knot. */
  round?: (t: number) => number;
  /** Frayed cut at the end of the strip. */
  frayedEnd?: boolean;
}

interface Geometry {
  w: number;
  h: number;
  cx: number;
  ky: number;
  /** Ribbon width. */
  r: number;
}

interface Pose {
  /** How far the bow is untied: 0 tied, 1 knot gone. */
  p: number;
  /** Slide off the envelope after untying, in px travelled. */
  travel: number;
  /** Which tail is pulled: 1 right, -1 left. */
  side: 1 | -1;
  /** Where the pulled tail's end is. */
  end: Vec;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const easeIn = (t: number) => t * t * t;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const add = (a: Vec, b: Vec): Vec => ({ x: a.x + b.x, y: a.y + b.y });
const sub = (a: Vec, b: Vec): Vec => ({ x: a.x - b.x, y: a.y - b.y });
const mul = (a: Vec, k: number): Vec => ({ x: a.x * k, y: a.y * k });
const len = (a: Vec) => Math.hypot(a.x, a.y);
const norm = (a: Vec): Vec => {
  const l = len(a) || 1;
  return { x: a.x / l, y: a.y / l };
};

function cubic(p0: Vec, p1: Vec, p2: Vec, p3: Vec, t: number): Vec {
  const u = 1 - t;
  return {
    x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
    y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
  };
}

/** Resample a dense polyline so points are about STEP px apart. */
function resample(dense: Vec[]): Vec[] {
  const out: Vec[] = [dense[0]];
  let carry = 0;
  for (let i = 1; i < dense.length; i++) {
    const a = dense[i - 1];
    const b = dense[i];
    const seg = len(sub(b, a));
    if (seg === 0) continue;
    let along = STEP - carry;
    while (along <= seg) {
      out.push(add(a, mul(sub(b, a), along / seg)));
      along += STEP;
    }
    carry = seg - (along - STEP);
  }
  const last = dense[dense.length - 1];
  if (len(sub(last, out[out.length - 1])) > 0.3) out.push(last);
  return out;
}

function cubicPts(p0: Vec, p1: Vec, p2: Vec, p3: Vec): Vec[] {
  const dense: Vec[] = [];
  for (let i = 0; i <= 48; i++) dense.push(cubic(p0, p1, p2, p3, i / 48));
  return dense;
}

/** Keep only the part of a polyline between arc lengths a and b. */
function windowOf(pts: Vec[], a: number, b: number): Vec[] {
  const out: Vec[] = [];
  let s = 0;
  for (let i = 0; i < pts.length; i++) {
    if (i > 0) s += len(sub(pts[i], pts[i - 1]));
    if (s >= a && s <= b) out.push(pts[i]);
  }
  return out;
}

function arcLength(pts: Vec[]) {
  let s = 0;
  for (let i = 1; i < pts.length; i++) s += len(sub(pts[i], pts[i - 1]));
  return s;
}

/**
 * Join two polylines (a ends where b begins) with a smooth bend instead of a sharp corner: `radius` px is trimmed
 * from each side of the joint and bridged by a curve that leaves a and enters b along their own directions, so the
 * silk bends like fabric rather than looking cut. Returns the points and the arc length at the middle of the bend.
 */
function joinSmooth(a: Vec[], b: Vec[], radius: number): { pts: Vec[]; joinAt: number } {
  const la = arcLength(a);
  const lb = arcLength(b);
  const aPart = windowOf(a, 0, la - Math.min(radius, la * 0.5));
  const bPart = windowOf(b, Math.min(radius, lb * 0.5), lb);
  if (aPart.length < 2 || bPart.length < 2) return { pts: a.concat(b.slice(1)), joinAt: la };
  const p0 = aPart[aPart.length - 1];
  const p3 = bPart[0];
  const t0 = norm(sub(p0, aPart[aPart.length - 2]));
  const t3 = norm(sub(bPart[1], p3));
  const k = len(sub(p3, p0)) * 0.5;
  const bend = resample(cubicPts(p0, add(p0, mul(t0, k)), sub(p3, mul(t3, k)), p3));
  return {
    pts: aPart.concat(bend.slice(1), bPart.slice(1)),
    joinAt: arcLength(aPart) + arcLength(bend) / 2,
  };
}

/** How far the centreline turns at point i (radians), for closing the seams between slices on a curve. */
function turnAt(pts: Vec[], i: number) {
  if (i < 1 || i >= pts.length - 1) return 0;
  const u = norm(sub(pts[i], pts[i - 1]));
  const v = norm(sub(pts[i + 1], pts[i]));
  return Math.abs(Math.atan2(u.x * v.y - u.y * v.x, u.x * v.x + u.y * v.y));
}

/** Knot position as shares of the layer's width and height (from `--knot-x` / `--knot-y`, set with the flap's shape). */
function geometry(w: number, h: number, knotX = 0.5, knotY = KNOT_Y): Geometry {
  const r = Math.min(74, Math.max(40, Math.min(w, h) * 0.105));
  return { w, h, cx: w * knotX, ky: h * knotY, r };
}

/** Reads a share (0-1) from a CSS custom property, falling back when it is missing. */
function cssShare(el: Element, name: string, fallback: number) {
  const value = parseFloat(getComputedStyle(el).getPropertyValue(name));
  return Number.isFinite(value) && value > 0 && value < 1 ? value : fallback;
}

/** Where the pulled tail rests when the bow is tied. */
function restEnd(g: Geometry, side: 1 | -1): Vec {
  return { x: g.cx + side * 1.15 * g.r, y: g.ky + 3.0 * g.r };
}

/** Extra length the pulled tail gains as the loops and knot run out. */
const pullLength = (g: Geometry) => 6 * g.r;

/** The tail's curve from under the knot to its end, with a soft belly while it is slack. */
function tailCurve(g: Geometry, from: Vec, end: Vec, side: number, slack: number): Vec[] {
  const d = sub(end, from);
  const dist = len(d);
  const dir = norm(d);
  // belly pointing outward and down
  const out = { x: side * Math.abs(dir.y), y: Math.abs(dir.x) * 0.6 };
  const belly = slack * g.r * 0.9;
  const c1 = add(add(from, mul(d, 0.3)), add({ x: side * g.r * 0.12, y: g.r * 0.5 * slack }, mul(out, belly * 0.4)));
  const c2 = add(add(from, mul(d, 0.7)), mul(out, belly));
  return dist < 1 ? [from, end] : cubicPts(from, c1, c2, end);
}

function buildStrips(g: Geometry, pose: Pose): Strip[] {
  const { r, cx, ky, h } = g;
  const K = { x: cx, y: ky };
  const { p, side } = pose;
  const knot = 1 - smooth(0.72, 0.98, p);
  const loopPulled = 1 - smooth(0, 0.45, p);
  const loopOther = 1 - smooth(0.3, 0.8, p);
  const otherTail = 1 - smooth(0.55, 0.95, p);
  const strips: Strip[] = [];
  const nearKnot = (d: number) => 1 - smooth(0, 1.4 * r, d);

  // --- bottom band, continuing into the tail on the other side (pulled into the knot as it unties)
  {
    const slideDown = Math.min(pose.travel, h - ky + 8 * r);
    const bandTop: Vec = { x: cx, y: ky + 0.1 * r };
    const band = resample([
      { x: cx + Math.sin(h * 0.004) * r * 0.05, y: h + 2 * r },
      { x: cx + Math.sin(ky * 0.004) * r * 0.03, y: (h + ky) / 2 },
      bandTop,
    ]);
    // as the bow unties, this tail is drawn up through the knot until it lies straight under the top band, where
    // its cut end is hidden (shortening it in place would leave a torn-looking end showing at the knot)
    const restTail = { x: cx - side * 1.0 * r, y: ky + 3.1 * r };
    const tucked = { x: cx, y: ky - 1.3 * r };
    const tailEnd = { x: lerp(tucked.x, restTail.x, otherTail), y: lerp(tucked.y, restTail.y, otherTail) };
    const joined = joinSmooth(band, resample(tailCurve(g, bandTop, tailEnd, -side, 0.8 * otherTail)), 0.8 * r);
    const full = joined.pts;
    const bandLen = joined.joinAt;
    const pts = full.map((v) => ({ x: v.x, y: v.y + slideDown }));
    if (pts.length > 1) {
      const total = arcLength(pts);
      strips.push({
        pts,
        width: (t) => {
          const s = t * total;
          // the silk narrows where it is gathered under the knot; the tail twists a little
          const pinch = 1 - 0.22 * nearKnot(Math.abs(s - bandLen)) * knot;
          const twist = s > bandLen ? 0.9 + 0.1 * Math.cos(((s - bandLen) / (2.4 * r)) * 1.2) : 1;
          return r * pinch * twist;
        },
        shade: (t) => {
          const s = t * total;
          return 0.14 * nearKnot(Math.abs(s - bandLen)) * knot + (s > bandLen ? 0.06 : 0);
        },
        gather: (t) => 0.85 * nearKnot(Math.abs(t * total - bandLen)) * knot,
        frayedEnd: true,
      });
    }
  }

  // --- top band, continuing into the pulled tail; after untying the whole length slides out along the pull
  {
    const bandBottom: Vec = { x: cx, y: ky - 0.1 * r };
    const band = resample([
      { x: cx, y: -2.5 * r },
      { x: cx + Math.sin(ky * 0.003) * r * 0.04, y: ky / 2 },
      bandBottom,
    ]);
    const rest = restEnd(g, side);
    const restDist = len(sub(rest, K));
    const dist = len(sub(pose.end, K));
    const slack = clamp01(1 - (dist - restDist) / (pullLength(g) * 0.9)) * (1 - p * 0.6);
    const tail = resample(tailCurve(g, { x: cx + side * 0.12 * r, y: ky + 0.2 * r }, pose.end, side, slack));
    const away = norm(sub(tail[tail.length - 1], tail[Math.max(0, tail.length - 6)]));
    const lastPt = tail[tail.length - 1];
    const beyond: Vec[] = [];
    if (pose.travel > 0) {
      for (let s = STEP; s < pose.travel + STEP; s += STEP) beyond.push(add(lastPt, mul(away, s)));
    }
    // the band bends smoothly into the tail (a sharp corner would leave a wedge-shaped gap, like torn silk)
    const joined = joinSmooth(band, tail, 0.8 * r);
    const path = joined.pts.concat(beyond);
    const bandLen = joined.joinAt;
    const ribbonLen = arcLength(joined.pts);
    const pts = windowOf(path, pose.travel, pose.travel + ribbonLen);
    if (pts.length > 1) {
      const total = arcLength(pts);
      strips.push({
        pts,
        width: (t) => {
          const s = t * total + pose.travel;
          const pinch = 1 - 0.22 * nearKnot(Math.abs(s - bandLen)) * knot;
          const twist = s > bandLen ? 0.9 + 0.1 * Math.cos(((s - bandLen) / (2.6 * r)) * 1.3) : 1;
          return r * pinch * twist;
        },
        shade: (t) => {
          const s = t * total + pose.travel;
          return 0.14 * nearKnot(Math.abs(s - bandLen)) * knot + (s > bandLen ? 0.05 : 0);
        },
        gather: (t) => 0.85 * nearKnot(Math.abs(t * total + pose.travel - bandLen)) * knot,
        frayedEnd: true,
      });
    }
  }

  // --- loops: the silk goes out, folds over at the tip and comes back to the knot. Seen from the front that is a
  //     soft, flattened loop: the returning layer peeks out a little below, both pinched into the knot.
  const loop = (sd: number, sigma: number) => {
    if (sigma < 0.02) return;
    const reach = 0.3 * r + 1.85 * r * sigma;
    const base = { x: cx + sd * 0.16 * r, y: ky - 0.02 * r };
    const tip = { x: cx + sd * reach, y: ky - 0.34 * r * sigma };
    const c1 = { x: cx + sd * reach * 0.42, y: ky - 0.5 * r * sigma };
    const c2 = { x: cx + sd * reach * 0.86, y: ky - 0.52 * r * sigma };
    const front = resample(cubicPts(base, c1, c2, tip));
    const profile = (t: number) => {
      // pinched at the knot, full in the middle, rounding off where the silk folds over at the tip
      const body = 0.5 + 0.42 * Math.sin(Math.PI * Math.min(1, t / 0.88) * 0.5) ** 0.9;
      const cap = t > 0.8 ? Math.sqrt(Math.max(0, 1 - ((t - 0.8) / 0.2) ** 2)) : 1;
      return r * Math.max(0.4, sigma) ** 0.3 * body * Math.max(0.12, cap);
    };
    strips.push({
      pts: front.map((v) => ({ x: v.x - sd * 0.06 * r, y: v.y + 0.14 * r * sigma })),
      width: (t) => profile(t) * 0.92,
      shade: () => 0.17,
      gather: (t) => 0.8 * (1 - smooth(0, 0.4, t)),
      round: () => 0.22,
    });
    strips.push({
      pts: front,
      width: profile,
      // a little darker in the pinch and in the fold, a soft sheen across the middle
      shade: (t) => 0.1 * (1 - smooth(0, 0.3, t)) - 0.045 * Math.sin(Math.PI * t) + 0.1 * smooth(0.82, 1, t),
      gather: (t) => 0.85 * (1 - smooth(0, 0.42, t)),
      round: () => 0.28,
    });
  };
  // the pulled side's loop runs out first
  loop(-side, loopOther);
  loop(side, loopPulled);

  // --- knot: a small rounded wrap of gathered silk across the middle
  if (knot > 0.02) {
    const half = 0.36 * r * (0.5 + 0.5 * knot);
    const k1 = { x: cx - half, y: ky + 0.05 * r };
    const k2 = { x: cx + half, y: ky - 0.03 * r };
    const bow = { x: 0, y: -0.08 * r };
    strips.push({
      pts: resample(cubicPts(k1, add(mul(add(k1, k2), 0.5), bow), add(mul(add(k1, k2), 0.5), bow), k2)),
      // rounded ends, so it reads as a wrapped bundle rather than a cut piece
      width: (t) => 0.86 * r * Math.sqrt(knot) * Math.max(0.2, Math.sin(Math.PI * t)) ** 0.45,
      shade: (t) => 0.06 - 0.05 * Math.sin(Math.PI * t),
      gather: () => 0.9,
      round: () => 0.38,
    });
  }
  return strips;
}

interface Textures {
  silk: HTMLImageElement;
  end: HTMLImageElement;
  gather: HTMLImageElement;
  /** Across-the-width shading for rounded silk (generated, not a file). */
  tube: HTMLCanvasElement;
}

function makeTube(): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = TEX_W;
  c.height = 2;
  const ctx = c.getContext("2d");
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, TEX_W, 0);
    // very soft: light from the top-left, a gentle falloff toward the lower edge, never a dark rim
    grad.addColorStop(0, "rgb(52 40 28 / 0.1)");
    grad.addColorStop(0.3, "rgb(255 251 242 / 0.14)");
    grad.addColorStop(0.55, "rgb(52 40 28 / 0)");
    grad.addColorStop(0.85, "rgb(52 40 28 / 0.12)");
    grad.addColorStop(1, "rgb(52 40 28 / 0.2)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, TEX_W, 2);
  }
  return c;
}

function drawStrips(
  ctx: CanvasRenderingContext2D,
  shadow: HTMLCanvasElement,
  strips: Strip[],
  tex: Textures,
  dpr: number,
) {
  const sctx = shadow.getContext("2d");
  if (!sctx) return;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  sctx.setTransform(1, 0, 0, 1, 0, 0);
  sctx.clearRect(0, 0, shadow.width, shadow.height);

  // 1. shadow of every piece, as one soft layer under the silk
  sctx.fillStyle = "rgb(38 28 18)";
  const sk = SHADOW_SCALE;
  for (const strip of strips) {
    const { pts } = strip;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const d = sub(pts[i + 1], a);
      const l = len(d) || 1;
      const u = { x: d.x / l, y: d.y / l };
      const wpx = strip.width(i / (pts.length - 1));
      if (wpx < 0.5) continue;
      sctx.setTransform(-u.y * sk, u.x * sk, u.x * sk, u.y * sk, a.x * sk, a.y * sk);
      sctx.fillRect(-wpx * 0.46, 0, wpx * 0.92, l + 0.8 + (wpx / 2) * turnAt(pts, i + 1));
    }
  }
  ctx.save();
  ctx.globalAlpha = 0.34;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(shadow, 2.5 * dpr, 6 * dpr, shadow.width * (dpr / sk), shadow.height * (dpr / sk));
  ctx.restore();

  // 2. the silk, slice by slice, then its shading laid only on the silk (source-atop)
  for (const strip of strips) {
    const { pts } = strip;
    const n = pts.length;
    if (n < 2) continue;
    const total = arcLength(pts);
    let s = 0;
    for (let i = 0; i < n - 1; i++) {
      const a = pts[i];
      const d = sub(pts[i + 1], a);
      const l = len(d) || 1;
      const t = i / (n - 1);
      const wpx = strip.width(t);
      if (wpx < 0.5) {
        s += l;
        continue;
      }
      const u = { x: d.x / l, y: d.y / l };
      const texel = wpx / TEX_W; // CSS px per texel
      const srcH = Math.max(0.5, l / texel);
      // a little longer on a curve, so the outer edge stays closed where the slices fan out
      const h = l + 0.7 + (wpx / 2) * turnAt(pts, i + 1);
      ctx.setTransform(-u.y * dpr, u.x * dpr, u.x * dpr, u.y * dpr, a.x * dpr, a.y * dpr);

      const fromEnd = total - s;
      if (strip.frayedEnd && fromEnd < END_L * texel) {
        const row = Math.min(END_L - srcH, Math.max(0, END_L - fromEnd / texel));
        ctx.drawImage(tex.end, 0, row, TEX_W, srcH, -wpx / 2, 0, wpx, h);
      } else {
        let row = (s / texel) % TEX_L;
        if (row + srcH > TEX_L) row = TEX_L - srcH;
        ctx.drawImage(tex.silk, 0, row, TEX_W, srcH, -wpx / 2, 0, wpx, h);
      }

      ctx.globalCompositeOperation = "source-atop";
      const shade = strip.shade ? strip.shade(t) : 0;
      if (Math.abs(shade) > 0.004) {
        ctx.fillStyle = shade > 0 ? `rgb(50 38 26 / ${shade})` : `rgb(255 252 244 / ${-shade})`;
        ctx.fillRect(-wpx / 2, 0, wpx, h);
      }
      const gather = strip.gather ? strip.gather(t) : 0;
      if (gather > 0.01) {
        ctx.globalAlpha = gather;
        const grow = (s / texel) % (GATHER_L - 1);
        ctx.drawImage(tex.gather, 0, grow, TEX_W, Math.min(srcH, GATHER_L - grow), -wpx / 2, 0, wpx, h);
        ctx.globalAlpha = 1;
      }
      const round = strip.round ? strip.round(t) : 0;
      if (round > 0.01) {
        ctx.globalAlpha = round;
        ctx.drawImage(tex.tube, 0, 0, TEX_W, 1, -wpx / 2, 0, wpx, h);
        ctx.globalAlpha = 1;
      }
      ctx.globalCompositeOperation = "source-over";
      s += l;
    }
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}

function loadImage(src: string) {
  const img = new Image();
  img.decoding = "async";
  img.src = src;
  return img;
}

interface RibbonBowProps {
  /** Accessible name of the bow (keyboard users press it to untie). */
  label: string;
  /** First touch, drag or key press on the ribbon. */
  onTouched: () => void;
  /** The ribbon has slid off the envelope. */
  onUntied: () => void;
}

export function RibbonBow({ label, onTouched, onUntied }: RibbonBowProps) {
  const layerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const callbacks = useRef({ onTouched, onUntied });

  useEffect(() => {
    callbacks.current = { onTouched, onUntied };
  }, [onTouched, onUntied]);

  useEffect(() => {
    const layer = layerRef.current;
    const canvas = canvasRef.current;
    const button = buttonRef.current;
    const ctx = canvas?.getContext("2d");
    if (!layer || !canvas || !button || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tex: Textures = {
      silk: loadImage(SILK_SRC),
      end: loadImage(END_SRC),
      gather: loadImage(GATHER_SRC),
      tube: makeTube(),
    };
    const shadow = document.createElement("canvas");
    let dpr = 1;
    let g = geometry(window.innerWidth, window.innerHeight);
    const pose: Pose = { p: 0, travel: 0, side: 1, end: restEnd(g, 1) };
    type Mode = "idle" | "drag" | "pull" | "spring" | "slide" | "done";
    let mode: Mode = "idle";
    let frame = 0;
    let touched = false;
    let anim: ((now: number) => boolean) | null = null;
    let hintTimer = 0;

    const ready = () =>
      tex.silk.complete && tex.end.complete && tex.gather.complete && tex.silk.naturalWidth > 0;

    const render = () => {
      if (!ready()) return;
      drawStrips(ctx, shadow, buildStrips(g, pose), tex, dpr);
    };

    const loop = (now: number) => {
      const keep = anim ? anim(now) : false;
      render();
      frame = keep ? requestAnimationFrame(loop) : 0;
    };
    const start = (fn: (now: number) => boolean) => {
      anim = fn;
      if (!frame) frame = requestAnimationFrame(loop);
    };

    const touch = () => {
      if (touched) return;
      touched = true;
      window.clearTimeout(hintTimer);
      callbacks.current.onTouched();
    };

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = layer.clientWidth || window.innerWidth;
      const h = layer.clientHeight || window.innerHeight;
      const previous = g;
      g = geometry(w, h, cssShare(layer, "--knot-x", 0.5), cssShare(layer, "--knot-y", KNOT_Y));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      shadow.width = Math.max(1, Math.round(w * SHADOW_SCALE));
      shadow.height = Math.max(1, Math.round(h * SHADOW_SCALE));
      // keep the pulled tail where it was relative to the knot
      const offset = mul(sub(pose.end, { x: previous.cx, y: previous.ky }), g.r / previous.r);
      pose.end = add({ x: g.cx, y: g.ky }, offset);
      button.style.left = `${g.cx - 2.4 * g.r}px`;
      button.style.top = `${g.ky - 1.3 * g.r}px`;
      button.style.width = `${4.8 * g.r}px`;
      button.style.height = `${4.6 * g.r}px`;
      render();
    };

    const pullFromEnd = () => {
      const K = { x: g.cx, y: g.ky };
      const rest = restEnd(g, pose.side);
      return clamp01((len(sub(pose.end, K)) - len(sub(rest, K))) / pullLength(g));
    };

    const finishUntie = () => {
      mode = "slide";
      const t0 = performance.now();
      const distance = g.w + g.h + 14 * g.r;
      start((now) => {
        const t = clamp01((now - t0) / 1000 / SLIDE_SECONDS);
        pose.travel = easeIn(t) * distance;
        if (t >= 1) {
          mode = "done";
          callbacks.current.onUntied();
          return false;
        }
        return true;
      });
    };

    /** Pull the tail out until the bow is untied (along the direction it already points), then slide off. */
    const autoPull = () => {
      if (mode === "slide" || mode === "done" || mode === "pull") return;
      touch();
      if (reduce) {
        mode = "done";
        callbacks.current.onUntied();
        return;
      }
      mode = "pull";
      const K = { x: g.cx, y: g.ky };
      const from = { ...pose.end };
      const rest = restEnd(g, pose.side);
      let dir = norm(sub(from, K));
      if (len(sub(from, rest)) < 2) dir = norm({ x: pose.side * 0.55, y: 1 });
      const target = add(K, mul(dir, len(sub(rest, K)) + pullLength(g) * 1.02));
      const already = pullFromEnd();
      const seconds = PULL_SECONDS * (1 - already * 0.7);
      const t0 = performance.now();
      start((now) => {
        const t = clamp01((now - t0) / 1000 / seconds);
        const e = easeInOut(t);
        pose.end = { x: lerp(from.x, target.x, e), y: lerp(from.y, target.y, e) };
        pose.p = Math.max(already, pullFromEnd());
        if (t >= 1) {
          pose.p = 1;
          finishUntie();
        }
        return true;
      });
    };

    const springBack = () => {
      mode = "spring";
      const from = { ...pose.end };
      const fromP = pose.p;
      const rest = restEnd(g, pose.side);
      const t0 = performance.now();
      start((now) => {
        const t = clamp01((now - t0) / 1000 / SPRING_SECONDS);
        const e = easeOut(t);
        pose.end = { x: lerp(from.x, rest.x, e), y: lerp(from.y, rest.y, e) };
        pose.p = lerp(fromP, 0, e);
        if (t >= 1) {
          mode = "idle";
          return false;
        }
        return true;
      });
    };

    // a small tug every few seconds until the guest touches the ribbon, so it reads as something to pull
    const scheduleHint = () => {
      window.clearTimeout(hintTimer);
      if (reduce || touched) return;
      hintTimer = window.setTimeout(() => {
        if (mode !== "idle" || touched) return;
        const rest = restEnd(g, pose.side);
        const t0 = performance.now();
        start((now) => {
          if (mode !== "idle") return false;
          const t = clamp01((now - t0) / 900);
          const k = Math.sin(Math.PI * t) * 0.9;
          pose.end = { x: rest.x + pose.side * k * 0.14 * g.r, y: rest.y + k * 0.32 * g.r };
          pose.p = 0.04 * Math.sin(Math.PI * t);
          if (t >= 1) {
            pose.end = rest;
            pose.p = 0;
            scheduleHint();
            return false;
          }
          return true;
        });
      }, 2600);
    };

    // --- pointer: drag a tail (or the bow) to pull; a tap on the bow or the ribbon plays the pull
    let pointerId: number | null = null;
    let downAt: Vec = { x: 0, y: 0 };
    let grabOffset: Vec = { x: 0, y: 0 };
    let moved = false;
    let onBow = false;

    const local = (e: PointerEvent): Vec => {
      const rect = layer.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const onDown = (e: PointerEvent) => {
      if (mode !== "idle" || pointerId !== null) return;
      pointerId = e.pointerId;
      downAt = local(e);
      moved = false;
      const rel = sub(downAt, { x: g.cx, y: g.ky });
      onBow = Math.abs(rel.x) < 3 * g.r && rel.y > -1.6 * g.r && rel.y < 4.2 * g.r;
      if (onBow) {
        const side: 1 | -1 = rel.x < 0 ? -1 : 1;
        if (side !== pose.side) {
          pose.side = side;
          pose.end = restEnd(g, side);
        }
        grabOffset = sub(pose.end, downAt);
      }
      layer.setPointerCapture(e.pointerId);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) return;
      const at = local(e);
      if (!moved && len(sub(at, downAt)) > TAP_SLOP) {
        moved = true;
        if (onBow) {
          mode = "drag";
          anim = null;
          touch();
        }
      }
      if (mode !== "drag") return;
      const K = { x: g.cx, y: g.ky };
      let end = add(at, grabOffset);
      // the tail can only reach as far as the silk the bow has left to give
      const maxReach = len(sub(restEnd(g, pose.side), K)) + pullLength(g) * 1.05;
      const d = sub(end, K);
      if (len(d) > maxReach) end = add(K, mul(norm(d), maxReach));
      // it hangs below the knot, so it cannot be pushed up through the bow
      if (end.y < g.ky + 0.8 * g.r) end.y = g.ky + 0.8 * g.r;
      pose.end = end;
      pose.p = pullFromEnd();
      render();
    };

    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) return;
      pointerId = null;
      if (layer.hasPointerCapture(e.pointerId)) layer.releasePointerCapture(e.pointerId);
      // a tap (or click) on the bow or the ribbon plays the whole pull, as if the tail had been drawn out
      if (!moved) {
        const onBand = Math.abs(downAt.x - g.cx) < Math.max(0.8 * g.r, 24);
        if (e.type === "pointerup" && (onBow || onBand)) autoPull();
        return;
      }
      if (mode !== "drag") return;
      if (pose.p >= COMMIT_AT) autoPull();
      else springBack();
    };

    const onKeyClick = (e: MouseEvent) => {
      // pointer taps are handled above; this is Enter / Space on the focused bow
      if (e.detail === 0) autoPull();
    };

    tex.silk.onload = render;
    tex.end.onload = render;
    tex.gather.onload = render;
    const observer = new ResizeObserver(resize);
    observer.observe(layer);
    resize();
    scheduleHint();
    layer.addEventListener("pointerdown", onDown);
    layer.addEventListener("pointermove", onMove);
    layer.addEventListener("pointerup", onUp);
    layer.addEventListener("pointercancel", onUp);
    button.addEventListener("click", onKeyClick);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(hintTimer);
      observer.disconnect();
      layer.removeEventListener("pointerdown", onDown);
      layer.removeEventListener("pointermove", onMove);
      layer.removeEventListener("pointerup", onUp);
      layer.removeEventListener("pointercancel", onUp);
      button.removeEventListener("click", onKeyClick);
      tex.silk.onload = null;
      tex.end.onload = null;
      tex.gather.onload = null;
    };
  }, []);

  return (
    <div ref={layerRef} className="ribbon-layer">
      <canvas ref={canvasRef} className="ribbon-canvas" aria-hidden="true" />
      <button ref={buttonRef} type="button" className="ribbon-bow-button" aria-label={label} />
    </div>
  );
}
