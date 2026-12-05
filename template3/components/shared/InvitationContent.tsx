"use client";

import Image from "next/image";
import { wedding } from "@/data/wedding";

import WeddingCountdown from "./WeddingCountdown";
import WeddingEvents from "./WeddingEvents";
import WeddingVenue from "./WeddingVenue";

export default function InvitationContent() {
  const { couple, invitation, invitationContent, images } = wedding;

  return (
    <section
      className="invitation-canvas z-50"
      style={{
        position: "relative",
        isolation: "isolate",
        aspectRatio: invitationContent.backgroundAspectRatio,
      }}
    >
      {/* Background artwork — always behind the content */}
      <div
        className="invitation-background"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        <Image
          src={images.invitationBackground.src}
          alt={images.invitationBackground.alt}
          fill
          priority
          sizes="100vw"
          className="invitation-background-image"
          style={{
            objectFit: "fill",
            objectPosition: "top center",
          }}
        />

      </div>

      <div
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

      {/* Wedding information — always above the artwork */}
      <div
        className="invitation-details"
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
        <div className="couple-intro invitation-reveal">
          <p>{invitation.eyebrow}</p>

          <h2>
            {couple.partnerOne.firstName}
            {" & "}
            {couple.partnerTwo.firstName}
          </h2>

          <p>{invitation.inviteLine}</p>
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

        <p className="invitation-closing invitation-reveal">
          {invitation.closingLine}
        </p>
      </div>
    </section>
  );
}
