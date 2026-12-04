import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { wedding } from "@/data/wedding";
import { formatLongDate } from "@/utils/date";

/**
 * Closing Tableau (00:21 - 00:23):
 * Majestic adorned elephant holding a pink lotus in the serene pond before the misty Ram Mandir,
 * paired with a warm closing blessing and heritage footer.
 */
export function ClosingLotusPond() {
  const { closing, couple, images, location, site, weddingDate } = wedding;
  const coupleNames = `${couple.partnerOne.firstName} & ${couple.partnerTwo.firstName}`;

  return (
    <section
      id="closing"
      aria-labelledby="closing-title"
      className="relative flex min-h-[78svh] flex-col items-center justify-end overflow-hidden bg-[#f4e7d4] pt-16 pb-14"
    >
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src={images.lotusElephant.src}
          alt={images.lotusElephant.alt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="scene-mist-top absolute inset-x-0 top-0 h-28" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2a1912]/55 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-lg px-5">
        <Reveal>
          <div className="rounded-2xl border border-gold/55 bg-cream/90 p-7 text-center shadow-xl backdrop-blur-xs sm:p-9">
            <p className="font-caps text-[10px] uppercase tracking-[0.28em] text-gold">
              {closing.eyebrow}
            </p>
            <h2
              id="closing-title"
              className="mt-2 font-display text-4xl font-medium italic text-maroon sm:text-5xl"
            >
              {closing.title}
            </h2>
            <p className="mx-auto mt-3 max-w-sm font-body text-base italic leading-relaxed text-cocoa">
              {closing.message}
            </p>
            <p className="mt-4 font-script text-4xl text-maroon">
              {coupleNames}
            </p>
            <p className="mt-1 font-caps text-[10px] uppercase tracking-[0.24em] text-umber">
              {formatLongDate(weddingDate, site)}
            </p>
            <a
              href="#home"
              className="mt-5 inline-flex items-center justify-center rounded-full border border-gold/50 bg-paper px-6 py-2 font-caps text-[10px] uppercase tracking-[0.22em] text-maroon transition hover:border-maroon"
            >
              {closing.backToTopLabel}
            </a>
          </div>
        </Reveal>
      </div>

      <footer className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 px-4 text-center font-caps text-[10px] uppercase tracking-[0.22em] text-cream/90 drop-shadow-sm">
        <span>{coupleNames}</span>
        <span>·</span>
        <span>{couple.hashtag}</span>
        <span>·</span>
        <span>{location}</span>
      </footer>
    </section>
  );
}
