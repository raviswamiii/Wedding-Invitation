import { Section } from "@/components/layout/Section";
import { CountdownClock } from "@/components/ui/CountdownClock";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { wedding } from "@/data/wedding";
import { formatLongDate } from "@/utils/date";

/** Live countdown to the wedding, right after the hero. */
export function Countdown() {
  const { countdown, weddingDate, site, venue, location } = wedding;
  const city = location.split(",")[0];

  return (
    <Section
      id="countdown"
      tone="sand"
      edge
      seed={2}
      className="overflow-hidden"
    >
      <SectionTitle eyebrow={countdown.eyebrow} title={countdown.title} />
      <Reveal className="mt-14 md:mt-16">
        <CountdownClock
          target={weddingDate}
          units={countdown.units}
          doneLabel={countdown.doneLabel}
        />
      </Reveal>
      <Reveal delay={0.2} className="mt-12 text-center">
        <p className="font-body text-xl italic text-umber md:text-2xl">
          {formatLongDate(weddingDate, site)}
          <span aria-hidden="true" className="mx-3 text-gold">
            ·
          </span>
          {venue.venue.name}, {city}
        </p>
      </Reveal>
    </Section>
  );
}
