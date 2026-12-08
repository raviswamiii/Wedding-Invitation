"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";
import { HangingBells } from "@/components/shared/HangingBells";
import { wedding } from "@/data/wedding";
import InvitationContent from "@/components/shared/InvitationContent";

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
  const mountainLayerRef = useRef<HTMLDivElement>(null);
  const templeArtRef = useRef<HTMLDivElement>(null);
  const bellsRef = useRef<HTMLDivElement>(null);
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

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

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

      // BELLS: Show immediately when reduced motion is enabled.
      gsap.set(bellsRef.current, {
        yPercent: 0,
        opacity: 1,
      });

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

      const initialDropPx = Math.max(
        460,
        Math.round(window.innerHeight * 0.64),
      );

      // STAGE A — Preparation
      applyFlagFrame(flagState.unfurl, flagState.phase, flagState.windAmp);

      gsap.set(poleWrapRef.current, { yPercent: 112, opacity: 0 });
      gsap.set(clothGroupRef.current, { opacity: 0 });

      // BELLS: Start above the hero and remain invisible.
      gsap.set(bellsRef.current, {
        yPercent: -100,
        opacity: 0,
      });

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

      // Independent continuous gentle wind loop keeping pole attachment fixed.
      gsap.to(flagState, {
        phase: Math.PI * 2,
        duration: 3.4,
        repeat: -1,
        ease: "none",
        onUpdate: () =>
          applyFlagFrame(flagState.unfurl, flagState.phase, flagState.windAmp),
      });

      // Dedicated coordinated hero entrance timeline.
      const heroTL = gsap.timeline();

      // STAGE B — Flagpole emerges vertically from behind central shikhara.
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

      // STAGE C — Saffron fabric appears folded at mast and unfurls rightward.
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
              applyFlagFrame(
                flagState.unfurl,
                flagState.phase,
                flagState.windAmp,
              ),
          },
          0.86,
        );

      // STAGE D — Wedding typography rises from behind temple.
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

      // STAGE E — Bells descend after the mountain, flag and names.
      heroTL.to(
        bellsRef.current,
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.5,
          ease: "power3.out",
        },
        2.3,
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const mountainLayer = mountainLayerRef.current;
    if (!mountainLayer) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const mobileMountain = window.matchMedia("(max-width: 639px)").matches;
    const smallScreen = window.matchMedia("(max-width: 1023px)").matches;
    const travelDistance = smallScreen
      ? Math.max(window.innerHeight * 0.55, 450)
      : Math.max(window.innerHeight, 800);
    const targetScrollYPercent = mobileMountain ? -35 : 0;

    const mountainMotion = {
      yPercent: reducedMotion ? 0 : 50,
    };

    const applyMountainPosition = () => {
      mountainLayer.style.transform = `translate3d(0, ${mountainMotion.yPercent}%, 0)`;
    };

    // Set the starting position before animating.
    applyMountainPosition();

    let entranceTween: gsap.core.Tween | null = null;

    if (reducedMotion) {
      mountainMotion.yPercent = 0;
      applyMountainPosition();
    } else {
      // Entrance: mountain slides upward from 50% to its original 10% position.
      entranceTween = gsap.to(mountainMotion, {
        yPercent: 10,
        duration: 1.8,
        delay: 0.15,
        ease: "power3.out",
        onUpdate: applyMountainPosition,
      });
    }

    const easeMountainTo = gsap.quickTo(mountainMotion, "yPercent", {
      duration: smallScreen ? 0.6 : 0.5,
      ease: "power2.out",
      onUpdate: applyMountainPosition,
    });

    const getSafeScrollEndYPercent = (desiredYPercent: number) => {
      const templeImg = templeArtRef.current?.querySelector("img");
      if (!templeImg) return desiredYPercent;

      const mRect = mountainLayer.getBoundingClientRect();
      const mHeight = mRect.height || mountainLayer.offsetHeight;
      if (!mHeight) return desiredYPercent;

      const tRect = templeImg.getBoundingClientRect();
      // Keep the mountain bottom below the temple sky cutout (~13.6% of artwork height).
      const minBottom = tRect.top + tRect.height * 0.155;
      const mBottomAtZero =
        mRect.top - (mountainMotion.yPercent / 100) * mHeight + mHeight;
      const minSafeYPercent = ((minBottom - mBottomAtZero) / mHeight) * 100;

      return Math.max(desiredYPercent, minSafeYPercent);
    };

    const updateMountainFromPageScroll = () => {
      if (window.scrollY > 0 && entranceTween) {
        entranceTween.kill();
        entranceTween = null;
      }

      const progress = Math.min(
        1,
        Math.max(0, window.scrollY / travelDistance),
      );
      const safeEndYPercent = getSafeScrollEndYPercent(targetScrollYPercent);

      easeMountainTo(
        reducedMotion
          ? 0
          : 10 + (safeEndYPercent - 10) * progress,
      );
    };

    window.addEventListener("scroll", updateMountainFromPageScroll, {
      passive: true,
    });
    window.addEventListener("resize", updateMountainFromPageScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", updateMountainFromPageScroll);
      window.removeEventListener("resize", updateMountainFromPageScroll);
      gsap.killTweensOf(mountainMotion);
    };
  }, []);

  const { couple, hero, images } = wedding;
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
        {/* 1. Keep the original sky and fade out its mountain layer. */}
        <div className="opening-sky-wash pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <Image
            src={opening.mistyMountains.src}
            alt={opening.mistyMountains.alt}
            fill
            priority
            sizes="100vw"
            className="opening-cloud-drift object-cover object-center opacity-95"
            style={{
              maskImage:
                "linear-gradient(to bottom, #000 0%, #000 42%, transparent 58%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, #000 0%, #000 42%, transparent 58%)",
            }}
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-paper" />
        </div>

        {/* 2. Extend the transparent mountain landscape behind the temple. */}
        <div
          ref={mountainLayerRef}
          className="hero-mountain-layer pointer-events-none absolute inset-x-0 top-[28%] bottom-[-100%] z-10 overflow-hidden"
          style={{ transform: "translate3d(0, 50%, 0)" }}
        >
          <Image
            src="/images/opening/mountains.avif"
            alt=""
            fill
            priority
            sizes="100vw"
            className="hero-mountain-image object-cover object-top"
          />
        </div>

        {/* 5. Wedding typography reveal layer. */}
        <div
          style={{ clipPath: "inset(0 0 0 0)" }}
          className="hero-name-layer pointer-events-none absolute inset-x-0 top-0 bottom-[22svh] z-[15] flex items-end justify-center overflow-hidden px-4 pb-[50svh] sm:bottom-[28svh] sm:pb-[27svh] lg:bottom-[34svh] lg:pb-[24.5svh] 2xl:pb-[34.5svh]"
        >
          <div
            ref={namesGroupRef}
            className="hero-names-initial flex max-w-2xl flex-col items-center text-center"
          >
            <h1
              id="hero-couple-names"
              className="flex flex-col items-center font-hero text-[clamp(3.65rem,8.4vw,6.3rem)] font-normal leading-[0.86] tracking-[-0.015em] text-[#A36656]"
            >
              <span
                ref={lineOneRef}
                className="hero-line-one-initial inline-block origin-center"
              >
                <span className="inline-block origin-center font-display text-[#793719] italic font-medium">
                  {couple.partnerTwo.firstName}
                </span>
              </span>

              <span
                ref={wedsRef}
                className="hero-weds-initial my-[0.08em] inline-block origin-center font-hero-script text-[0.62em] font-normal leading-none tracking-normal text-[#A36656]"
              >
                {hero.connectorWord}
              </span>

              <span
                ref={lineTwoRef}
                className="hero-line-two-initial inline-block origin-center"
              >
                <span className="inline-block origin-center font-display text-[#793719] italic font-medium">
                  {couple.partnerOne.firstName}
                </span>
              </span>
            </h1>
          </div>
        </div>

        {/* 6. Foreground Temple Architecture + Rising Flagpole & Saffron Flag. */}
        <div
          ref={templeArtRef}
          className="temple-half-reveal hero-temple-art pointer-events-none absolute inset-x-0 bottom-0 z-20 flex origin-bottom justify-center"
        >
          <div className="relative w-full max-w-none shrink-0">
            {/* Rising flagpole & deformable saffron flag SVG. */}
            <div
              aria-hidden="true"
              className="absolute top-0 left-[50.06%] z-10 w-[7%] -translate-x-[11.4%] -translate-y-[60%]"
            >
              <div ref={poleWrapRef} className="hero-pole-initial">
                <svg
                  viewBox="0 0 150 175"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-auto w-full overflow-visible drop-shadow-[0_3px_6px_rgba(89,67,56,0.22)]"
                >
                  <defs>
                    <linearGradient
                      id="dhwajaCloth"
                      x1="18"
                      y1="18"
                      x2="132"
                      y2="74"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#EB5B1E" />
                      <stop offset="48%" stopColor="#D84110" />
                      <stop offset="100%" stopColor="#BE2F08" />
                    </linearGradient>

                    <linearGradient
                      id="brassMast"
                      x1="15"
                      y1="4"
                      x2="20"
                      y2="175"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#E4BE74" />
                      <stop offset="50%" stopColor="#C39447" />
                      <stop offset="100%" stopColor="#9A6D2A" />
                    </linearGradient>

                    <clipPath id="dhwajaClothClip">
                      <path
                        ref={clothClipPathRef}
                        d={INITIAL_FOLDED_PATHS.mainPath}
                      />
                    </clipPath>
                  </defs>

                  {/* Mast + kalash sphere + attached saffron fabric. */}
                  <rect
                    x="15.4"
                    y="13"
                    width="3.4"
                    height="162"
                    rx="1.7"
                    fill="url(#brassMast)"
                  />

                  <circle
                    cx="17.1"
                    cy="9.5"
                    r="4.6"
                    fill="#D4A656"
                    stroke="#9A6D2A"
                    strokeWidth="1"
                  />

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

        {/* 7. Traditional Antique-Brass Hanging Bells in Both Upper Hero Corners. */}
        <div
          ref={bellsRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
        >
          <HangingBells side="left" bellImage={opening.brassBell} />
          <HangingBells side="right" bellImage={opening.brassBell} />
        </div>
        <InvitationContent />
        <div
          aria-hidden="true"
          className="mobile-garden-scroll-space lg:hidden"
        />
      </section>
    </>
  );
}
