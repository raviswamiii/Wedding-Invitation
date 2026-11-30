import { Section } from "@/components/layout/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { wedding } from "@/data/wedding";
import { formatLongDate, formatTimeRange } from "@/utils/date";
import { Ceremony, type CeremonyData } from "./Ceremony";

/** A short introduction, then every ceremony in its own full-width section. Dates are formatted on the server. */
export function Events() {
  const { events, site } = wedding;
  const short = new Intl.DateTimeFormat(site.locale, {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: site.timeZone,
  });

  const items: CeremonyData[] = events.items.map((item) => ({
    id: item.id,
    name: item.name,
    tagline: item.tagline,
    description: item.description,
    wash: item.wash,
    flower: item.flower,
    venueName: item.venue.name,
    venueAddress: item.venue.address,
    shortDate: short.format(new Date(item.start)),
    dateLabel: formatLongDate(item.start, site),
    timeLabel: formatTimeRange(item.start, item.end, site),
  }));

  return (
    <>
      <Section id="events" tone="paper" edge seed={3} className="pb-8 md:pb-10">
        <SectionTitle
          eyebrow={events.eyebrow}
          title={events.title}
          subtitle={events.subtitle}
        />
      </Section>
      {items.map((item, index) => (
        <Ceremony
          key={item.id}
          item={item}
          index={index}
          labels={{ when: events.whenLabel, where: events.whereLabel }}
        />
      ))}
    </>
  );
}
