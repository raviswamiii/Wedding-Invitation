import Image from "next/image";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ScallopedPlaque } from "@/components/ui/ScallopedPlaque";
import { wedding } from "@/data/wedding";
import { formatShortDate, formatTimeRange, mapsSearchUrl } from "@/utils/date";

/**
 * Wedding Celebration Timeline (00:09 - 00:11):
 * Five scalloped stationery plaques for every ceremony, centered pink lotus ornament,
 * and the grand floral wedding mandap pavilion below.
 */
export function CelebrationTimeline() {
  const { events, images, site } = wedding;

  return (
    <>
      <Section id="timeline" tone="sand" labelledBy="timeline-title">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-caps text-[11px] uppercase tracking-[0.28em] text-gold">
            {events.eyebrow}
          </p>
          <h2
            id="timeline-title"
            className="mt-2 font-display text-4xl font-medium text-maroon sm:text-5xl"
          >
            {events.title}
          </h2>
          <p className="mt-3 font-body text-lg italic text-umber">
            {events.subtitle}
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {events.items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06} className="h-full">
              <ScallopedPlaque
                variant="timeline"
                className="flex h-full flex-col justify-between text-center"
              >
                <div>
                  <p className="font-caps text-[10px] uppercase tracking-[0.22em] text-gold">
                    {formatShortDate(item.start, site)}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-maroon">
                    {item.name}
                  </h3>
                  <p className="mt-1 font-body text-sm italic text-umber">
                    {item.tagline}
                  </p>
                  <div className="mx-auto my-3 h-px w-12 bg-gold/40" />
                  <p className="font-body text-sm leading-relaxed text-cocoa/90">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-gold/25 pt-3 text-xs">
                  <p className="font-caps uppercase tracking-[0.16em] text-umber">
                    {formatTimeRange(item.start, item.end, site)}
                  </p>
                  <p className="mt-1 font-body italic text-cocoa">
                    {item.venue.name}
                  </p>
                  {item.dressCode ? (
                    <p className="mt-1 font-caps text-[9px] uppercase tracking-[0.16em] text-gold">
                      {item.dressCode}
                    </p>
                  ) : null}
                  <a
                    href={mapsSearchUrl(item.venue.mapQuery)}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-block border-b border-gold/50 pb-0.5 font-caps text-[9px] uppercase tracking-[0.2em] text-maroon transition hover:border-maroon"
                  >
                    {events.mapLabel}
                  </a>
                </div>
              </ScallopedPlaque>
            </Reveal>
          ))}
        </div>

        {/* Centered Pink Lotus Ornament (00:10) */}
        <Reveal delay={0.18} className="mt-12 flex justify-center">
          <div className="w-24 sm:w-28">
            <Image
              src={images.pinkLotus.src}
              alt=""
              width={images.pinkLotus.width}
              height={images.pinkLotus.height}
              className="h-auto w-full"
            />
          </div>
        </Reveal>
      </Section>

      {/* 00:11: Grand Carved Floral Mandap Showcase */}
      <div className="relative h-[52svh] min-h-[340px] w-full overflow-hidden bg-paper sm:h-[68svh]">
        <Image
          src={images.floralMandap.src}
          alt={images.floralMandap.alt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="scene-mist-top absolute inset-x-0 top-0 h-20" />
        <div className="scene-mist-bottom absolute inset-x-0 bottom-0 h-24" />
      </div>
    </>
  );
}
