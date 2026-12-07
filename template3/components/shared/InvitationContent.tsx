"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { wedding } from "@/data/wedding";

import WeddingCountdown from "./WeddingCountdown";
import WeddingEvents from "./WeddingEvents";
import WeddingVenue from "./WeddingVenue";
import WelcomeMessage from "./WelcomeMessage";

export default function InvitationContent() {
  const { invitationContent } = wedding;
  const detailsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const details = detailsRef.current;
    if (!details) return;

    const revealBlocks = Array.from(
      details.querySelectorAll<HTMLElement>(":scope > .invitation-reveal"),
    );

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      details.classList.remove("scroll-reveal-ready");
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

    revealBlocks.forEach((block, index) => {
      block.style.setProperty("--scroll-reveal-delay", `${index * 110}ms`);
      observer.observe(block);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="invitation-canvas relative z-50 top-[15vh] lg:top-[45.5vh]"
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

      <div className="mobile-garden-stack lg:hidden" aria-hidden="true">
        <Image
          src="/images/ornaments/Peacock Garden Bridge with Extended Courtyard.png"
          alt=""
          width={1024}
          height={1536}
          sizes="100vw"
          className="mobile-garden-stack__peacock block h-auto w-full"
        />
        <Image
          src="/images/ornaments/Seamless Beige Sand Texture.png"
          alt=""
          width={910}
          height={1728}
          sizes="100vw"
          className="mobile-garden-stack__land"
        />
        <Image
          src="/images/ornaments/symmetrical-rajasthani-garden-pavilion-frame.png"
          alt=""
          width={1660}
          height={948}
          sizes="100vw"
          className="mobile-garden-stack__symmetrical block h-auto w-full"
        />
      </div>

      {/* Wedding information — always above the artwork */}
      <div
        className=" hidden lg:block"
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
          style={{
            position: "absolute",
            top: "21%",
            left: "50%",
            width: "min(88%, 760px)",
            transform: "translateX(-50%)",
            textAlign: "center",
          }}
        >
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

      <div
        ref={detailsRef}
        className="border border-red-500 invitation-details scroll-reveal-ready pt-[10vh] absolute bottom-[17%] flex flex-col lg:justify-between"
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
        <div className="invitation-reveal">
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
