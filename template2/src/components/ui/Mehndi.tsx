"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { useInView } from "motion/react";
import { useOnScreen } from "@/utils/useOnScreen";

/*
 * Henna (mehndi) line art in a deep henna-brown ink: a dhol, a pair of crossed shehnais, corner mandalas and a vine
 * border, with paisleys, rosettes, leaves and dots. When a piece scrolls into view its lines draw themselves in, like
 * henna being piped on, then its dots appear (globals.css: .mehndi). Afterwards the dhol gives a soft beat now and then
 * and the shehnai tassels sway. Every stroked line uses pathLength 1 so the drawing works the same for any shape.
 */

/** A line that draws itself in. */
const S = { pathLength: 1, className: "s" } as const;

/** A dotted line (shown after the lines are drawn). */
const D = { className: "dots" } as const;

/** Delay group: the lines inside start drawing after `d` seconds. */
function G({
  d = 0,
  children,
  className,
  transform,
}: {
  d?: number;
  children: ReactNode;
  className?: string;
  transform?: string;
}) {
  return (
    <g className={className} transform={transform} style={{ "--d": `${d}s` } as CSSProperties}>
      {children}
    </g>
  );
}

const r1 = (n: number) => Math.round(n * 10) / 10;

/** A point at radius r and angle deg (0 = right, 90 = down) around (cx, cy). */
function polar(r: number, deg: number, cx = 0, cy = 0) {
  const a = (deg * Math.PI) / 180;
  return [r1(cx + r * Math.cos(a)), r1(cy + r * Math.sin(a))] as const;
}

/** Filled dots. */
function Dots({ at, r = 1.8 }: { at: ReadonlyArray<readonly [number, number]>; r?: number }) {
  return (
    <>
      {at.map(([x, y], i) => (
        <circle key={i} className="fill" cx={x} cy={y} r={r} />
      ))}
    </>
  );
}

/** A rosette: a small centre, n pointed petals and a ring of dots. */
function Rosette({ x, y, r, n = 8 }: { x: number; y: number; r: number; n?: number }) {
  const petal =
    `M0 0 C${r1(r * 0.38)} ${r1(-r * 0.3)} ${r1(r * 0.36)} ${r1(-r * 0.78)} 0 ${-r} ` +
    `C${r1(-r * 0.36)} ${r1(-r * 0.78)} ${r1(-r * 0.38)} ${r1(-r * 0.3)} 0 0`;
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: n }, (_, i) => (
        <path key={i} {...S} d={petal} transform={`rotate(${(360 / n) * i})`} />
      ))}
      <circle {...S} r={r1(r * 0.24)} />
      <Dots at={Array.from({ length: n }, (_, i) => polar(r * 1.18, (360 / n) * i + 180 / n - 90))} r={1.3} />
    </g>
  );
}

