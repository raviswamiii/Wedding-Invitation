"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";
import { wedding } from "@/data/wedding";
import { formatLongDate, formatTime } from "@/utils/date";

/** Builds deformed swallow-tail dhwaja SVG geometry cleanly anchored at pole (x=18). */
function computeDhwajaPaths(unfurl: number, phase: number, windAmp: number) {
  const u = Math.max(0, Math.min(1, unfurl));
  const width = 14 + 100 * u;
  const sag = (1 - u) * 28;

  const wy1 = Math.sin(phase - 1.1) * (1.2 * u) * windAmp;
  const wy2 = Math.sin(phase - 2.3) * (2.6 * u) * windAmp;
  const wy3 = Math.sin(phase - 3.5) * (4.2 * u) * windAmp;
  const wxTip = Math.cos(phase - 3.1) * (1.8 * u) * windAmp;

  const c1x = 18 + width * 0.35;
  const c1y = 20 + sag * 0.14 + wy1;
  const c2x = 18 + width * 0.7;
  const c2y = 21 + sag * 0.3 + wy2;

  const topTipX = 18 + width + wxTip;
  const topTipY = 20 + sag * 0.45 + wy3;

  const notchX = 18 + width * 0.82 + wxTip * 0.6;
  const notchY = 46 + sag * 0.72 + wy2 * 1.15;

  const botTipX = 18 + width + wxTip * 0.8;
  const botTipY = 72 + sag + wy3 * 0.95;

  const b2x = 18 + width * 0.7;
  const b2y = 70 + sag * 0.56 + wy2 * 0.9;
  const b1x = 18 + width * 0.35;
  const b1y = 71 + sag * 0.24 + wy1 * 0.8;

  const mainPath = [
    `M 18 20`,
    `C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${topTipX.toFixed(2)} ${topTipY.toFixed(2)}`,
    `L ${notchX.toFixed(2)} ${notchY.toFixed(2)}`,
    `L ${botTipX.toFixed(2)} ${botTipY.toFixed(2)}`,
    `C ${b2x.toFixed(2)} ${b2y.toFixed(2)}, ${b1x.toFixed(2)} ${b1y.toFixed(2)}, 18 72 Z`,
  ].join(" ");

  const highlightPath = [
    `M 19 25`,
    `C ${c1x.toFixed(2)} ${(c1y + 5.5).toFixed(2)}, ${c2x.toFixed(2)} ${(c2y + 6.5).toFixed(2)}, ${(topTipX - 8 * u).toFixed(2)} ${(topTipY + 6.5).toFixed(2)}`,
    `Q ${(18 + width * 0.52).toFixed(2)} ${(36 + sag * 0.36 + wy2).toFixed(2)}, 19 36 Z`,
  ].join(" ");

  return { mainPath, highlightPath, wy2, sag, u };
}

const INITIAL_FOLDED_PATHS = computeDhwajaPaths(0.08, 0, 0);
const REDUCED_FULL_PATHS = computeDhwajaPaths(1, 0, 0);

/**
 * Natural Top-to-Bottom Opening & Printed Invitation Flow:
 * - Coordinated GSAP timeline reveals the rising flagpole, unfurling saffron dhwaja
 *   with continuous wind deformation, and the couple typography rising cleanly from
 *   behind the foreground temple silhouette via layer stacking and clip-path masking.
 */
