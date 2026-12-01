"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface RibbonState {
  /** 0 = neatly tied bow, 1 = knot completely untied & loops collapsed */
  untie: number;
  /** 0 = resting on envelope, 1 = released silk slid/draped clear off the envelope */
  release: number;
  /** Which tail is being pulled / led the untie */
  side: "left" | "right";
  /** Live elastic pointer follow offset (in SVG units) while dragging */
  dragX: number;
  dragY: number;
  isDragging: boolean;
  isReleasing: boolean;
}

const INITIAL_STATE: RibbonState = {
  untie: 0,
  release: 0,
  side: "right",
  dragX: 0,
  dragY: 0,
  isDragging: false,
  isReleasing: false,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

interface Vec2 {
  x: number;
  y: number;
}

function cubicPoint(p0: Vec2, p1: Vec2, p2: Vec2, p3: Vec2, t: number): Vec2 {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  return {
    x: uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x,
    y: uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y,
  };
}

function cubicTangent(p0: Vec2, p1: Vec2, p2: Vec2, p3: Vec2, t: number): Vec2 {
  const u = 1 - t;
  const dx =
    3 * u * u * (p1.x - p0.x) +
    6 * u * t * (p2.x - p1.x) +
    3 * t * t * (p3.x - p2.x);
  const dy =
    3 * u * u * (p1.y - p0.y) +
    6 * u * t * (p2.y - p1.y) +
    3 * t * t * (p3.y - p2.y);
  const len = Math.hypot(dx, dy) || 1;
  return { x: dx / len, y: dy / len };
}

/**
 * Builds a filled variable-width silk ribbon tail path with a natural bias-cut end
 * and a separate longitudinal silk highlight spine path along the fabric ridge.
 */
function buildTailPaths(
  p0: Vec2,
  p1: Vec2,
  p2: Vec2,
  p3: Vec2,
  startHalfW: number,
  endHalfW: number,
  biasAngle: number,
) {
  const steps = 18;
  const leftEdge: Vec2[] = [];
  const rightEdge: Vec2[] = [];
  const ridgeLeft: Vec2[] = [];
  const ridgeRight: Vec2[] = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const pt = cubicPoint(p0, p1, p2, p3, t);
    const tan = cubicTangent(p0, p1, p2, p3, t);
    const norm = { x: -tan.y, y: tan.x };

    // Gathered narrow pinch emerging from the knot, opening gracefully along drape
    const gather = 0.52 + 0.48 * smoothstep(0, 0.35, t);
    const hw = lerp(startHalfW, endHalfW, Math.pow(t, 0.72)) * gather;
    // Slight diagonal bias-cut tip at the end (t -> 1)
    const tipShift = i === steps ? biasAngle * hw : 0;

    leftEdge.push({
      x: pt.x - norm.x * hw + tan.x * tipShift,
      y: pt.y - norm.y * hw + tan.y * tipShift,
    });
    rightEdge.push({
      x: pt.x + norm.x * hw - tan.x * tipShift,
      y: pt.y + norm.y * hw - tan.y * tipShift,
    });

    // Inner silk fold ridge running off-center along the ribbon belly
    const ridgeOffset = Math.sin(t * Math.PI * 1.4) * hw * 0.22;
    const ridgeHW = hw * 0.34;
    ridgeLeft.push({
      x: pt.x + norm.x * (ridgeOffset - ridgeHW),
      y: pt.y + norm.y * (ridgeOffset - ridgeHW),
    });
    ridgeRight.push({
      x: pt.x + norm.x * (ridgeOffset + ridgeHW),
      y: pt.y + norm.y * (ridgeOffset + ridgeHW),
    });
  }

  const fmt = (p: Vec2) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  const body =
    `M ${fmt(leftEdge[0])} ` +
    leftEdge.slice(1).map((p) => `L ${fmt(p)}`).join(" ") +
    " " +
    rightEdge
      .slice()
      .reverse()
      .map((p) => `L ${fmt(p)}`)
      .join(" ") +
    " Z";

  const highlight =
    `M ${fmt(ridgeLeft[0])} ` +
    ridgeLeft.slice(1).map((p) => `L ${fmt(p)}`).join(" ") +
    " " +
    ridgeRight
      .slice()
      .reverse()
      .map((p) => `L ${fmt(p)}`)
      .join(" ") +
    " Z";

  return { body, highlight, tip: cubicPoint(p0, p1, p2, p3, 1) };
}

