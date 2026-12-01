import { InvitationExperience } from "@/components/layout/InvitationExperience";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { HeroSection } from "@/components/sections/HeroSection";
import { CountdownSection } from "@/components/sections/CountdownSection";
import { OurStorySection } from "@/components/sections/OurStorySection";
import { CelebrationsSection } from "@/components/sections/CelebrationsSection";
import { TheDaySection } from "@/components/sections/TheDaySection";
import { DressCodeSection } from "@/components/sections/DressCodeSection";
import { VenueSection } from "@/components/sections/VenueSection";
import { GiftSection } from "@/components/sections/GiftSection";
import { RsvpSection } from "@/components/sections/RsvpSection";
import { ClosingSection } from "@/components/sections/ClosingSection";

export default function Home() {
  return (
    <InvitationExperience>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <HeroSection />
        <CountdownSection />
        <OurStorySection />
        <CelebrationsSection />
        <TheDaySection />
        <DressCodeSection />
        <VenueSection />
        <GiftSection />
        <RsvpSection />
        <ClosingSection />
      </main>
    </InvitationExperience>
  );
}
