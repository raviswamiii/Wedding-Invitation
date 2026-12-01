import { preload } from "react-dom";
import { InvitationExperience } from "@/components/layout/InvitationExperience";
import { ClosingSection } from "@/components/sections/ClosingSection";
import { CountdownSection } from "@/components/sections/CountdownSection";
import { EventsSection } from "@/components/sections/EventsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { VenueSection } from "@/components/sections/VenueSection";
import { wedding } from "@/data/wedding";

/** Envelope & cardstock textures fetched immediately so the opening screen appears crisp. */
const OPENING_ASSETS = [
  "/images/luxury-paper-texture.webp",
  "/images/satin-texture.webp",
  "/images/wedding/flap-scallop-edge.webp",
  wedding.images.bowLoopLeft.src,
  wedding.images.bowLoopRight.src,
  wedding.images.bowTailLeft.src,
  wedding.images.bowTailRight.src,
  wedding.images.bowKnot.src,
  wedding.images.coastalVilla.src,
  wedding.images.oliveBranch.src,
  wedding.images.florals.src,
];

export default function Home() {
  for (const href of OPENING_ASSETS) {
    preload(href, { as: "image", fetchPriority: "high" });
  }

  return (
    <InvitationExperience>
      <main id="main" tabIndex={-1}>
        <HeroSection />
        <CountdownSection />
        <EventsSection />
        <VenueSection />
        <ClosingSection />
      </main>
    </InvitationExperience>
  );
}
