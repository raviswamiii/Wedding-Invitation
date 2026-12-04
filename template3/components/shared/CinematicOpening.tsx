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

        {/* Couple Name Display rising from behind temple spire matching reference video timing & arc */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[42svh] z-10 flex justify-center px-4 sm:bottom-[50svh] lg:bottom-[65.5svh]">
          <div className="hero-names-rise flex max-w-2xl flex-col items-center text-center">
            <h1
              id="hero-couple-names"
              className="flex flex-col items-center font-hero text-[clamp(3.15rem,7.4vw,5.4rem)] font-semibold leading-[0.86] tracking-[-0.015em] text-[#A36656]"
            >
              <span className="inline-block origin-center scale-x-[0.84]">
                {couple.partnerOne.firstName}
              </span>
              <span className="my-0.5 font-script text-[0.44em] font-normal italic leading-none tracking-normal text-[#7A6960]">
                {hero.connectorWord}
              </span>
              <span className="inline-block origin-center scale-x-[0.84]">
                {couple.partnerTwo.firstName}
              </span>
            </h1>
          </div>
        </div>

        {/* 2x Ornate Sandstone Temple (z-20 in front of rising flag & names; lower 40% extends into Section 2) */}
        <div className="temple-half-reveal pointer-events-none absolute inset-x-0 bottom-0 z-20 flex origin-bottom justify-center">
          <div className="relative w-[190vw] max-w-[880px] shrink-0 sm:w-[min(148vw,132svh)] sm:max-w-none lg:w-[min(104vw,152svh)]">
            {/* Saffron Ram Dhwaja Flag rising from behind temple (z-10) to crown the spire apex */}
            <div
              aria-hidden="true"
              className="hero-flag-rise absolute -top-[14.2%] left-[50.05%] z-10 w-[9.6%]"
            >
              <div className="saffron-flag-flutter -translate-x-[10%]">
                <svg
                  viewBox="0 0 140 165"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-auto w-full drop-shadow-[0_3px_6px_rgba(89,67,56,0.22)]"
                >
                  <defs>
                    <linearGradient id="dhwajaCloth" x1="16" y1="18" x2="128" y2="74" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#EB5B1E" />
                      <stop offset="48%" stopColor="#D84110" />
                      <stop offset="100%" stopColor="#BE2F08" />
                    </linearGradient>
                    <linearGradient id="brassMast" x1="12" y1="4" x2="17" y2="165" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#E4BE74" />
                      <stop offset="50%" stopColor="#C39447" />
                      <stop offset="100%" stopColor="#9A6D2A" />
                    </linearGradient>
                  </defs>
                  {/* Brass flagpole & top finial kalash */}
                  <rect x="13" y="13" width="3.4" height="152" rx="1.7" fill="url(#brassMast)" />
                  <circle cx="14.7" cy="9.5" r="4.6" fill="#D4A656" stroke="#9A6D2A" strokeWidth="1" />
                  {/* Swallow-tail saffron dhwaja pennant */}
                  <path
                    d="M16.5 19.5 C46 21.5, 86 24.5, 126 19.5 L108 46.5 L126 73 C86 68, 46 72, 16.5 74.5 Z"
                    fill="url(#dhwajaCloth)"
                    stroke="#E7BF73"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                  {/* Subtle inner fabric crease */}
                  <path
                    d="M18 25 C50 28, 78 30, 114 27 C90 36, 56 38, 18 35 Z"
                    fill="#FF8C4A"
                    fillOpacity="0.22"
                  />
                  {/* Golden Devanagari Sacred Inscription */}
                  <text
                    x="63"
                    y="38"
                    textAnchor="middle"
                    fill="#FCE6B4"
                    fontSize="11.5"
                    fontWeight="600"
                    fontFamily="'Nirmala UI', 'Noto Sans Devanagari', sans-serif"
                  >
                    जय श्री
                  </text>
                  <text
                    x="62"
                    y="61"
                    textAnchor="middle"
                    fill="#FCE6B4"
                    fontSize="24"
                    fontWeight="700"
                    fontFamily="'Nirmala UI', 'Noto Sans Devanagari', sans-serif"
                  >
                    राम
                  </text>
                </svg>
              </div>
            </div>
            <Image
              src={opening.shikharaSmall.src}
              alt={opening.shikharaSmall.alt}
              width={opening.shikharaSmall.width}
              height={opening.shikharaSmall.height}
              priority
              className="relative z-20 h-auto w-full"
            />
          </div>
        </div>

        {/* Corner Floral Decorations & Hanging Brass Bells bounded to Section 1 */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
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
          <div className="hero-bells-descend absolute top-0 left-[2%] sm:left-[4%]">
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
          <div className="hero-bells-descend absolute top-0 right-[2%] sm:right-[4%]">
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

      </section>

      {/* SECTION 2: Remaining Lower 40% of Temple + Scalloped Ivory Ganesha Invitation Card */}
      <section
        id="invitation-card"
        aria-label="Wedding Invitation"
        className="paper-grain relative z-10 overflow-x-clip bg-paper px-4 pt-[calc(min(42.77vw,198px)+36px)] pb-14 sm:pt-[calc(min(33.32vw,29.72svh)+48px)] sm:pb-20 lg:pt-[calc(min(23.41vw,34.22svh)+56px)]"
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
