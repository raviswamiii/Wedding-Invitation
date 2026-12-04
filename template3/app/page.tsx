import { preload } from "react-dom";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { BrideAndGroom } from "@/components/shared/BrideAndGroom";
import { CelebrationTimeline } from "@/components/shared/CelebrationTimeline";
import { ClosingLotusPond } from "@/components/shared/ClosingLotusPond";
import { CountdownSection } from "@/components/shared/CountdownSection";
import { CourtyardInvitation } from "@/components/shared/CourtyardInvitation";
import { HeroMandir } from "@/components/shared/HeroMandir";
import { VenueAndDetails } from "@/components/shared/VenueAndDetails";
import { wedding } from "@/data/wedding";

const HERO_ASSETS = [
  wedding.images.ramMandirHero.src,
  wedding.images.toranGarland.src,
];

export default function Home() {
  for (const href of HERO_ASSETS) {
    preload(href, { as: "image", fetchPriority: "high" });
  }

  return (
    <>
      <ScrollProgress />
      <main id="main">
        <HeroMandir />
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
