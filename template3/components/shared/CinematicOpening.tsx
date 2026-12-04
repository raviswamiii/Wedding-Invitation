import Image from "next/image";
import { wedding } from "@/data/wedding";
import { formatLongDate, formatTime } from "@/utils/date";

/**
 * Natural Top-to-Bottom Opening & Printed Invitation Flow:
 * - Section 1 (`#home`, 100svh): Misty mountain sky, marigold corners, swaying brass bells,
 *   couple names, and the upper half (50%) of the 2x ornate sandstone temple + saffron flag.
 * - Section 2 (`#invitation-card`): The remaining lower half of the ornate temple continues
 *   seamlessly onto the cotton paper canvas directly above the scalloped Ganesha invitation card.
 */
export function CinematicOpening() {
  const { couple, hero, images, invitation, location, site, venueSection, weddingDate } =
    wedding;
  const { opening } = images;

  return (
    <>
      {/* SECTION 1: Misty Sky, Corner Florals, Couple Names & Upper 50% of 2x Ornate Temple */}
      <section
        id="home"
        aria-labelledby="hero-couple-names"
        className="opening-stage z-20 overflow-x-clip"
      >
        {/* Pale Cloudy Sky & Misty Distant Mountains bounded to Section 1 with soft bottom fade */}
        <div className="opening-sky-wash pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <Image
            src={opening.mistyMountains.src}
            alt={opening.mistyMountains.alt}
            fill
            priority
            sizes="100vw"
            className="opening-cloud-drift object-cover object-center opacity-95"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-paper" />
        </div>

        {/* 2x Ornate Sandstone Temple: top 50% sits in Section 1; lower 50% continues into Section 2 */}
        <div className="temple-half-reveal pointer-events-none absolute inset-x-0 bottom-0 z-10 flex origin-bottom justify-center">
          <div className="relative w-[190vw] max-w-[880px] shrink-0 sm:w-[min(148vw,132svh)] sm:max-w-none lg:w-[min(104vw,152svh)]">
            {/* Fluttering Saffron Temple Flag anchored to spire apex */}
            <div
              aria-hidden="true"
              className="saffron-flag-flutter absolute -top-[10.5%] left-[50.05%] z-20 w-[5.2%] -translate-x-[16%]"
            >
              <Image
                src={opening.saffronFlag.src}
                alt=""
                width={opening.saffronFlag.width}
                height={opening.saffronFlag.height}
                priority
                className="h-auto w-full"
              />
            </div>
            <Image
              src={opening.shikharaSmall.src}
              alt={opening.shikharaSmall.alt}
              width={opening.shikharaSmall.width}
              height={opening.shikharaSmall.height}
              priority
              className="relative z-10 h-auto w-full"
            />
          </div>
        </div>

        {/* Corner Floral Decorations & Hanging Brass Bells bounded to Section 1 */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
          {/* Upper-Left Floral Arrangement */}
          <div className="absolute -top-2 -left-4 w-[42vw] max-w-[340px] sm:w-[30vw]">
            <Image
              src={opening.floralCorner.src}
              alt=""
              width={opening.floralCorner.width}
              height={opening.floralCorner.height}
              priority
              className="h-auto w-full -scale-x-100"
            />
          </div>

          {/* Upper-Right Floral Arrangement */}
          <div className="absolute -top-2 -right-4 w-[42vw] max-w-[340px] sm:w-[30vw]">
            <Image
              src={opening.floralCorner.src}
              alt=""
              width={opening.floralCorner.width}
              height={opening.floralCorner.height}
              priority
              className="h-auto w-full"
            />
          </div>

          {/* Hanging Brass Bells (Left Edge) */}
          <div className="absolute top-0 left-[2%] sm:left-[4%]">
            <div className="bell-swing-a w-[34px] sm:w-[44px]">
              <Image
                src={opening.brassBell.src}
                alt=""
                width={opening.brassBell.width}
                height={opening.brassBell.height}
                priority
                className="h-auto w-full"
              />
            </div>
            <div className="bell-swing-b absolute top-0 left-[44px] hidden w-[28px] sm:block sm:left-[62px] sm:w-[34px]">
              <Image
                src={opening.brassBell.src}
                alt=""
                width={opening.brassBell.width}
                height={opening.brassBell.height}
                priority
                className="h-auto w-full"
              />
            </div>
          </div>

          {/* Hanging Brass Bells (Right Edge) */}
          <div className="absolute top-0 right-[2%] sm:right-[4%]">
            <div className="bell-swing-b w-[34px] sm:w-[44px]">
              <Image
                src={opening.brassBell.src}
                alt=""
                width={opening.brassBell.width}
                height={opening.brassBell.height}
                priority
                className="h-auto w-full"
              />
            </div>
            <div className="bell-swing-a absolute top-0 right-[44px] hidden w-[28px] sm:block sm:right-[62px] sm:w-[34px]">
              <Image
                src={opening.brassBell.src}
                alt=""
                width={opening.brassBell.width}
                height={opening.brassBell.height}
                priority
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>

        {/* Couple Name Display Above Temple */}
        <div className="pointer-events-none absolute inset-x-0 top-[8.5svh] z-30 flex justify-center px-4 sm:top-[9.5svh]">
          <div className="flex max-w-xl flex-col items-center text-center">
            <p className="font-caps text-[10px] tracking-[0.26em] text-cocoa/80 sm:text-xs">
              {hero.preface}
            </p>

            <h1
              id="hero-couple-names"
              className="mt-2 flex flex-col items-center font-display text-[clamp(2.4rem,6.4vw,4.3rem)] font-medium leading-[0.98] tracking-[0.04em] text-terracotta"
            >
              <span>{couple.partnerOne.firstName}</span>
              <span className="my-0.5 font-script text-[0.58em] font-normal tracking-normal text-gold">
                {hero.connectorWord}
              </span>
              <span>{couple.partnerTwo.firstName}</span>
            </h1>

            <a
              href="#invitation-card"
              className="pointer-events-auto mt-4 font-caps text-[10px] uppercase tracking-[0.26em] text-cocoa/75 underline decoration-gold/60 underline-offset-4 transition hover:text-terracotta"
            >
              {hero.scrollLabel}
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 2: Remaining Lower Half of Temple + Scalloped Ivory Ganesha Invitation Card */}
      <section
        id="invitation-card"
        aria-label="Wedding Invitation"
        className="paper-grain relative z-10 overflow-x-clip bg-paper px-4 pt-[calc(min(53.47vw,248px)+36px)] pb-14 sm:pt-[calc(min(41.65vw,37.14svh)+48px)] sm:pb-20 lg:pt-[calc(min(29.27vw,42.77svh)+56px)]"
      >
        <div className="scalloped-arch-card mx-auto w-full max-w-xl text-center">
          <div className="scalloped-arch-card__double-border" aria-hidden="true" />
          <div className="relative z-10">
            <div className="mx-auto mb-2.5 w-20 sm:w-24">
              <Image
                src={images.ganeshaEmblem.src}
                alt={images.ganeshaEmblem.alt}
                width={images.ganeshaEmblem.width}
                height={images.ganeshaEmblem.height}
                className="h-auto w-full"
              />
            </div>

            <p className="font-caps text-[10px] tracking-[0.24em] text-gold">
              {invitation.invocation}
            </p>

            <h2 className="mt-3 font-display text-xl font-medium text-cocoa sm:text-2xl">
              {couple.partnerOne.parents}
            </h2>

            <p className="mx-auto mt-2 max-w-md font-body text-sm italic leading-relaxed text-cocoa/85 sm:text-base">
              {invitation.inviteLine}
            </p>

            <div className="my-4 flex flex-col items-center">
              <p className="font-display text-3xl font-medium tracking-[0.03em] text-terracotta sm:text-4xl">
                {couple.partnerOne.firstName}
              </p>
              <span className="font-script text-2xl text-gold">
                {hero.connectorWord}
              </span>
              <p className="font-display text-3xl font-medium tracking-[0.03em] text-terracotta sm:text-4xl">
                {couple.partnerTwo.firstName}
              </p>
            </div>

            <p className="font-caps text-[9px] uppercase tracking-[0.24em] text-cocoa/75">
              {invitation.daughterOfLabel}
            </p>
            <p className="mt-0.5 font-display text-lg font-medium text-cocoa sm:text-xl">
              {couple.partnerTwo.parents}
            </p>

            <div className="mx-auto my-4 h-px w-28 bg-gradient-to-r from-transparent via-gold/65 to-transparent" />

            <p className="font-caps text-[10px] uppercase tracking-[0.22em] text-gold">
              {invitation.dateLabel}
            </p>
            <p className="mt-1 font-display text-lg text-cocoa sm:text-xl">
              {formatLongDate(weddingDate, site)} · {formatTime(weddingDate, site)}
            </p>
            <p className="mt-0.5 font-body text-sm italic text-cocoa/80">
              {venueSection.venue.name}, {location}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
