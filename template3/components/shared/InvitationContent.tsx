"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { wedding } from "@/data/wedding";

import WeddingCountdown from "./WeddingCountdown";
import WeddingEvents from "./WeddingEvents";
import WeddingVenue from "./WeddingVenue";
import WelcomeMessage from "./WelcomeMessage";

export default function InvitationContent() {
  const { invitationContent } = wedding;
  const detailsRef = useRef<HTMLDivElement>(null);
  const desktopGratitudeRef = useRef<HTMLDivElement>(null);
  const peacockBridgeRef = useRef<HTMLDivElement>(null);
  const mobileCourtyardRef = useRef<HTMLDivElement>(null);
  const mobileLandRef = useRef<HTMLDivElement>(null);
  const symmetricalGardenRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const containers = [
      detailsRef.current,
      mobileCourtyardRef.current,
      desktopGratitudeRef.current,
    ].filter((container): container is HTMLDivElement => container !== null);
    if (!containers.length) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      containers.forEach((container) =>
        container.classList.remove("scroll-reveal-ready"),
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("scroll-reveal-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -8% 0px",
      },
    );

    containers.forEach((container) => {
      const revealBlocks = Array.from(
        container.querySelectorAll<HTMLElement>(":scope > .invitation-reveal"),
      );
      revealBlocks.forEach((block, index) => {
        block.style.setProperty("--scroll-reveal-delay", `${index * 110}ms`);
        observer.observe(block);
      });
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const mobileViewport = window.matchMedia("(max-width: 1023px)");
    if (!mobileViewport.matches) return;

    const images = [
      peacockBridgeRef.current,
      symmetricalGardenRef.current,
    ].filter(
      (image): image is HTMLDivElement | HTMLImageElement => image !== null,
    );
    if (!images.length) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const travelDistance = Math.max(window.innerHeight, 800);
    const imageMotions = images.map((image) => {
      const motion = { yPercent: reducedMotion ? 0 : 50 };
      const applyPosition = () => {
        image.style.transform = `translate3d(0, ${motion.yPercent}%, 0)`;
      };

      applyPosition();

      if (!reducedMotion) {
        gsap.to(motion, {
          yPercent: 10,
          duration: 1.8,
          delay: 0.15,
          ease: "power3.out",
          onUpdate: applyPosition,
        });
      }

      const easeToPosition = gsap.quickTo(motion, "yPercent", {
        duration: 0.5,
        ease: "power2.out",
        onUpdate: applyPosition,
      });

      return { motion, easeToPosition };
    });

    const updateFromPageScroll = () => {
      const progress = Math.min(
        1,
        Math.max(0, window.scrollY / travelDistance),
      );
      imageMotions.forEach(({ easeToPosition }) =>
        easeToPosition(reducedMotion ? 0 : 10 * (1 - progress)),
      );
    };

    const updateLandHeight = () => {
      const peacock = peacockBridgeRef.current;
      const courtyard = mobileCourtyardRef.current;
      const land = mobileLandRef.current;
      if (!peacock || !courtyard || !land) return;

      const bridgeImg = peacock.querySelector("img");
      const bridgeHeight = bridgeImg?.clientHeight ?? peacock.clientHeight;
      const neededHeight = Math.ceil(
        peacock.offsetTop +
          courtyard.offsetTop +
          courtyard.offsetHeight +
          bridgeHeight * 0.11 -
          land.offsetTop,
      );
      if (neededHeight > 0) {
        land.style.height = `${neededHeight}px`;
      }
    };

    updateLandHeight();
    const landObserver =
      "ResizeObserver" in window ? new ResizeObserver(updateLandHeight) : null;
    if (landObserver) {
      if (peacockBridgeRef.current)
        landObserver.observe(peacockBridgeRef.current);
      if (mobileCourtyardRef.current)
        landObserver.observe(mobileCourtyardRef.current);
    }

    window.addEventListener("scroll", updateFromPageScroll, { passive: true });
    window.addEventListener("resize", updateLandHeight, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateFromPageScroll);
      window.removeEventListener("resize", updateLandHeight);
      landObserver?.disconnect();
      imageMotions.forEach(({ motion }) => gsap.killTweensOf(motion));
    };
  }, []);

  useEffect(() => {
    const welcome = detailsRef.current?.querySelector<HTMLElement>(
      ".wedding-welcome",
    );
    const garden = symmetricalGardenRef.current;
    if (!welcome || !garden) return;

    const getLayoutTop = (element: HTMLElement) => {
      let top = 0;
      let current: HTMLElement | null = element;
      while (current) {
        top += current.offsetTop;
        current = current.offsetParent as HTMLElement | null;
      }
      return top;
    };

    const updateWelcomeHeight = () => {
      const width = window.innerWidth;
      if (width < 640 || width >= 1024) {
        welcome.style.height = "";
        return;
      }

      welcome.style.height = "auto";
      const contentHeight = welcome.scrollHeight;
      const distanceToGarden = getLayoutTop(garden) - getLayoutTop(welcome);
      const targetHeight = Math.max(contentHeight, distanceToGarden);
      if (targetHeight > 0) {
        welcome.style.height = `${targetHeight}px`;
      }
    };

    updateWelcomeHeight();
    const sizeObserver =
      "ResizeObserver" in window
        ? new ResizeObserver(updateWelcomeHeight)
        : null;
    sizeObserver?.observe(welcome);
    sizeObserver?.observe(garden);
    window.addEventListener("resize", updateWelcomeHeight, { passive: true });

    return () => {
      sizeObserver?.disconnect();
      window.removeEventListener("resize", updateWelcomeHeight);
      welcome.style.height = "";
    };
  }, []);

  return (
    <section
      className="invitation-canvas relative z-50 top-[15vh] lg:top-[68vh] xl:top-[60vh] 2xl:top-[45.5vh]"
      style={{
        position: "relative",
        isolation: "isolate",
        aspectRatio: invitationContent.backgroundAspectRatio,
      }}
    >
      <div
        className="hidden lg:block"
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          aspectRatio: "1672 / 941",
          zIndex: 2,
          pointerEvents: "none",
        }}
      >
        <Image
          src="/images/ornaments/rajput-palace-garden-gateway.png"
          alt=""
          fill
          sizes="100vw"
          style={{ objectFit: "contain", objectPosition: "bottom center" }}
        />
      </div>

      <div className="mobile-garden-stack lg:hidden">
        <div
          ref={peacockBridgeRef}
          className="mobile-garden-stack__peacock relative w-full"
          style={{ zIndex: 4 }}
        >
          <Image
            src="/images/ornaments/Peacock Garden Bridge with Extended Courtyard.png"
            alt=""
            aria-hidden="true"
            width={682}
            height={1024}
            sizes="100vw"
            unoptimized
            className="block h-auto w-full"
          />
          <div
            ref={mobileCourtyardRef}
            className="scroll-reveal-ready pointer-events-auto absolute inset-x-0 top-[68%] z-10 flex flex-col items-center gap-4 sm:gap-8"
          >
            <div className="invitation-reveal flex w-full flex-col items-center">
              <WeddingCountdown variant="mobile" />
            </div>
            <div className="invitation-reveal flex w-full flex-col items-center">
              <WeddingEvents variant="mobile" />
            </div>
            <div className="invitation-reveal flex w-full flex-col items-center">
              <WeddingVenue variant="mobile" />
            </div>
            <div className="invitation-reveal flex w-full flex-col items-center">
              <div
                id="wedding-gratitude-mobile"
                className="w-[90vw] max-w-[760px] px-8 pt-2 pb-10 text-center sm:pt-4 sm:pb-14"
              >
                <div
                  aria-hidden="true"
                  className="mb-2 flex items-center justify-center gap-3 text-[#b8873a]"
                >
                  <span
                    style={{
                      width: "clamp(2rem, 8vw, 5rem)",
                      height: "1px",
                      background:
                        "linear-gradient(90deg, transparent, #b8873a)",
                    }}
                  />
                  <svg viewBox="0 0 40 32" width="28" height="22" fill="none">
                    <path
                      d="M20 5c-2 6-5 9-11 11 3 5 7 6 11 4-4 2-7 5-8 8 4 1 7-1 8-4 1 3 4 5 8 4-1-3-4-6-8-8 4 2 8 1 11-4-6-2-9-5-11-11Z"
                      fill="currentColor"
                      stroke="currentColor"
                      strokeLinejoin="round"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M10 28h20"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    />
                  </svg>
                  <span
                    style={{
                      width: "clamp(2rem, 8vw, 5rem)",
                      height: "1px",
                      background:
                        "linear-gradient(270deg, transparent, #b8873a)",
                    }}
                  />
                </div>
                <p
                  style={{
                    margin: 0,
                    color: "#a8772e",
                    fontFamily: "var(--font-caps)",
                    fontSize: "clamp(0.68rem, 2.2vw, 0.85rem)",
                    fontWeight: 600,
                    letterSpacing: "0.28em",
                    lineHeight: 1.4,
                    textTransform: "uppercase",
                  }}
                >
                  With gratitude
                </p>
                <p
                  style={{
                    margin: "0.3rem 0 0",
                    color: "#793719",
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.15rem, 3.6vw, 1.8rem)",
                    fontStyle: "italic",
                    fontWeight: 500,
                    lineHeight: 1.3,
                    textShadow: "0 1px 3px rgba(255, 244, 226, 0.85)",
                  }}
                >
                  Thank you for being part of our celebration.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div ref={mobileLandRef} className="mobile-garden-stack__land">
          <Image
            src="/images/ornaments/PaintedLand.png"
            alt=""
            aria-hidden="true"
            width={341}
            height={1024}
            sizes="100vw"
            unoptimized
            className="block h-auto w-full"
          />
          <Image
            src="/images/ornaments/PaintedLand.png"
            alt=""
            aria-hidden="true"
            width={341}
            height={1024}
            sizes="100vw"
            unoptimized
            className="block h-auto w-full"
          />
        </div>
        <Image
          src="/images/ornaments/symmetrical-rajasthani-garden-pavilion-frame.png"
          alt=""
          aria-hidden="true"
          width={1660}
          height={948}
          sizes="100vw"
          ref={symmetricalGardenRef}
          className="mobile-garden-stack__symmetrical block h-auto w-full"
        />
      </div>

      {/* Wedding information — always above the artwork */}
      <div
        className="hidden lg:block"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          aspectRatio: "1672 / 941",
          zIndex: 3,
          pointerEvents: "none",
        }}
      >
        <div
          ref={desktopGratitudeRef}
          id="wedding-gratitude-desktop"
          className="scroll-reveal-ready"
          style={{
            position: "absolute",
            top: "21%",
            left: "50%",
            width: "min(88%, 760px)",
            transform: "translateX(-50%)",
            textAlign: "center",
          }}
        >
          <div className="invitation-reveal">
            <div
              aria-hidden="true"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.75rem",
                marginBottom: "0.45rem",
                color: "#b8873a",
              }}
            >
              <span
                style={{
                  width: "clamp(2rem, 8vw, 5rem)",
                  height: "1px",
                  background: "linear-gradient(90deg, transparent, #b8873a)",
                }}
              />
              <svg viewBox="0 0 40 32" width="28" height="22" fill="none">
                <path
                  d="M20 5c-2 6-5 9-11 11 3 5 7 6 11 4-4 2-7 5-8 8 4 1 7-1 8-4 1 3 4 5 8 4-1-3-4-6-8-8 4 2 8 1 11-4-6-2-9-5-11-11Z"
                  fill="currentColor"
                  stroke="currentColor"
                  strokeLinejoin="round"
                  strokeWidth="1.2"
                />
                <path d="M10 28h20" stroke="currentColor" strokeWidth="1.2" />
              </svg>
              <span
                style={{
                  width: "clamp(2rem, 8vw, 5rem)",
                  height: "1px",
                  background: "linear-gradient(270deg, transparent, #b8873a)",
                }}
              />
            </div>
            <p
              style={{
                margin: 0,
                color: "#a8772e",
                fontFamily: "var(--font-caps)",
                fontSize: "clamp(0.55rem, 1.2vw, 0.8rem)",
                fontWeight: 600,
                letterSpacing: "0.28em",
                lineHeight: 1.4,
                textTransform: "uppercase",
              }}
            >
              With gratitude
            </p>
            <p
              style={{
                margin: "0.25rem 0 0",
                color: "#793719",
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1rem, 2.5vw, 1.7rem)",
                fontStyle: "italic",
                fontWeight: 500,
                lineHeight: 1.25,
                textShadow: "0 1px 3px rgba(255, 244, 226, 0.85)",
              }}
            >
              Thank you for being part of our celebration.
            </p>
          </div>
        </div>
      </div>

      <div
        ref={detailsRef}
        className="invitation-details scroll-reveal-ready pt-[10vh] absolute bottom-[17%] flex flex-col lg:justify-between"
        style={{
          position: "absolute",
          top: invitationContent.contentTop,
          left: "50%",
          transform: "translateX(-50%)",
          width: invitationContent.contentWidth,
          gap: invitationContent.sectionSpacing,
          zIndex: 10,
        }}
      >
        <div className="invitation-reveal mt-55 w-full lg:mt-40">
          <WelcomeMessage />
        </div>

        <div className="invitation-reveal">
          <WeddingCountdown />
        </div>

        <div className="invitation-reveal">
          <WeddingEvents />
        </div>

        <div className="invitation-reveal">
          <WeddingVenue />
        </div>
      </div>
    </section>
  );
}
