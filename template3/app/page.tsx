import { preload } from "react-dom";
import { CinematicOpening } from "@/components/shared/CinematicOpening";
import { wedding } from "@/data/wedding";
import InvitationContent from "@/components/shared/InvitationContent";

/** Preload active hero sky, ornate temple & hanging brass bells. */
const OPENING_PRELOAD = [
  wedding.images.opening.mistyMountains.src,
  wedding.images.opening.shikharaSmall.src,
  wedding.images.opening.brassBell.src,
];

export default function Home() {
  for (const href of OPENING_PRELOAD) {
    preload(href, { as: "image", fetchPriority: "high" });
  }

  return (
    <main id="main">
      <CinematicOpening />
      <InvitationContent />
    </main>
  );
}
