"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { EASE_SOFT } from "@/lib/motion";
import { useIntro } from "./IntroProvider";

/*
 * Cream satin curtains framing the whole invitation, with a single pearl thread down each edge and pearl-hemmed swags above.
 *
 * When the invitation opens:
 *   1. Slide - both halves slide open with a straight edge and come to rest.
 *   2. Tie   - a single pearl thread wraps round each half at tie height, one pearl after another, from the
 *              curtain edge to the screen edge, where it is knotted. It cinches the cloth toward the side, so the edge sweeps
 *              from the top down to the tie and hangs below it. Two short pearl strands drop from the knot at the side.
 *
 * Each half is drawn on a canvas in thin horizontal slices, each squeezed toward the wall by its own amount.
 * Squeezing the cloth packs its folds closer together, which reads as gathered fabric. Drawing stops once
 * everything has settled. Nothing overshoots.
 */

const CURTAIN_SRC = "/images/opening/curtain.webp";
const PEARL_SRC = "/images/opening/pearl.webp";
/** Pearl sprite: 64px image, pearl centred at (28, 28) with radius 24. */
const SPRITE = { centre: 28, radius: 24, size: 64 };

/** Height of one slice, in CSS pixels. */
const SLICE_PX = 2;
/** Height of the tie, as a fraction of the screen (the hero can be taller than the screen on phones). */
const TIE_Y = 0.55;
/** Half-width (CSS px) below which the slimmer phone drape is used: the md breakpoint. */
const NARROW_HALF_PX = 384;

/** Share of each half the cloth covers: after the slide (straight edge), then once tied (top, tie, floor). */
const DRAPE = {
  wide: { slide: 0.46, top: 0.46, tie: 0.17, floor: 0.26 },
  // Phones: a slimmer drape so it never covers the names and date.
  narrow: { slide: 0.38, top: 0.38, tie: 0.2, floor: 0.28 },
};
type Drape = (typeof DRAPE)["wide"];
/** Slimmer drape once the guest scrolls past the hero, so the curtains frame the page without covering it. */
const TIGHT = {
  wide: { top: 0.16, tie: 0.075, floor: 0.12 },
  narrow: { top: 0.16, tie: 0.09, floor: 0.12 },
};
const TIGHT_SECONDS = 0.9;

// Timeline, in seconds after the invitation opens.
const SLIDE_DELAY = 0.5;
const SLIDE_SECONDS = 2.4;
const WRAP_START = SLIDE_DELAY + SLIDE_SECONDS + 0.15;
const WRAP_SECONDS = 0.8;
const GATHER_START = WRAP_START + 0.55;
const GATHER_SECONDS = 1.8;
/** Extra delay for cloth far from the tie, so the cloth nearest the strand moves first. */
const GATHER_FOLLOW = 0.35;
const DROP_START = GATHER_START + 0.9;
const DROP_SECONDS = 0.7;
const ALL_DONE = GATHER_START + GATHER_FOLLOW + GATHER_SECONDS + 0.1;

/** Share of the half a slice keeps once tied. `y` and `tie` are fractions of the screen height. */
function tiedCover(
  y: number,
  tie: number,
  d: Pick<Drape, "top" | "tie" | "floor">,
) {
  if (y < tie) return d.tie + (d.top - d.tie) * ((tie - y) / tie) ** 1.6;
  return d.tie + (d.floor - d.tie) * ((y - tie) / (1 - tie)) ** 1.5;
}

/** Cubic bezier easing (x1, y1, x2, y2), solved by bisection. */
function bezier(x1: number, y1: number, x2: number, y2: number) {
  const at = (u: number, a: number, b: number) =>
    3 * a * u * (1 - u) ** 2 + 3 * b * u * u * (1 - u) + u ** 3;
  return (t: number) => {
    let lo = 0;
    let hi = 1;
    for (let k = 0; k < 22; k++) {
      const mid = (lo + hi) / 2;
      if (at(mid, x1, x2) < t) lo = mid;
      else hi = mid;
    }
    return at((lo + hi) / 2, y1, y2);
  };
}
const slideEase = bezier(0.45, 0, 0.2, 1);
const gatherEase = bezier(0.55, 0, 0.3, 1);
const phase = (t: number, start: number, seconds: number) =>
  Math.min(1, Math.max(0, (t - start) / seconds));

