import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { ScallopedPlaque } from "@/components/ui/ScallopedPlaque";
import { wedding } from "@/data/wedding";
import { formatLongDate, formatTime } from "@/utils/date";

/**
 * Courtyard Procession, Sacred Ganesha Invitation Plaque, and Peacock Bridge (00:04 - 00:08).
 */
export function CourtyardInvitation() {
  const { couple, hero, images, invitation, location, site, venueSection, weddingDate } =
    wedding;

  return (
    <section
      id="invitation"
      aria-labelledby="invitation-heading"
      className="paper-grain relative overflow-x-clip bg-paper"
    >
      {/* 00:04: Courtyard Procession Backdrop */}
      <div className="relative h-[52svh] min-h-[340px] w-full overflow-hidden sm:h-[64svh] md:h-[74svh]">
        <Image
          src={images.courtyardCouple.src}
          alt={images.courtyardCouple.alt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="scene-mist-top absolute inset-x-0 top-0 h-20" />
        <div className="scene-mist-bottom absolute inset-x-0 bottom-0 h-32" />
      </div>

      {/* 00:05 - 00:06: Grand Arched Ganesha & Parents Invitation Plaque */}
      <div className="relative z-10 mx-auto -mt-20 max-w-2xl px-4 sm:-mt-28 sm:px-6">
        <Reveal>
          <ScallopedPlaque variant="grand" className="text-center">
            <div className="mx-auto mb-3 w-24 sm:w-28">
              <Image
                src={images.ganeshaEmblem.src}
                alt={images.ganeshaEmblem.alt}
                width={images.ganeshaEmblem.width}
                height={images.ganeshaEmblem.height}
                className="h-auto w-full"
              />
            </div>

            <p className="font-caps text-[11px] tracking-[0.26em] text-gold">
              {invitation.invocation}
            </p>

            <h2
              id="invitation-heading"
              className="mt-4 font-display text-2xl font-medium text-cocoa sm:text-3xl"
            >
              {couple.partnerOne.parents}
            </h2>

            <p className="mx-auto mt-3 max-w-md font-body text-base italic leading-relaxed text-umber sm:text-lg">
              {invitation.inviteLine}
            </p>

            <div className="my-6 flex flex-col items-center">
              <p className="font-display text-4xl font-medium text-maroon sm:text-5xl">
                {couple.partnerOne.firstName}
              </p>
              <span className="my-1 font-script text-2xl text-gold sm:text-3xl">
                {hero.connectorWord}
              </span>
              <p className="font-display text-4xl font-medium text-maroon sm:text-5xl">
                {couple.partnerTwo.firstName}
              </p>
            </div>

            <p className="font-caps text-[10px] uppercase tracking-[0.24em] text-umber">
              {invitation.daughterOfLabel}
            </p>
            <p className="mt-1 font-display text-xl font-medium text-cocoa sm:text-2xl">
              {couple.partnerTwo.parents}
            </p>

            <div className="mx-auto my-6 h-px w-32 bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

            <p className="font-caps text-[10px] uppercase tracking-[0.28em] text-gold">
              {invitation.dateLabel}
            </p>
            <p className="mt-1.5 font-display text-xl text-cocoa sm:text-2xl">
              {formatLongDate(weddingDate, site)} · {formatTime(weddingDate, site)}
            </p>
            <p className="mt-1 font-body text-base italic text-umber">
              {venueSection.venue.name}, {location}
            </p>
          </ScallopedPlaque>
        </Reveal>
      </div>

      {/* 00:07 - 00:08: Twin Sandstone Chhatris, Peacock Bridge & Garden Courtyard */}
      <div className="relative mt-10 h-[44svh] min-h-[280px] w-full overflow-hidden sm:mt-14 sm:h-[58svh]">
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
