import { preload } from "react-dom";
import { InvitationExperience } from "@/components/layout/InvitationExperience";
import { ClosingSection } from "@/components/sections/ClosingSection";
import { CountdownSection } from "@/components/sections/CountdownSection";
import { EventsSection } from "@/components/sections/EventsSection";
import { InvitationCardSection } from "@/components/sections/InvitationCardSection";
import { VenueSection } from "@/components/sections/VenueSection";

/** Silk ribbon textures fetched first, so the bow is drawn together with the envelope painting. */
const OPENING_ASSETS = [
  "/images/opening/ribbon-silk.webp",
  "/images/opening/ribbon-silk-end.webp",
  "/images/opening/ribbon-gather.webp",
];

export default function Home() {
  for (const href of OPENING_ASSETS) {
    preload(href, { as: "image", fetchPriority: "high" });
  }

  return (
    <InvitationExperience>
      <main id="main" tabIndex={-1}>
        <InvitationCardSection />
        <CountdownSection />
        <EventsSection />
        <VenueSection />
        <ClosingSection />
      </main>
    </InvitationExperience>
  );
}
