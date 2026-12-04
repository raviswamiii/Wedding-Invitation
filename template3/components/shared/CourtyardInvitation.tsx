import Image from "next/image";
import { wedding } from "@/data/wedding";

/**
 * Courtyard Garden Bridge & Twin Sandstone Chhatris with Peacocks (00:07 - 00:08),
 * bridging smoothly from the scalloped invitation card into the Celebration Timeline.
 */
export function CourtyardInvitation() {
  const { images } = wedding;

  return (
    <section
      id="invitation"
      aria-label="Temple garden courtyard bridge"
      className="paper-grain relative overflow-x-clip bg-paper"
    >
      <div className="relative h-[46svh] min-h-[280px] w-full overflow-hidden sm:h-[60svh]">
        <Image
          src={images.peacockBridge.src}
          alt={images.peacockBridge.alt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="scene-mist-top absolute inset-x-0 top-0 h-20" />
        <div className="scene-mist-bottom absolute inset-x-0 bottom-0 h-24" />
      </div>
    </section>
  );
}