export function CinematicOpening() {
  const heroRef = useRef<HTMLElement>(null);
  const poleWrapRef = useRef<HTMLDivElement>(null);
  const clothGroupRef = useRef<SVGGElement>(null);
  const clothPathRef = useRef<SVGPathElement>(null);
  const clothHighlightRef = useRef<SVGPathElement>(null);
  const clothClipPathRef = useRef<SVGPathElement>(null);
  const flagTextRef = useRef<SVGGElement>(null);
  const namesGroupRef = useRef<HTMLDivElement>(null);
  const lineOneRef = useRef<HTMLSpanElement>(null);
  const wedsRef = useRef<HTMLSpanElement>(null);
  const lineTwoRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = heroRef.current;
    if (!root) return;

    const applyFlagFrame = (unfurl: number, phase: number, windAmp: number) => {
      const { mainPath, highlightPath, wy2, sag, u } = computeDhwajaPaths(
        unfurl,
        phase,
        windAmp,
      );
      clothPathRef.current?.setAttribute("d", mainPath);
      clothClipPathRef.current?.setAttribute("d", mainPath);
      clothHighlightRef.current?.setAttribute("d", highlightPath);

      if (flagTextRef.current) {
        const sx = (0.22 + 0.78 * u).toFixed(3);
        const sy = (0.85 + 0.15 * u).toFixed(3);
        const skewY = (wy2 * 0.85).toFixed(2);
        const ty = (sag * 0.38 + wy2 * 0.45).toFixed(2);
        flagTextRef.current.setAttribute(
          "transform",
          `translate(18, ${(46 + Number(ty)).toFixed(2)}) skewY(${skewY}) scale(${sx}, ${sy}) translate(-18, -46)`,
        );
      }
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    poleWrapRef.current?.classList.remove("hero-pole-initial");
    clothGroupRef.current?.classList.remove("hero-flag-initial");
    namesGroupRef.current?.classList.remove("hero-names-initial");
    lineOneRef.current?.classList.remove("hero-line-one-initial");
    wedsRef.current?.classList.remove("hero-weds-initial");
    lineTwoRef.current?.classList.remove("hero-line-two-initial");

    if (reduced) {
      applyFlagFrame(1, 0, 0);
      gsap.set(poleWrapRef.current, { yPercent: 0, opacity: 1 });
      gsap.set(clothGroupRef.current, { opacity: 1 });
      gsap.set(namesGroupRef.current, { y: 0, scale: 1, opacity: 1 });
      gsap.set([lineOneRef.current, wedsRef.current, lineTwoRef.current], {
        rotationZ: 0,
        rotationY: 0,
        rotationX: 0,
        scale: 1,
      });
      return;
    }

    const ctx = gsap.context(() => {
      const flagState = { unfurl: 0.08, phase: 0, windAmp: 0.35 };
      const initialDropPx = Math.max(460, Math.round(window.innerHeight * 0.64));

      // STAGE A — Preparation: elements start concealed behind foreground temple silhouette
      applyFlagFrame(flagState.unfurl, flagState.phase, flagState.windAmp);
      gsap.set(poleWrapRef.current, { yPercent: 112, opacity: 0 });
      gsap.set(clothGroupRef.current, { opacity: 0 });
      gsap.set(namesGroupRef.current, {
        y: initialDropPx,
        scale: 0.72,
        opacity: 1,
      });
      gsap.set(lineOneRef.current, {
        transformPerspective: 900,
        rotationZ: 22,
        rotationY: 28,
        rotationX: -16,
      });
      gsap.set(wedsRef.current, {
        transformPerspective: 900,
        rotationZ: -10,
        scale: 0.8,
      });
      gsap.set(lineTwoRef.current, {
        transformPerspective: 900,
        rotationZ: -22,
        rotationY: -28,
        rotationX: 16,
      });

      // Independent continuous gentle wind loop keeping pole attachment fixed
      gsap.to(flagState, {
        phase: Math.PI * 2,
        duration: 3.4,
        repeat: -1,
        ease: "none",
        onUpdate: () =>
          applyFlagFrame(flagState.unfurl, flagState.phase, flagState.windAmp),
      });

      // Dedicated coordinated hero entrance timeline
      const heroTL = gsap.timeline();

      // STAGE B — Flagpole emerges vertically from behind central shikhara (no pole scaling)
      heroTL
        .to(
          poleWrapRef.current,
          { opacity: 1, duration: 0.2, ease: "power1.out" },
          0.35,
        )
        .to(
          poleWrapRef.current,
          { yPercent: 0, duration: 0.95, ease: "power2.out" },
          0.25,
        );

      // STAGE C — Saffron fabric appears folded at mast and unfurls rightward into wind
      heroTL
        .to(
          clothGroupRef.current,
          { opacity: 1, duration: 0.16, ease: "power1.out" },
          0.86,
        )
        .to(
          flagState,
          {
            unfurl: 1,
            windAmp: 1,
            duration: 0.9,
            ease: "power2.out",
            onUpdate: () =>
              applyFlagFrame(flagState.unfurl, flagState.phase, flagState.windAmp),
          },
          0.86,
        );

      // STAGE D — Wedding typography rises from behind temple while fixing its opposing tilt
      heroTL
        .to(
          namesGroupRef.current,
          {
            y: 0,
            scale: 1,
            duration: 1.9,
            ease: "power3.out",
          },
          1.15,
        )
        .to(
          lineOneRef.current,
          {
            rotationZ: 0,
            rotationY: 0,
            rotationX: 0,
            duration: 1.95,
            ease: "power2.out",
          },
          1.15,
        )
        .to(
          wedsRef.current,
          {
            rotationZ: 0,
            scale: 1,
            duration: 1.95,
            ease: "power2.out",
          },
          1.17,
        )
        .to(
          lineTwoRef.current,
          {
            rotationZ: 0,
            rotationY: 0,
            rotationX: 0,
            duration: 2.05,
            ease: "power2.out",
          },
          1.18,
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const { couple, hero, images, invitation, location, site, venueSection, weddingDate } =
    wedding;
  const { opening } = images;

  return (
    <>
      {/* SECTION 1: Misty Sky, Corner Florals, Rising Flag & Typography Behind 2x Temple */}
      <section
        ref={heroRef}
        id="home"
        aria-labelledby="hero-couple-names"
        className="opening-stage z-20 overflow-x-clip"
      >
        {/* 1. Background sky and misty mountains bounded cleanly to Section 1 */}
        <div className="opening-sky-wash pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <Image
            src={opening.mistyMountains.src}
            alt={opening.mistyMountains.alt}
            fill
            priority
            sizes="100vw"
            className="opening-cloud-drift object-cover object-center opacity-95"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-paper" />
        </div>

        {/* 5. Wedding typography reveal layer (z-15 behind z-20 temple; clipped inside wide mandapa body) */}
        <div
          style={{ clipPath: "inset(0 0 0 0)" }}
          className="pointer-events-none absolute inset-x-0 top-0 bottom-[22svh] z-[15] flex items-end justify-center overflow-hidden px-4 pb-[20svh] sm:bottom-[28svh] sm:pb-[23svh] lg:bottom-[34svh] lg:pb-[30.5svh]"
        >
          <div
            ref={namesGroupRef}
            className="hero-names-initial flex max-w-2xl flex-col items-center text-center"
          >
            <h1
              id="hero-couple-names"
              className="flex flex-col items-center font-hero text-[clamp(3.35rem,7.6vw,5.7rem)] font-semibold leading-[0.86] tracking-[-0.015em] text-[#A36656]"
            >
              <span
                ref={lineOneRef}
                className="hero-line-one-initial inline-block origin-center"
              >
                <span className="inline-block origin-center scale-x-[0.84]">
                  {couple.partnerOne.firstName}
                </span>
              </span>
              <span
                ref={wedsRef}
                className="hero-weds-initial my-0.5 inline-block origin-center font-script text-[0.44em] font-normal italic leading-none tracking-normal text-[#7A6960]"
              >
                {hero.connectorWord}
              </span>
              <span
                ref={lineTwoRef}
                className="hero-line-two-initial inline-block origin-center"
              >
                <span className="inline-block origin-center scale-x-[0.84]">
                  {couple.partnerTwo.firstName}
                </span>
              </span>
            </h1>
          </div>
        </div>

        {/* 6. Foreground Temple Architecture (z-20) + 3/4. Rising Flagpole & Saffron Flag (z-10 behind temple) */}
        <div className="temple-half-reveal pointer-events-none absolute inset-x-0 bottom-0 z-20 flex origin-bottom justify-center">
          <div className="relative w-[190vw] max-w-[880px] shrink-0 sm:w-[min(148vw,132svh)] sm:max-w-none lg:w-[min(104vw,152svh)]">
            {/* Rising flagpole & deformable saffron flag SVG anchored cleanly atop spire kalash */}
            <div
              aria-hidden="true"
              className="absolute top-0 left-[50.06%] z-10 w-[8.2%] -translate-x-[11.4%] -translate-y-[60%]"
            >
              <div ref={poleWrapRef} className="hero-pole-initial">
                <svg
                  viewBox="0 0 150 175"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-auto w-full overflow-visible drop-shadow-[0_3px_6px_rgba(89,67,56,0.22)]"
                >
                  <defs>
                    <linearGradient id="dhwajaCloth" x1="18" y1="18" x2="132" y2="74" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#EB5B1E" />
                      <stop offset="48%" stopColor="#D84110" />
                      <stop offset="100%" stopColor="#BE2F08" />
                    </linearGradient>
                    <linearGradient id="brassMast" x1="15" y1="4" x2="20" y2="175" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#E4BE74" />
                      <stop offset="50%" stopColor="#C39447" />
                      <stop offset="100%" stopColor="#9A6D2A" />
                    </linearGradient>
                    <clipPath id="dhwajaClothClip">
                      <path ref={clothClipPathRef} d={INITIAL_FOLDED_PATHS.mainPath} />
                    </clipPath>
                  </defs>

                  {/* Mast + kalash sphere + attached saffron fabric */}
                  <rect x="15.4" y="13" width="3.4" height="162" rx="1.7" fill="url(#brassMast)" />
                  <circle cx="17.1" cy="9.5" r="4.6" fill="#D4A656" stroke="#9A6D2A" strokeWidth="1" />

                  <g ref={clothGroupRef} className="hero-flag-initial">
                    <path
                      ref={clothPathRef}
                      d={REDUCED_FULL_PATHS.mainPath}
                      fill="url(#dhwajaCloth)"
                      stroke="#E7BF73"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                    <path
                      ref={clothHighlightRef}
                      d={REDUCED_FULL_PATHS.highlightPath}
                      fill="#FF8C4A"
                      fillOpacity="0.22"
                    />
                    <g clipPath="url(#dhwajaClothClip)">
                      <g ref={flagTextRef}>
                        <text
                          x="66"
                          y="39"
                          textAnchor="middle"
                          fill="#FCE6B4"
                          fontSize="11.5"
                          fontWeight="600"
                          fontFamily="'Nirmala UI', 'Noto Sans Devanagari', sans-serif"
                        >
                          जय श्री
                        </text>
                        <text
                          x="65"
                          y="61"
                          textAnchor="middle"
                          fill="#FCE6B4"
                          fontSize="23.5"
                          fontWeight="700"
                          fontFamily="'Nirmala UI', 'Noto Sans Devanagari', sans-serif"
                        >
                          राम
                        </text>
                      </g>
                    </g>
                  </g>
                </svg>
              </div>
            </div>

            <Image
              src={opening.shikharaSmall.src}
              alt={opening.shikharaSmall.alt}
              width={opening.shikharaSmall.width}
              height={opening.shikharaSmall.height}
              priority
              decoding="sync"
              className="relative z-20 h-auto w-full"
            />
          </div>
        </div>

        {/* 7. Foreground Corner Floral Decorations & Descending Brass Bells bounded to Section 1 */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
          {/* Upper-Left Floral Arrangement */}
          <div className="absolute -top-2 -left-4 w-[42vw] max-w-[340px] sm:w-[30vw]">
            <Image
              src={opening.floralCorner.src}
              alt=""
              width={opening.floralCorner.width}
              height={opening.floralCorner.height}
              priority
              className="h-auto w-full -scale-x-100"
            />
          </div>

          {/* Upper-Right Floral Arrangement */}
          <div className="absolute -top-2 -right-4 w-[42vw] max-w-[340px] sm:w-[30vw]">
            <Image
              src={opening.floralCorner.src}
              alt=""
              width={opening.floralCorner.width}
              height={opening.floralCorner.height}
              priority
              className="h-auto w-full"
            />
          </div>

          {/* Hanging Brass Bells (Left Edge) */}
          <div className="hero-bells-descend absolute top-0 left-[2%] sm:left-[4%]">
            <div className="bell-swing-a w-[34px] sm:w-[44px]">
              <Image
                src={opening.brassBell.src}
                alt=""
                width={opening.brassBell.width}
                height={opening.brassBell.height}
                priority
                className="h-auto w-full"
              />
            </div>
            <div className="bell-swing-b absolute top-0 left-[44px] hidden w-[28px] sm:block sm:left-[62px] sm:w-[34px]">
              <Image
                src={opening.brassBell.src}
                alt=""
                width={opening.brassBell.width}
                height={opening.brassBell.height}
                priority
                className="h-auto w-full"
              />
            </div>
          </div>

          {/* Hanging Brass Bells (Right Edge) */}
          <div className="hero-bells-descend absolute top-0 right-[2%] sm:right-[4%]">
            <div className="bell-swing-b w-[34px] sm:w-[44px]">
              <Image
                src={opening.brassBell.src}
                alt=""
                width={opening.brassBell.width}
                height={opening.brassBell.height}
                priority
                className="h-auto w-full"
              />
            </div>
            <div className="bell-swing-a absolute top-0 right-[44px] hidden w-[28px] sm:block sm:right-[62px] sm:w-[34px]">
              <Image
                src={opening.brassBell.src}
                alt=""
                width={opening.brassBell.width}
                height={opening.brassBell.height}
                priority
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Remaining Lower 40% of Temple + Scalloped Ivory Ganesha Invitation Card */}
      <section
        id="invitation-card"
        aria-label="Wedding Invitation"
        className="paper-grain relative z-10 overflow-x-clip bg-paper px-4 pt-[calc(min(42.77vw,198px)+36px)] pb-14 sm:pt-[calc(min(33.32vw,29.72svh)+48px)] sm:pb-20 lg:pt-[calc(min(23.41vw,34.22svh)+56px)]"
      >
        <div className="scalloped-arch-card mx-auto w-full max-w-xl text-center">
          <div className="scalloped-arch-card__double-border" aria-hidden="true" />
          <div className="relative z-10">
            <div className="mx-auto mb-2.5 w-20 sm:w-24">
              <Image
                src={images.ganeshaEmblem.src}
                alt={images.ganeshaEmblem.alt}
                width={images.ganeshaEmblem.width}
                height={images.ganeshaEmblem.height}
                className="h-auto w-full"
              />
            </div>

            <p className="font-caps text-[10px] tracking-[0.24em] text-gold">
              {invitation.invocation}
            </p>

            <h2 className="mt-3 font-display text-xl font-medium text-cocoa sm:text-2xl">
              {couple.partnerOne.parents}
            </h2>

            <p className="mx-auto mt-2 max-w-md font-body text-sm italic leading-relaxed text-cocoa/85 sm:text-base">
              {invitation.inviteLine}
            </p>

            <div className="my-4 flex flex-col items-center">
              <p className="font-display text-3xl font-medium tracking-[0.03em] text-terracotta sm:text-4xl">
                {couple.partnerOne.firstName}
              </p>
              <span className="font-script text-2xl text-gold">
                {hero.connectorWord}
              </span>
              <p className="font-display text-3xl font-medium tracking-[0.03em] text-terracotta sm:text-4xl">
                {couple.partnerTwo.firstName}
              </p>
            </div>

            <p className="font-caps text-[9px] uppercase tracking-[0.24em] text-cocoa/75">
              {invitation.daughterOfLabel}
            </p>
            <p className="mt-0.5 font-display text-lg font-medium text-cocoa sm:text-xl">
              {couple.partnerTwo.parents}
            </p>

            <div className="mx-auto my-4 h-px w-28 bg-gradient-to-r from-transparent via-gold/65 to-transparent" />

            <p className="font-caps text-[10px] uppercase tracking-[0.22em] text-gold">
              {invitation.dateLabel}
            </p>
            <p className="mt-1 font-display text-lg text-cocoa sm:text-xl">
              {formatLongDate(weddingDate, site)} · {formatTime(weddingDate, site)}
            </p>
            <p className="mt-0.5 font-body text-sm italic text-cocoa/80">
              {venueSection.venue.name}, {location}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
