import Image from "next/image";
import { wedding } from "@/data/wedding";
import { formatLongDate } from "@/utils/date";

/**
 * Opening Hero (00:00 - 00:03):
 * Sunlit sandstone Ram Mandir with saffron flag rising against an ivory morning sky,
 * framed by hanging marigold & jasmine torans with temple bells, and "Akash weds Drashti".
 */
export function HeroMandir() {
  const { couple, hero, images, location, site, weddingDate } = wedding;

  return (
    <section
      id="home"
      aria-labelledby="hero-couple-names"
      className="relative flex min-h-[100svh] flex-col items-center justify-start overflow-hidden bg-[#fbf4e6] pt-24 pb-10 sm:pt-28"
    >
      {/* Ram Mandir backdrop positioned cleanly along lower half */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src={images.ramMandirHero.src}
          alt={images.ramMandirHero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-bottom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#fbf4e6]/85 via-[#fbf4e6]/25 to-transparent" />
        <div className="scene-mist-bottom absolute inset-x-0 bottom-0 h-20" />
      </div>

      {/* Hanging Marigold Torans & Brass Bells (Top Left & Top Right) */}
      <div
        aria-hidden="true"
        className="toran-sway-left pointer-events-none absolute -top-2 -left-4 z-10 w-[44vw] max-w-[430px] sm:w-[34vw]"
      >
        <Image
          src={images.toranGarland.src}
          alt=""
          width={images.toranGarland.width}
          height={images.toranGarland.height}
          priority
          className="h-auto w-full -scale-x-100 drop-shadow-[0_10px_18px_rgba(70,44,34,0.18)]"
        />
      </div>
      <div
        aria-hidden="true"
        className="toran-sway-right pointer-events-none absolute -top-2 -right-4 z-10 w-[44vw] max-w-[430px] sm:w-[34vw]"
      >
        <Image
          src={images.toranGarland.src}
          alt=""
          width={images.toranGarland.width}
          height={images.toranGarland.height}
          priority
          className="h-auto w-full drop-shadow-[0_10px_18px_rgba(70,44,34,0.18)]"
        />
      </div>

      {/* Couple Names in Luminous Sky Above Temple Shikhara */}
      <div className="relative z-20 mx-auto mt-4 flex max-w-2xl flex-col items-center px-4 text-center sm:mt-6">
        <p className="font-caps text-[11px] tracking-[0.28em] text-umber sm:text-xs">
          {hero.preface}
        </p>

        <h1
          id="hero-couple-names"
          className="mt-3 flex flex-col items-center font-display text-[clamp(3rem,8.5vw,5.4rem)] font-medium leading-[0.95] tracking-tight text-maroon drop-shadow-[0_2px_12px_rgba(255,250,240,0.9)]"
        >
          <span>{couple.partnerOne.firstName}</span>
          <span className="my-1 font-script text-[0.52em] font-normal text-gold">
            {hero.connectorWord}
          </span>
          <span>{couple.partnerTwo.firstName}</span>
        </h1>

        <p className="mt-4 font-caps text-[10px] uppercase tracking-[0.24em] text-cocoa/85 sm:text-xs">
          {formatLongDate(weddingDate, site)}
          <span className="mx-2 text-gold">·</span>
          {location}
        </p>

        <a
          href="#invitation"
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/45 bg-cream/85 px-5 py-2 font-caps text-[10px] uppercase tracking-[0.24em] text-maroon shadow-sm backdrop-blur-xs transition hover:border-maroon/50 hover:bg-cream"
        >
          {hero.scrollLabel}
        </a>
      </div>
    </section>
  );
}
