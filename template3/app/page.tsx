import { preload } from "react-dom";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { BrideAndGroom } from "@/components/shared/BrideAndGroom";
import { CelebrationTimeline } from "@/components/shared/CelebrationTimeline";
import { CinematicOpening } from "@/components/shared/CinematicOpening";
import { ClosingLotusPond } from "@/components/shared/ClosingLotusPond";
import { CountdownSection } from "@/components/shared/CountdownSection";
import { CourtyardInvitation } from "@/components/shared/CourtyardInvitation";
import { VenueAndDetails } from "@/components/shared/VenueAndDetails";
import { wedding } from "@/data/wedding";

/** Preload ONLY the initial Scene 01 sky, shikhara, flag, florals & bells per Part 7. */
const OPENING_PRELOAD = [
  wedding.images.opening.mistyMountains.src,
  wedding.images.opening.shikharaSmall.src,
  wedding.images.opening.saffronFlag.src,
  wedding.images.opening.floralCorner.src,
  wedding.images.opening.brassBell.src,
];

export default function Home() {
  for (const href of OPENING_PRELOAD) {
    preload(href, { as: "image", fetchPriority: "high" });
  }

  return (
    <>
      <ScrollProgress />
      <main id="main">
        <CinematicOpening />
        <CourtyardInvitation />
        <CelebrationTimeline />
        <BrideAndGroom />
        <VenueAndDetails />
        <CountdownSection />
        <ClosingLotusPond />
      </main>
    </>
  );
}
