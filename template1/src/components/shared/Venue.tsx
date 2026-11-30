import { Fragment } from "react";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SlideIn } from "@/components/ui/ScrollMotion";
import { SectionTitle } from "@/components/ui/SectionTitle";
import {
  CardLabel,
  GoldDivider,
  StationeryCard,
} from "@/components/ui/StationeryCard";
import { wedding } from "@/data/wedding";
import { formatTimeRange } from "@/utils/date";

/** The main venue: name and address, then two printed inserts — how to get there, and the ceremonies held there. */
export function Venue() {
  const { venue, events, site } = wedding;
  const day = new Intl.DateTimeFormat(site.locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: site.timeZone,
  });
  const hosted = events.items.filter(
    (item) => item.venue.mapQuery === venue.venue.mapQuery,
  );

  return (
    <Section id="venue" tone="sand" edge seed={4} className="overflow-hidden">
      <SectionTitle eyebrow={venue.eyebrow} title={venue.venue.name} />
      <Reveal className="mt-5 text-center">
        <p className="font-body text-xl italic text-umber">
          {venue.venue.address}
        </p>
      </Reveal>

      <div className="mx-auto mt-16 grid max-w-5xl items-stretch gap-10 md:grid-cols-2 md:gap-12">
        <SlideIn from="left" className="h-full">
          <StationeryCard className="mx-auto h-full max-w-[480px] px-7 py-9 md:px-10 md:py-10">
            <CardLabel>{venue.gettingThereLabel}</CardLabel>
            <GoldDivider className="mt-5" />
            {venue.notes.map((note, i) => (
              <Fragment key={note}>
                {i > 0 ? (
                  <span
                    aria-hidden="true"
                    className="mx-auto my-3 block size-1 rotate-45 bg-gold/70"
                  />
                ) : null}
                <p
                  className={`font-body text-lg leading-snug text-cocoa ${i === 0 ? "mt-6" : ""}`}
                >
                  {note}
                </p>
              </Fragment>
            ))}
          </StationeryCard>
        </SlideIn>

        {hosted.length > 0 ? (
          <SlideIn from="right" delay={0.12} className="h-full">
            <StationeryCard className="mx-auto h-full max-w-[480px] px-7 py-9 md:px-10 md:py-10">
              <CardLabel>{venue.hostingLabel}</CardLabel>
              <GoldDivider className="mt-5" />
              {hosted.map((item, i) => (
                <Fragment key={item.id}>
                  {i > 0 ? (
                    <span
                      aria-hidden="true"
                      className="mx-auto my-4 block size-1 rotate-45 bg-gold/70"
                    />
                  ) : null}
                  <div className={i === 0 ? "mt-6" : ""}>
                    <p className="font-display text-3xl font-medium italic text-cocoa md:text-4xl">
                      {item.name}
                    </p>
                    <p className="mt-1 font-body text-lg italic text-umber">
                      {day.format(new Date(item.start))}
                      <span aria-hidden="true" className="mx-2 text-gold">
                        ·
                      </span>
                      {formatTimeRange(item.start, item.end, site)}
                    </p>
                  </div>
                </Fragment>
              ))}
            </StationeryCard>
          </SlideIn>
        ) : null}
      </div>
    </Section>
  );
}