function loadImage(src: string) {
  const img = new Image();
  img.src = src;
  return img;
}

function CurtainHalf({
  side,
  pulled,
  tight,
}: {
  side: "left" | "right";
  pulled: boolean;
  /** Gathered tighter while the guest reads the rest of the invitation. */
  tight: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const startRef = useRef<number | null>(null);
  /** Current blend toward the tight drape (0-1), animated from `from` to `to` starting at `at`. */
  const tightRef = useRef({ from: 0, to: 0, at: 0 });
  const kickRef = useRef<() => void>(() => {});

  // Ease toward (or away from) the tight drape whenever the guest crosses the end of the hero.
  useEffect(() => {
    const now = performance.now();
    const state = tightRef.current;
    const current =
      state.from +
      (state.to - state.from) *
        gatherEase(phase((now - state.at) / 1000, 0, TIGHT_SECONDS));
    tightRef.current = { from: current, to: tight ? 1 : 0, at: now };
    kickRef.current();
  }, [tight]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const left = side === "left";
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!pulled) startRef.current = null;
    else if (startRef.current === null) startRef.current = performance.now();

    const fabric = loadImage(CURTAIN_SRC);
    const pearl = loadImage(PEARL_SRC);
    let cloth: HTMLCanvasElement | null = null;
    let shadow: HTMLCanvasElement | null = null;
    let dpr = 1;
    let slice = 2;
    let frame = 0;

    // Unsqueezed cloth for this half (folds continue across the centre), plus the soft shadow the edge casts.
    const build = () => {
      if (!fabric.naturalWidth) return;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
      slice = Math.max(1, Math.round(SLICE_PX * dpr));
      const off = document.createElement("canvas");
      off.width = canvas.width;
      off.height = canvas.height;
      const o = off.getContext("2d");
      if (!o) return;
      // the satin folds texture, scaled to the hero height
      const tileW = fabric.naturalWidth * (off.height / fabric.naturalHeight);
      const shift = left ? 0 : off.width % tileW;
      for (let x = -shift; x < off.width; x += tileW)
        o.drawImage(fabric, x, 0, tileW, off.height);
      const shade = o.createLinearGradient(
        left ? 0 : off.width,
        0,
        left ? off.width : 0,
        0,
      );
      shade.addColorStop(0, "rgb(75 58 46 / 0.1)");
      shade.addColorStop(0.3, "rgb(75 58 46 / 0)");
      shade.addColorStop(0.97, "rgb(75 58 46 / 0)");
      shade.addColorStop(1, "rgb(75 58 46 / 0.16)");
      o.fillStyle = shade;
      o.fillRect(0, 0, off.width, off.height);
      cloth = off;

      const s = document.createElement("canvas");
      s.width = Math.round(18 * dpr);
      s.height = 1;
      const so = s.getContext("2d");
      if (so) {
        const g = so.createLinearGradient(
          left ? 0 : s.width,
          0,
          left ? s.width : 0,
          0,
        );
        g.addColorStop(0, "rgb(75 58 46 / 0.26)");
        g.addColorStop(1, "rgb(75 58 46 / 0)");
        so.fillStyle = g;
        so.fillRect(0, 0, s.width, 1);
      }
      shadow = s;
    };

    const drawPearl = (x: number, y: number, r: number) => {
      const k = r / SPRITE.radius;
      ctx.drawImage(
        pearl,
        x - SPRITE.centre * k,
        y - SPRITE.centre * k,
        SPRITE.size * k,
        SPRITE.size * k,
      );
    };

    const draw = (now: number) => {
      if (!cloth) return;
      const { width: w, height: h } = canvas;
      const start = startRef.current;
      const t = start === null ? 0 : reduce ? ALL_DONE : (now - start) / 1000;
      const heroPx = canvas.clientHeight || 1;
      const tie = (TIE_Y * Math.min(heroPx, window.innerHeight)) / heroPx;
      const drape =
        canvas.clientWidth < NARROW_HALF_PX ? DRAPE.narrow : DRAPE.wide;
      const r =
        (canvas.clientWidth < NARROW_HALF_PX
          ? 2.4
          : Math.min(4.2, Math.max(3, window.innerWidth * 0.0023))) * dpr;

      const slim =
        canvas.clientWidth < NARROW_HALF_PX ? TIGHT.narrow : TIGHT.wide;
      const tightState = tightRef.current;
      const tightPhase = reduce
        ? 1
        : phase((now - tightState.at) / 1000, 0, TIGHT_SECONDS);
      const tightness =
        tightState.from +
        (tightState.to - tightState.from) * gatherEase(tightPhase);

      const slid =
        1 - slideEase(phase(t, SLIDE_DELAY, SLIDE_SECONDS)) * (1 - drape.slide);
      const edgeAt: number[] = [];
      ctx.clearRect(0, 0, w, h);

      // 1. cloth slices, with the soft shadow just beyond the edge
      for (let y = 0, k = 0; y < h; y += slice, k++) {
        const mid = (y + slice / 2) / h;
        const gather = gatherEase(
          phase(
            t,
            GATHER_START + Math.abs(mid - tie) * GATHER_FOLLOW,
            GATHER_SECONDS,
          ),
        );
        const tied = slid + (tiedCover(mid, tie, drape) - slid) * gather;
        const cover =
          tied + (tiedCover(mid, tie, slim) - tied) * tightness * gather;
        const width = w * cover;
        const edge = left ? width : w - width;
        edgeAt[k] = edge;
        const rows = Math.min(slice, h - y);
        if (shadow)
          ctx.drawImage(
            shadow,
            left ? edge : edge - shadow.width,
            y,
            shadow.width,
            rows,
          );
        ctx.drawImage(cloth, 0, y, w, rows, left ? 0 : edge, y, width, rows);
      }

      // 2. pearl trim down the edge: a single thread
      if (pearl.naturalWidth) {
        const inward = left ? -1 : 1;
        {
          let travelled = 0;
          let px = edgeAt[0];
          let py = 0;
          for (let k = 1; k < edgeAt.length; k++) {
            const x = edgeAt[k];
            const y = k * slice;
            travelled += Math.hypot(x - px, y - py);
            px = x;
            py = y;
            if (travelled >= r * 2) {
              travelled -= r * 2;
              drawPearl(x + inward * r * 0.95, y, r);
            }
          }
        }

        // 3. the tie: a single pearl thread from the curtain edge round the gathered cloth to the screen edge,
        //    knotted there, with two short strands hanging at the side
        const wrap = phase(t, WRAP_START, WRAP_SECONDS);
        if (wrap > 0) {
          // tie pearls a touch smaller than the edge thread, so the knot reads as fine jewellery
          const tr = r * 0.85;
          const ty = tie * h;
          const side = left ? 1 : -1;
          const edge =
            edgeAt[Math.min(edgeAt.length - 1, Math.round(ty / slice))];
          // knot at the outer end, against the screen edge
          const kx = left ? tr * 1.7 : w - tr * 1.7;
          const from = edge - side * tr * 0.4;
          const span = Math.abs(kx - from);
          const sag = Math.min(span * 0.2, tr * 7);
          // thread hangs in a soft swag from the curtain edge to the knot; pearls spaced evenly along it
          const strand: [number, number][] = [];
          for (let i = 0; i <= 80; i++) {
            const u = i / 80;
            strand.push([
              from + (kx - from) * u,
              ty - tr * 0.5 + sag * Math.sin(Math.PI * u) * (1 - 0.35 * u),
            ]);
          }
          const beads: [number, number][] = [];
          let travelled = tr * 2;
          for (let i = 1; i < strand.length; i++) {
            travelled += Math.hypot(
              strand[i][0] - strand[i - 1][0],
              strand[i][1] - strand[i - 1][1],
            );
            if (travelled >= tr * 1.95) {
              travelled -= tr * 1.95;
              beads.push(strand[i]);
            }
          }
          const shown = Math.ceil(beads.length * wrap);
          for (let i = 0; i < shown; i++)
            drawPearl(beads[i][0], beads[i][1], tr);
          if (wrap >= 1) {
            // knot: a small rosette of pearls round a larger centre pearl
            for (let k = 0; k < 6; k++) {
              const a = (k / 6) * Math.PI * 2 - Math.PI / 2;
              drawPearl(
                kx + Math.cos(a) * tr * 1.35,
                ty - tr * 0.5 + Math.sin(a) * tr * 1.35,
                tr * 0.85,
              );
            }
            drawPearl(kx, ty - tr * 0.5, tr * 1.2);
            // two short strands falling from the knot at the side, each ending in a larger drop
            const drop = phase(t, DROP_START, DROP_SECONDS);
            for (const [length, lean] of [
              [6, 0.2],
              [4, 1.3],
            ]) {
              const visible = Math.ceil(length * drop);
              for (let i = 1; i <= visible; i++) {
                const last = i === length;
                const x =
                  kx + side * lean * tr + side * Math.sin(i * 0.45) * tr * 0.35;
                const y =
                  ty + tr * 1.2 + i * tr * 1.75 + (last ? tr * 0.35 : 0);
                drawPearl(x, y, last ? tr * 1.3 : tr * 0.85);
              }
            }
          }
        }
      }

      if ((start !== null && t < ALL_DONE + DROP_SECONDS) || tightPhase < 1)
        frame = requestAnimationFrame(draw);
    };

    const redraw = () => {
      cancelAnimationFrame(frame);
      build();
      draw(performance.now());
    };
    kickRef.current = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };

    fabric.onload = redraw;
    pearl.onload = redraw;
    if (fabric.complete) redraw();
    const observer = new ResizeObserver(redraw);
    observer.observe(canvas);
    return () => {
      fabric.onload = null;
      pearl.onload = null;
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [side, pulled]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-y-0 ${side === "left" ? "left-0" : "right-0"} h-full w-1/2`}
    />
  );
}

/** How far down the page (in screen heights) the curtains start gathering tighter. */
const TIGHTEN_AFTER = 0.55;

/**
 * The curtains stay fixed on screen for the whole invitation, like a stage frame.
 * Past the hero they gather tighter and the swags rise to a slim band, so every section stays readable.
 */
export function HeroCurtain() {
  const { opened } = useIntro();
  const [tight, setTight] = useState(false);
  const [settled, setSettled] = useState(false);
  const [viewportHeight, setViewportHeight] = useState<number | null>(null);
  const [viewportTop, setViewportTop] = useState(0);

  useEffect(() => {
    const viewport = window.visualViewport;

    const updateViewport = () => {
      setViewportHeight(viewport?.height ?? window.innerHeight);
      setViewportTop(viewport?.offsetTop ?? 0);
    };

    updateViewport();

    viewport?.addEventListener("resize", updateViewport);
    viewport?.addEventListener("scroll", updateViewport);
    window.addEventListener("resize", updateViewport);

    return () => {
      viewport?.removeEventListener("resize", updateViewport);
      viewport?.removeEventListener("scroll", updateViewport);
      window.removeEventListener("resize", updateViewport);
    };
  }, []);

  useEffect(() => {
    const check = () =>
      setTight(window.scrollY > window.innerHeight * TIGHTEN_AFTER);
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  // After the opening, later changes (scrolling in and out of the hero) start straight away.
  useEffect(() => {
    if (!opened) return;
    const id = window.setTimeout(
      () => setSettled(true),
      (SLIDE_DELAY + SLIDE_SECONDS + 1.5) * 1000,
    );
    return () => window.clearTimeout(id);
  }, [opened]);

  const valanceY = !opened ? "-115%" : tight ? "-52%" : "0%";

  return (
    // <div
    //   aria-hidden="true"
    //   className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
    // >
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-40 overflow-hidden"
      style={{
        top: `${viewportTop}px`,
        height: viewportHeight ? `${viewportHeight}px` : "100dvh",
      }}
    >
      <CurtainHalf side="left" pulled={opened} tight={opened && tight} />
      <CurtainHalf side="right" pulled={opened} tight={opened && tight} />
      {/* Pearl-hemmed swags; they drop in smoothly once the curtains are sliding */}
      <motion.div
        className="absolute inset-x-0 top-0 h-[clamp(80px,14vh,150px)] drop-shadow-[0_10px_10px_rgb(75_58_46/0.2)]"
        style={{
          backgroundImage: "url(/images/opening/valance.webp)",
          backgroundSize: "auto 100%",
          backgroundRepeat: "repeat-x",
        }}
        initial={{ y: "-115%" }}
        animate={{ y: valanceY }}
        transition={
          opened
            ? {
                duration: settled ? 0.9 : 1.4,
                ease: EASE_SOFT,
                delay: settled ? 0 : SLIDE_DELAY + SLIDE_SECONDS * 0.5,
              }
            : { duration: 0.3, ease: EASE_SOFT }
        }
      />
    </div>
  );
}