/** A paisley (keri) with an inner outline, a small rosette inside and a curled tip; its foot at (x, y). */
function Paisley({ x, y, rotate = 0, size = 1 }: { x: number; y: number; rotate?: number; size?: number }) {
  const outer = "M0 0 C-24 0 -32 -28 -20 -46 C-10 -60 10 -62 18 -80 C26 -62 26 -30 16 -14 C11 -5 6 0 0 0 Z";
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${size})`}>
      <path {...S} d={outer} />
      <path {...S} d="M18 -80 C21 -89 13 -93 9 -87" />
      <path {...S} d={outer} transform="translate(1 -10) scale(0.66)" />
      <path {...D} d={outer} transform="translate(-1 6) scale(1.16)" />
      <Rosette x={-4} y={-27} r={8} n={6} />
    </g>
  );
}

/** An almond leaf with its midrib, from (x, y) pointing along `rotate` degrees. */
function Leaf({ x, y, rotate = 0, len = 18 }: { x: number; y: number; rotate?: number; len?: number }) {
  const w = r1(len * 0.28);
  const a = r1(len * 0.3);
  const b = r1(len * 0.7);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path {...S} d={`M0 0 C${a} ${-w} ${b} ${-w} ${len} 0 C${b} ${w} ${a} ${w} 0 0`} />
      <path {...S} d={`M0 0 L${r1(len * 0.82)} 0`} />
    </g>
  );
}

/* ----------------------------------------------------------------------------------------------------------------- */

/** The dhol: the barrel drum with its criss-cross rope lacing, a mandala on the right face, sticks and vines. */
function Dhol() {
  const laceA = "92,76 228,100 92,124 228,148 92,172 228,190";
  const laceB = "228,76 92,100 228,124 92,148 228,172 92,190";
  return (
    <svg viewBox="-10 -10 340 270">
      {/* vines curling up from behind the drum, ending in a paisley and a rosette */}
      <G d={1.5}>
        <path {...S} d="M66 196 C26 182 8 136 24 100 C34 78 26 58 12 50" />
        <Leaf x={20} y={150} rotate={200} len={20} />
        <Leaf x={24} y={112} rotate={-150} len={18} />
        <Leaf x={26} y={84} rotate={-30} len={16} />
        <Paisley x={12} y={50} rotate={-20} size={0.55} />
        <path {...S} d="M246 60 C268 40 296 38 306 16" />
        <Leaf x={276} y={42} rotate={-70} len={16} />
        <Rosette x={308} y={8} r={10} n={8} />
      </G>

      <g className="dhol-body">
        {/* the drum */}
        <G d={0}>
          <ellipse {...S} cx={76} cy={130} rx={20} ry={64} />
          <ellipse {...S} cx={244} cy={130} rx={24} ry={66} />
          <path {...S} d="M76 66 C130 46 190 46 244 64" />
          <path {...S} d="M76 194 C130 214 190 214 244 196" />
          <path {...S} d="M88 70 C100 100 100 160 88 190" />
          <path {...S} d="M232 68 C220 100 220 160 232 192" />
        </G>
        {/* rope lacing, the face mandala and the rings */}
        <G d={0.7}>
          <polyline {...S} points={laceA} />
          <polyline {...S} points={laceB} />
          <ellipse {...S} cx={76} cy={130} rx={12} ry={44} />
          <g transform="translate(244 130) scale(0.36 1)">
            <Rosette x={0} y={0} r={52} n={10} />
          </g>
          <ellipse {...S} cx={244} cy={130} rx={18} ry={56} />
        </G>
        <G d={1.6}>
          <Dots
            at={[
              [160, 88],
              [160, 112],
              [160, 136],
              [160, 160],
              [160, 182],
            ]}
            r={2.2}
          />
          <Dots
            at={[
              [124, 60],
              [196, 60],
              [124, 202],
              [196, 202],
            ]}
            r={1.6}
          />
        </G>
      </g>

      {/* the strap over the top */}
      <G d={1.1}>
        <path {...S} d="M90 70 C114 6 208 6 232 68" />
        <path {...D} d="M82 70 C108 -6 214 -6 240 68" />
      </G>

      {/* the two sticks */}
      <G d={1.2}>
        <path {...S} d="M262 216 C282 186 296 156 302 122" />
        <circle {...S} cx={303} cy={117} r={5} />
        <path {...S} d="M40 220 C28 182 34 146 56 118 C60 112 66 110 71 112" />
      </G>

      {/* tassels hanging from the rings */}
      <G d={1.3} className="tassel">
        <path {...S} d="M234 196 C236 206 234 214 230 222" />
        <circle {...S} cx={229} cy={226} r={3.2} />
        <path {...S} d="M225 229 L222 242 M229 230 L229 244 M233 229 L236 242" />
      </G>
      <G d={1.3} className="tassel">
        <path {...S} d="M86 192 C88 202 86 210 82 218" />
        <circle {...S} cx={81} cy={222} r={3.2} />
        <path {...S} d="M77 225 L74 238 M81 226 L81 240 M85 225 L88 238" />
      </G>
    </svg>
  );
}

/** One shehnai, pointing down from its mouthpiece at (0, 0): reed, tapering pipe, finger holes, flared bell. */
function Pipe() {
  return (
    <>
      <G d={0}>
        <path {...S} d="M-3 0 L3 0 L3 14 L-3 14 Z" />
        <path {...S} d="M-4 16 L-7.5 150" />
        <path {...S} d="M4 16 L7.5 150" />
        <path {...S} d="M-7.5 150 C-9 176 -22 194 -32 206" />
        <path {...S} d="M7.5 150 C9 176 22 194 32 206" />
        <ellipse {...S} cx={0} cy={206} rx={32} ry={7} />
      </G>
      <G d={0.8}>
        <ellipse {...S} cx={0} cy={16} rx={5} ry={1.6} />
        <ellipse {...S} cx={0} cy={42} rx={5.6} ry={1.8} />
        <ellipse {...S} cx={0} cy={150} rx={8} ry={2.4} />
        <path {...S} d="M-22 194 Q-16 185 -10 193 Q-4 185 2 193 Q8 185 14 193 Q20 185 24 194" />
      </G>
      <G d={1.6}>
        <Dots
          at={[
            [0, 62],
            [0, 78],
            [0, 94],
            [0, 110],
            [0, 126],
          ]}
          r={2}
        />
        <Dots
          at={[
            [-16, 201],
            [-6, 202],
            [6, 202],
            [16, 201],
          ]}
          r={1.3}
        />
      </G>
      <G d={1.3} className="tassel">
        <path {...S} d="M5 42 C16 54 18 68 14 82" />
        <circle {...S} cx={14} cy={86} r={3.2} />
        <path {...S} d="M10 89 L7 103 M14 90 L14 105 M18 89 L21 103" />
      </G>
    </>
  );
}

/** A pair of shehnais crossed, tied with a ribbon bow, with vines curling out from the bells. */
function Shehnai() {
  return (
    <svg viewBox="-10 -10 340 290">
      <G d={1.5}>
        <path {...S} d="M112 222 C80 240 44 230 32 204 C24 186 32 172 48 174" />
        <Leaf x={70} y={232} rotate={160} len={18} />
        <Leaf x={36} y={214} rotate={-120} len={16} />
        <Paisley x={48} y={174} rotate={60} size={0.5} />
        <path {...S} d="M208 222 C240 240 276 230 288 204 C296 186 288 172 272 174" />
        <Leaf x={250} y={232} rotate={20} len={18} />
        <Leaf x={284} y={214} rotate={-60} len={16} />
        <Paisley x={272} y={174} rotate={-60} size={0.5} />
      </G>
      <g transform="translate(108 18) rotate(-28)">
        <Pipe />
      </g>
      <g transform="translate(212 18) rotate(28)">
        <Pipe />
      </g>
      {/* the bow where they cross */}
      <G d={1.1}>
        <path {...S} d="M160 115 C138 98 128 124 160 115 C192 98 202 124 160 115" />
        <path {...S} d="M160 115 C154 130 150 142 145 154" />
        <path {...S} d="M160 115 C166 130 170 142 175 154" />
        <circle {...S} cx={160} cy={115} r={3.5} />
      </G>
    </svg>
  );
}

/** A quarter mandala of henna lace for a top corner (drawn for the top left; the corner is at 0, 0). */
function Corner() {
  const petals = Array.from({ length: 6 }, (_, i) => {
    const a = 7.5 + i * 15;
    const [x1, y1] = polar(44, a - 6);
    const [x2, y2] = polar(44, a + 6);
    const [tx, ty] = polar(70, a);
    const [c1x, c1y] = polar(60, a - 7);
    const [c2x, c2y] = polar(60, a + 7);
    return `M${x1} ${y1} Q${c1x} ${c1y} ${tx} ${ty} Q${c2x} ${c2y} ${x2} ${y2}`;
  });
  const scallops = Array.from({ length: 9 }, (_, i) => {
    const a = i * 10;
    const [x1, y1] = polar(100, a);
    const [x2, y2] = polar(100, a + 10);
    const [cx, cy] = polar(114, a + 5);
    return `M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`;
  });
  const spokes = Array.from({ length: 7 }, (_, i) => {
    const [x1, y1] = polar(8, i * 15);
    const [x2, y2] = polar(34, i * 15);
    return `M${x1} ${y1} L${x2} ${y2}`;
  });
  const [px, py] = polar(150, 45);
  const [l1x, l1y] = polar(124, 18);
  const [l2x, l2y] = polar(124, 72);
  return (
    <svg viewBox="0 0 240 240">
      <G d={0}>
        <path {...S} d="M40 0 A40 40 0 0 1 0 40" />
        <path {...S} d="M74 0 A74 74 0 0 1 0 74" />
        <path {...S} d="M100 0 A100 100 0 0 1 0 100" />
      </G>
      <G d={0.6}>
        {spokes.map((d, i) => (
          <path key={`k${i}`} {...S} d={d} />
        ))}
        {petals.map((d, i) => (
          <path key={`p${i}`} {...S} d={d} />
        ))}
        {scallops.map((d, i) => (
          <path key={`s${i}`} {...S} d={d} />
        ))}
      </G>
      <G d={1.1}>
        <path {...D} d="M132 0 A132 132 0 0 1 0 132" />
        <Paisley x={px} y={py} rotate={135} size={0.6} />
        <Leaf x={l1x} y={l1y} rotate={18} len={22} />
        <Leaf x={l2x} y={l2y} rotate={72} len={22} />
      </G>
      <G d={1.6}>
        <Dots at={Array.from({ length: 13 }, (_, i) => polar(87, i * 7.5))} r={1.6} />
        <Dots at={Array.from({ length: 6 }, (_, i) => polar(56, 7.5 + i * 15))} r={1.4} />
      </G>
    </svg>
  );
}

/** A slim vine border: a rosette in the middle, waving vines with leaves either side, paisleys at the ends. */
function VineHalf() {
  return (
    <>
      <path {...S} d="M282 35 C254 12 226 58 196 35 S138 12 110 35 S70 56 52 42" />
      <Leaf x={238} y={26} rotate={-150} len={14} />
      <Leaf x={210} y={44} rotate={150} len={14} />
      <Leaf x={152} y={26} rotate={-150} len={14} />
      <Leaf x={124} y={44} rotate={150} len={14} />
      <Paisley x={50} y={42} rotate={-100} size={0.42} />
      <Dots
        at={[
          [224, 50],
          [166, 18],
          [138, 50],
          [90, 22],
        ]}
        r={1.4}
      />
    </>
  );
}

function Vine() {
  return (
    <svg viewBox="0 0 600 70">
      <G d={0.3}>
        <VineHalf />
      </G>
      <G d={0.3} transform="translate(600 0) scale(-1 1)">
        <VineHalf />
      </G>
      <G d={0}>
        <Rosette x={300} y={35} r={15} n={8} />
      </G>
    </svg>
  );
}

const ART = { dhol: Dhol, shehnai: Shehnai, corner: Corner, vine: Vine };

export function Mehndi({ art, className = "" }: { art: keyof typeof ART; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const drawn = useInView(ref, { once: true, amount: 0.3 });
  // the dhol's beat and the tassels' sway run only while on screen (data-on-screen, set without a re-render)
  useOnScreen(ref);
  const Art = ART[art];
  return (
    <div ref={ref} className={`mehndi mehndi--${art} ${className}`.trim()} data-drawn={drawn} aria-hidden="true">
      <Art />
    </div>
  );
}