/**
 * Interactive ivory silk satin ribbon & naturally draped bow.
 * Supports mouse & touch dragging on either tail (with elastic stretch & spring resistance)
 * as well as tap/click to smoothly untie the knot, release the straps, and slide clear
 * before triggering the envelope opening.
 */
export function SilkRibbon({
  onUntied,
  label,
}: {
  onUntied: () => void;
  label: string;
}) {
  const [state, setState] = useState<RibbonState>(INITIAL_STATE);
  const stateRef = useRef<RibbonState>(INITIAL_STATE);

  const commitState = useCallback(
    (updater: RibbonState | ((prev: RibbonState) => RibbonState)) => {
      const next =
        typeof updater === "function" ? updater(stateRef.current) : updater;
      stateRef.current = next;
      setState(next);
    },
    [],
  );

  const animRef = useRef<number | null>(null);
  const finishedRef = useRef(false);
  const dragSessionRef = useRef<{
    pointerId: number;
    side: "left" | "right";
    startX: number;
    startY: number;
    maxDist: number;
    baseUntie: number;
  } | null>(null);

  const stopAnim = useCallback(() => {
    if (animRef.current !== null) {
      window.cancelAnimationFrame(animRef.current);
      animRef.current = null;
    }
  }, []);

  useEffect(() => stopAnim, [stopAnim]);

  const completeRelease = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    onUntied();
  }, [onUntied]);

  const runUntieAndRelease = useCallback(
    (side: "left" | "right") => {
      stopAnim();
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        completeRelease();
        return;
      }

      const startUntie = stateRef.current.untie;
      const startDragX = stateRef.current.dragX;
      const startDragY = stateRef.current.dragY;
      const untieRemaining = Math.max(0.18, 1 - startUntie);
      const untieDuration = 1650 * untieRemaining;
      const releaseDuration = 1250;
      const t0 = performance.now();

      const tick = (now: number) => {
        const elapsed = now - t0;

        if (elapsed < untieDuration) {
          const k = clamp01(elapsed / untieDuration);
          // Smooth physical pull acceleration then gentle settle as knot releases
          const eased = 1 - Math.pow(1 - k, 2.4);
          const nextUntie = lerp(startUntie, 1, eased);
          const dragFade = 1 - smoothstep(0.35, 1, k);
          commitState((prev) => ({
            ...prev,
            side,
            untie: nextUntie,
            dragX: startDragX * dragFade,
            dragY: startDragY * dragFade,
            isDragging: false,
            isReleasing: false,
          }));
          animRef.current = window.requestAnimationFrame(tick);
          return;
        }

        const relElapsed = elapsed - untieDuration;
        if (relElapsed < releaseDuration) {
          const r = clamp01(relElapsed / releaseDuration);
          // Soft silk gravity slide with smooth start
          const easedRel = r < 0.5 ? 2 * r * r : 1 - Math.pow(-2 * r + 2, 2) / 2;
          commitState((prev) => ({
            ...prev,
            side,
            untie: 1,
            release: easedRel,
            dragX: 0,
            dragY: 0,
            isDragging: false,
            isReleasing: true,
          }));
          animRef.current = window.requestAnimationFrame(tick);
          return;
        }

        commitState((prev) => ({
          ...prev,
          side,
          untie: 1,
          release: 1,
          isDragging: false,
          isReleasing: true,
        }));
        completeRelease();
      };

      animRef.current = window.requestAnimationFrame(tick);
    },
    [commitState, completeRelease, stopAnim],
  );

  const springBackToTied = useCallback(() => {
    stopAnim();
    const startUntie = stateRef.current.untie;
    const startDragX = stateRef.current.dragX;
    const startDragY = stateRef.current.dragY;
    const duration = 520;
    const t0 = performance.now();

    const tick = (now: number) => {
      const k = clamp01((now - t0) / duration);
      const eased = 1 - Math.pow(1 - k, 3);
      commitState((prev) => ({
        ...prev,
        untie: lerp(startUntie, 0, eased),
        dragX: lerp(startDragX, 0, eased),
        dragY: lerp(startDragY, 0, eased),
        isDragging: false,
      }));
      if (k < 1) {
        animRef.current = window.requestAnimationFrame(tick);
      }
    };

    animRef.current = window.requestAnimationFrame(tick);
  }, [commitState, stopAnim]);

  function handlePointerDown(
    e: React.PointerEvent<HTMLElement>,
    side: "left" | "right",
  ) {
    if (stateRef.current.isReleasing || finishedRef.current) return;
    stopAnim();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragSessionRef.current = {
      pointerId: e.pointerId,
      side,
      startX: e.clientX,
      startY: e.clientY,
      maxDist: 0,
      baseUntie: stateRef.current.untie,
    };
    commitState((prev) => ({
      ...prev,
      side,
      isDragging: true,
    }));
  }

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    const sess = dragSessionRef.current;
    if (!sess || sess.pointerId !== e.pointerId) return;

    const dx = e.clientX - sess.startX;
    const dy = e.clientY - sess.startY;
    const dist = Math.hypot(dx, dy);
    if (dist > sess.maxDist) sess.maxDist = dist;

    // Pulling downward & outward in the tail's natural direction gives full leverage;
    // pulling in any downward/sideways direction still responds naturally.
    const dirX = sess.side === "left" ? -0.45 : 0.45;
    const dirY = 0.89;
    const directionalPull = Math.max(0, dx * dirX + dy * dirY);
    const effectivePull = Math.max(directionalPull, dist * 0.62);
    const nextUntie = clamp01(sess.baseUntie + effectivePull / 145);

    // Clamp live elastic tip follow in SVG units so the silk stretches naturally
    const dragX = Math.max(-75, Math.min(75, dx * 0.65));
    const dragY = Math.max(-20, Math.min(95, dy * 0.65));

    commitState((prev) => ({
      ...prev,
      side: sess.side,
      untie: nextUntie,
      dragX,
      dragY,
      isDragging: true,
    }));

    // Auto-release once pulled past 86% so dragging past threshold feels effortless
    if (nextUntie >= 0.86) {
      dragSessionRef.current = null;
      runUntieAndRelease(sess.side);
    }
  }

  function handlePointerUp(e: React.PointerEvent<HTMLElement>) {
    const sess = dragSessionRef.current;
    if (!sess || sess.pointerId !== e.pointerId) return;
    dragSessionRef.current = null;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const cur = stateRef.current;
    // Either a tap/click (small movement) or pulling past ~38% unties smoothly with momentum
    if (sess.maxDist < 12 || cur.untie >= 0.38) {
      runUntieAndRelease(sess.side);
    } else {
      springBackToTied();
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLButtonElement>) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!stateRef.current.isReleasing && !finishedRef.current) {
        runUntieAndRelease("right");
      }
    }
  }

  // -----------------------------------------------------------
  // Compute Real-Time Silk Geometry from (untie, release, side)
  // -----------------------------------------------------------
  const p = state.untie;
  const rel = state.release;
  const pullSign = state.side === "left" ? -1 : 1;

  // Bow center in 420x420 local SVG coordinates
  const cx = 210;
  const cy = 148;

  // Center knot loosens, widens, tilts slightly toward pull side, then unfolds open
  const knotLoosen = smoothstep(0.05, 0.85, p);
  const knotOpen = smoothstep(0.62, 1.0, p);
  const knotScaleX = 1 + knotLoosen * 0.42;
  const knotScaleY = 1 - knotLoosen * 0.34;
  const knotRotate = pullSign * knotLoosen * 12;
  const knotDropY = cy + knotLoosen * 8;
  const knotOpacity = 1 - smoothstep(0.78, 1.0, p);

  // Left Loop (asymmetric, slightly fuller & lower drape like Image 2)
  // As it unties, the loop pulls inward & drops downward under gravity into a flat hanging strand
  const leftIsPulled = state.side === "left";
  const leftLoopDraw = leftIsPulled ? smoothstep(0.0, 0.78, p) : smoothstep(0.08, 0.92, p);
  const leftSlack = smoothstep(0.08, 0.98, p);
  const leftReach = leftIsPulled ? lerp(116, 18, leftLoopDraw) : lerp(116, 26, leftLoopDraw);
  const leftDroop = leftIsPulled ? lerp(18, 114, leftSlack) : lerp(18, 102, leftSlack);
  const leftBelly = leftIsPulled ? lerp(46, 9, leftLoopDraw) : lerp(46, 10, leftLoopDraw);
  const leftPinchShift = pullSign * smoothstep(0.55, 1, p) * 10;

  const lStart = { x: cx - 10 + leftPinchShift, y: cy - 2 + leftSlack * 12 };
  const lTip = { x: cx - leftReach, y: cy + leftDroop };
  const leftLoopFront = `
    M ${lStart.x},${lStart.y - 7 * (1 - leftLoopDraw * 0.5)}
    C ${cx - leftReach * 0.48},${cy - leftBelly * 0.9 + leftSlack * 24} ${lTip.x + 8},${lTip.y - leftBelly * 0.85} ${lTip.x},${lTip.y}
    C ${lTip.x - 4},${lTip.y + leftBelly * 0.82} ${cx - leftReach * 0.44},${cy + leftDroop * 0.55 + leftBelly * 0.78} ${lStart.x},${lStart.y + 8}
    Z
  `;
  const leftLoopInner = `
    M ${lStart.x - 6},${lStart.y - 2}
    C ${cx - leftReach * 0.52},${cy - leftBelly * 0.42 + leftSlack * 22} ${lTip.x + 14},${lTip.y - leftBelly * 0.38} ${lTip.x + 8},${lTip.y + 2}
    C ${lTip.x + 14},${lTip.y + leftBelly * 0.4} ${cx - leftReach * 0.5},${cy + leftDroop * 0.55 + leftBelly * 0.28} ${lStart.x - 6},${lStart.y + 5}
    Z
  `;
  const leftLoopCrease = `
    M ${lStart.x - 4},${lStart.y + 1}
    Q ${cx - leftReach * 0.55},${cy + leftDroop * 0.5 - 6} ${lTip.x + 16},${lTip.y - 2}
    Q ${cx - leftReach * 0.55},${cy + leftDroop * 0.5 + 3} ${lStart.x - 4},${lStart.y + 4}
    Z
  `;

  // Right Loop (subtly higher/tucked asymmetry like Image 2)
  const rightIsPulled = state.side === "right";
  const rightLoopDraw = rightIsPulled ? smoothstep(0.0, 0.78, p) : smoothstep(0.08, 0.92, p);
  const rightSlack = smoothstep(0.08, 0.98, p);
  const rightReach = rightIsPulled ? lerp(106, 18, rightLoopDraw) : lerp(106, 26, rightLoopDraw);
  const rightDroop = rightIsPulled ? lerp(10, 110, rightSlack) : lerp(10, 96, rightSlack);
  const rightBelly = rightIsPulled ? lerp(42, 9, rightLoopDraw) : lerp(42, 10, rightLoopDraw);

  const rStart = { x: cx + 10 + leftPinchShift, y: cy - 3 + rightSlack * 12 };
  const rTip = { x: cx + rightReach, y: cy + rightDroop };
  const rightLoopFront = `
    M ${rStart.x},${rStart.y - 7 * (1 - rightLoopDraw * 0.5)}
    C ${cx + rightReach * 0.46},${cy - rightBelly * 0.88 + rightSlack * 24} ${rTip.x - 8},${rTip.y - rightBelly * 0.84} ${rTip.x},${rTip.y}
    C ${rTip.x + 4},${rTip.y + rightBelly * 0.82} ${cx + rightReach * 0.46},${cy + rightDroop * 0.55 + rightBelly * 0.76} ${rStart.x},${rStart.y + 8}
    Z
  `;
  const rightLoopInner = `
    M ${rStart.x + 6},${rStart.y - 2}
    C ${cx + rightReach * 0.5},${cy - rightBelly * 0.38 + rightSlack * 22} ${rTip.x - 14},${rTip.y - rightBelly * 0.36} ${rTip.x - 8},${rTip.y + 2}
    C ${rTip.x - 14},${rTip.y + rightBelly * 0.38} ${cx + rightReach * 0.48},${cy + rightDroop * 0.55 + rightBelly * 0.25} ${rStart.x + 6},${rStart.y + 5}
    Z
  `;
  const rightLoopCrease = `
    M ${rStart.x + 4},${rStart.y + 1}
    Q ${cx + rightReach * 0.55},${cy + rightDroop * 0.5 - 5} ${rTip.x - 15},${rTip.y - 1}
    Q ${cx + rightReach * 0.55},${cy + rightDroop * 0.5 + 3} ${rStart.x + 4},${rStart.y + 4}
    Z
  `;

  // Hanging Silk Ribbon Tails (Left & Right) with continuous morphing & live elastic pull
  const leftPullFollowX = leftIsPulled ? state.dragX : 0;
  const leftPullFollowY = leftIsPulled ? state.dragY : 0;
  const rightPullFollowX = rightIsPulled ? state.dragX : 0;
  const rightPullFollowY = rightIsPulled ? state.dragY : 0;

  const swayRel = Math.sin(rel * Math.PI * 1.4) * 16;

  // Left tail: gentle S-curve hanging down-left; lengthens & straightens when pulled
  const lt0 = { x: cx - 8 + p * (leftIsPulled ? -6 : 4), y: cy + 12 + p * 12 };
  const lt1 = {
    x: cx - lerp(32, leftIsPulled ? 44 : 24, p) + leftPullFollowX * 0.25,
    y: cy + lerp(58, leftIsPulled ? 95 : 74, p) + leftPullFollowY * 0.25,
  };
  const lt2 = {
    x: cx - lerp(28, leftIsPulled ? 68 : 42, p) + leftPullFollowX * 0.6 + swayRel * 0.5,
    y: cy + lerp(112, leftIsPulled ? 168 : 138, p) + leftPullFollowY * 0.6,
  };
  const lt3 = {
    x: cx - lerp(48, leftIsPulled ? 86 : 52, p) + leftPullFollowX + swayRel,
    y: cy + lerp(164, leftIsPulled ? 228 : 196, p) + leftPullFollowY,
  };
  const leftTail = buildTailPaths(lt0, lt1, lt2, lt3, 12, 18, 0.38);

  // Right tail: soft sweeping S-drape down-right (asymmetric length & angle)
  const rt0 = { x: cx + 8 + p * (rightIsPulled ? 6 : -4), y: cy + 10 + p * 12 };
  const rt1 = {
    x: cx + lerp(36, rightIsPulled ? 48 : 26, p) + rightPullFollowX * 0.25,
    y: cy + lerp(52, rightIsPulled ? 92 : 70, p) + rightPullFollowY * 0.25,
  };
  const rt2 = {
    x: cx + lerp(44, rightIsPulled ? 76 : 46, p) + rightPullFollowX * 0.6 - swayRel * 0.45,
    y: cy + lerp(104, rightIsPulled ? 164 : 134, p) + rightPullFollowY * 0.6,
  };
  const rt3 = {
    x: cx + lerp(58, rightIsPulled ? 94 : 56, p) + rightPullFollowX - swayRel * 0.85,
    y: cy + lerp(152, rightIsPulled ? 224 : 190, p) + rightPullFollowY,
  };
  const rightTail = buildTailPaths(rt0, rt1, rt2, rt3, 12, 18, -0.42);

  // Vertical Strap Pinch Relaxation (26px pinched -> 42px relaxed as knot unties)
  const strapPinch = 1 - smoothstep(0.1, 0.85, p);
  const topStrapTranslateY = -rel * 116;
  const bottomStrapTranslateY = rel * 116;
  const topStrapSwayX = Math.sin(rel * Math.PI * 1.6) * 14;
  const bottomStrapSwayX = -Math.sin(rel * Math.PI * 1.3) * 12;
  const bowReleaseY = rel * 240;
  const bowReleaseX = Math.sin(rel * Math.PI * 1.2) * (12 * pullSign);

  // Pinched vertical strap SVG path (in 100x500 viewBox for top/bottom half)
  const pinchInset = 14 * strapPinch;
  const topStrapPath = `
    M 28,0 L 72,0
    C 72,340 ${72 - pinchInset * 0.4},460 ${72 - pinchInset},500
    L ${28 + pinchInset},500
    C ${28 + pinchInset * 0.4},460 28,340 28,0 Z
  `;
  const bottomStrapPath = `
    M ${28 + pinchInset},0
    L ${72 - pinchInset},0
    C ${72 - pinchInset * 0.4},40 72,160 72,500
    L 28,500
    C 28,160 ${28 + pinchInset * 0.4},40 ${28 + pinchInset},0 Z
  `;

  return (
    <div className="silk-ribbon-layer">
      {/* Top Vertical Ribbon Band (gathers softly into the knot, slides up with fabric wave on release) */}
      <div
        className="silk-strap silk-strap--top"
        style={{
          transform: `translate3d(calc(-50% + ${topStrapSwayX.toFixed(1)}px), ${topStrapTranslateY.toFixed(2)}%, 0)`,
        }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 100 500" preserveAspectRatio="none" className="silk-strap__svg">
          <defs>
            <linearGradient id="silkStrapGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d9ceba" />
              <stop offset="14%" stopColor="#efe7d8" />
              <stop offset="44%" stopColor="#fcfaf4" />
              <stop offset="68%" stopColor="#ede4d3" />
              <stop offset="88%" stopColor="#f8f4eb" />
              <stop offset="100%" stopColor="#cfc3ae" />
            </linearGradient>
            <linearGradient id="silkPinchShadow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="75%" stopColor="#9c8d75" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#7b6d57" stopOpacity="0.28" />
            </linearGradient>
            <pattern id="silkStrapWeave" patternUnits="userSpaceOnUse" width="120" height="120">
              <image href="/images/satin-texture.webp" width="120" height="120" opacity="0.16" />
            </pattern>
          </defs>
          <path d={topStrapPath} fill="url(#silkStrapGrad)" />
          <path d={topStrapPath} fill="url(#silkStrapWeave)" style={{ mixBlendMode: "multiply" }} />
          <path d={topStrapPath} fill="url(#silkPinchShadow)" />
          {/* Soft longitudinal fabric crease ridges radiating up from knot */}
          <path
            d={`M 43,500 Q 45,380 41,0`}
            stroke="rgba(160,145,120,0.22)"
            strokeWidth={1.6 * (0.4 + 0.6 * strapPinch)}
            fill="none"
          />
          <path
            d={`M 57,500 Q 55,390 59,0`}
            stroke="rgba(255,253,248,0.65)"
            strokeWidth={2 * (0.4 + 0.6 * strapPinch)}
            fill="none"
          />
        </svg>
      </div>

      {/* Bottom Vertical Ribbon Band (gathers up into knot, drapes down on release) */}
      <div
        className="silk-strap silk-strap--bottom"
        style={{
          transform: `translate3d(calc(-50% + ${bottomStrapSwayX.toFixed(1)}px), ${bottomStrapTranslateY.toFixed(2)}%, 0)`,
        }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 100 500" preserveAspectRatio="none" className="silk-strap__svg">
          <defs>
            <linearGradient id="silkStrapGradBottom" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d9ceba" />
              <stop offset="14%" stopColor="#efe7d8" />
              <stop offset="44%" stopColor="#fcfaf4" />
              <stop offset="68%" stopColor="#ede4d3" />
              <stop offset="88%" stopColor="#f8f4eb" />
              <stop offset="100%" stopColor="#cfc3ae" />
            </linearGradient>
            <linearGradient id="silkPinchShadowBottom" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#7b6d57" stopOpacity="0.26" />
              <stop offset="25%" stopColor="#9c8d75" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <pattern id="silkStrapWeaveBottom" patternUnits="userSpaceOnUse" width="120" height="120">
              <image href="/images/satin-texture.webp" width="120" height="120" opacity="0.16" />
            </pattern>
          </defs>
          <path d={bottomStrapPath} fill="url(#silkStrapGradBottom)" />
          <path d={bottomStrapPath} fill="url(#silkStrapWeaveBottom)" style={{ mixBlendMode: "multiply" }} />
          <path d={bottomStrapPath} fill="url(#silkPinchShadowBottom)" />
          <path
            d={`M 43,0 Q 46,120 42,500`}
            stroke="rgba(160,145,120,0.2)"
            strokeWidth={1.6 * (0.4 + 0.6 * strapPinch)}
            fill="none"
          />
          <path
            d={`M 58,0 Q 54,110 58,500`}
            stroke="rgba(255,253,248,0.65)"
            strokeWidth={2 * (0.4 + 0.6 * strapPinch)}
            fill="none"
          />
        </svg>
      </div>

      {/* Center Naturally Tied Ivory Satin Bow & Interactive Draggable Tails */}
      <div
        className="silk-bow-stage"
        style={{
          transform: `translate3d(calc(-50% + ${bowReleaseX.toFixed(1)}px), calc(-35% + ${bowReleaseY.toFixed(1)}px), 0)`,
        }}
      >
        <svg
          viewBox="0 0 420 420"
          className="silk-bow-svg"
          overflow="visible"
          aria-hidden="true"
        >
          <defs>
            <filter id="silkDropShadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="2" dy="6" stdDeviation="5" floodColor="#463824" floodOpacity="0.24" />
            </filter>
            <linearGradient id="silkLoopLeftGrad" x1="10%" y1="15%" x2="90%" y2="85%">
              <stop offset="0%" stopColor="#fdfbf6" />
              <stop offset="48%" stopColor="#f1e9da" />
              <stop offset="82%" stopColor="#e2d6c0" />
              <stop offset="100%" stopColor="#cfc0a7" />
            </linearGradient>
            <linearGradient id="silkLoopRightGrad" x1="90%" y1="15%" x2="10%" y2="85%">
              <stop offset="0%" stopColor="#fdfbf6" />
              <stop offset="45%" stopColor="#efe7d7" />
              <stop offset="84%" stopColor="#dfd3bd" />
              <stop offset="100%" stopColor="#ccc0a9" />
            </linearGradient>
            <linearGradient id="silkInnerShadowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#b9aa90" />
              <stop offset="55%" stopColor="#d5c8b2" />
              <stop offset="100%" stopColor="#c4b59c" />
            </linearGradient>
            <linearGradient id="silkTailGrad" x1="0%" y1="0%" x2="100%" y2="20%">
              <stop offset="0%" stopColor="#e2d6c1" />
              <stop offset="45%" stopColor="#f6f1e6" />
              <stop offset="78%" stopColor="#ede4d3" />
              <stop offset="100%" stopColor="#d3c5ad" />
            </linearGradient>
            <linearGradient id="silkTailHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fffdf9" stopOpacity="0" />
              <stop offset="50%" stopColor="#fffdf9" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#fffdf9" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="silkKnotGrad" cx="42%" cy="34%" r="65%">
              <stop offset="0%" stopColor="#fffdf9" />
              <stop offset="48%" stopColor="#efe7d8" />
              <stop offset="84%" stopColor="#d9ccb5" />
              <stop offset="100%" stopColor="#bfae93" />
            </radialGradient>
            <pattern id="silkBowWeave" patternUnits="userSpaceOnUse" width="140" height="140">
              <image href="/images/satin-texture.webp" width="140" height="140" opacity="0.15" />
            </pattern>
          </defs>

          <g filter="url(#silkDropShadow)">
            {/* Left & Right Hanging Ribbon Tails */}
            <g>
              <path d={leftTail.body} fill="url(#silkTailGrad)" />
              <path d={leftTail.body} fill="url(#silkBowWeave)" style={{ mixBlendMode: "multiply" }} />
              <path d={leftTail.highlight} fill="url(#silkTailHighlight)" />
            </g>
            <g>
              <path d={rightTail.body} fill="url(#silkTailGrad)" />
              <path d={rightTail.body} fill="url(#silkBowWeave)" style={{ mixBlendMode: "multiply" }} />
              <path d={rightTail.highlight} fill="url(#silkTailHighlight)" />
            </g>

            {/* Left Bow Loop (Back inner pocket + Front draped silk petal + Soft fold crease) */}
            <g opacity={1 - smoothstep(0.88, 1.0, p) * 0.25}>
              <path d={leftLoopFront} fill="url(#silkLoopLeftGrad)" />
              <path d={leftLoopFront} fill="url(#silkBowWeave)" style={{ mixBlendMode: "multiply" }} />
              <path d={leftLoopInner} fill="url(#silkInnerShadowGrad)" opacity={0.78 - leftLoopDraw * 0.4} />
              <path d={leftLoopCrease} fill="rgba(130, 114, 88, 0.22)" />
            </g>

            {/* Right Bow Loop */}
            <g opacity={1 - smoothstep(0.88, 1.0, p) * 0.25}>
              <path d={rightLoopFront} fill="url(#silkLoopRightGrad)" />
              <path d={rightLoopFront} fill="url(#silkBowWeave)" style={{ mixBlendMode: "multiply" }} />
              <path d={rightLoopInner} fill="url(#silkInnerShadowGrad)" opacity={0.76 - rightLoopDraw * 0.4} />
              <path d={rightLoopCrease} fill="rgba(130, 114, 88, 0.2)" />
            </g>

            {/* Center Folded Satin Knot (loosens, widens, and unfolds smoothly as untied) */}
            <g
              transform={`translate(${cx}, ${knotDropY}) rotate(${knotRotate}) scale(${knotScaleX}, ${knotScaleY})`}
              opacity={knotOpacity}
            >
              <path
                d={`
                  M -16,-11
                  C -9,-15 9,-15 16,-10
                  C 19,-4 19,6 15,12
                  C 8,16 -8,16 -15,11
                  C -19,5 -19,-5 -16,-11 Z
                `}
                fill="url(#silkKnotGrad)"
              />
              <path
                d={`
                  M -16,-11
                  C -9,-15 9,-15 16,-10
                  C 19,-4 19,6 15,12
                  C 8,16 -8,16 -15,11
                  C -19,5 -19,-5 -16,-11 Z
                `}
                fill="url(#silkBowWeave)"
                style={{ mixBlendMode: "multiply" }}
              />
              {/* Soft diagonal satin wrap fold across the knot */}
              <path
                d={`M -13,-4 Q 0,${-1 + knotOpen * 4} 14,3 Q 0,${6 + knotOpen * 4} -13,1 Z`}
                fill="rgba(142, 126, 100, 0.22)"
              />
              <path
                d="M -10,-7 Q 1,-10 11,-5"
                stroke="rgba(255,253,249,0.72)"
                strokeWidth="1.6"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          </g>
        </svg>

        {/* Accessible Keyboard & Center Bow Trigger */}
        <button
          type="button"
          className="silk-bow-center-trigger"
          onPointerDown={(e) => handlePointerDown(e, "right")}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          aria-label={label}
          disabled={state.isReleasing}
        />

        {/* Dedicated Grab & Pull Targets on Both Ribbon Tails (Mouse & Touch) */}
        <div
          className={`silk-tail-grab silk-tail-grab--left${state.isDragging && state.side === "left" ? " is-grabbing" : ""}`}
          onPointerDown={(e) => handlePointerDown(e, "left")}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-hidden="true"
        />
        <div
          className={`silk-tail-grab silk-tail-grab--right${state.isDragging && state.side === "right" ? " is-grabbing" : ""}`}
          onPointerDown={(e) => handlePointerDown(e, "right")}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
