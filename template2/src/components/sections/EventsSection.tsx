import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { wedding } from "@/data/wedding";
import type { WeddingEvent } from "@/types/wedding";
import { dateParts, formatTimeRange } from "@/utils/date";

/** Events grouped by their calendar day in the wedding's time zone, in order. */
function groupByDay(items: WeddingEvent[], locale: string, timeZone: string) {
  const dayKey = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit", timeZone });
  const days = new Map<string, WeddingEvent[]>();
  for (const item of [...items].sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime())) {
    const key = dayKey.format(new Date(item.start));
    days.set(key, [...(days.get(key) ?? []), item]);
  }
  return [...days.values()].map((events) => ({
    date: dateParts(events[0].start, { locale, timeZone }),
    events,
  }));
}

/**
 * The wedding days: a deep midnight band with the palace-gate painting in an arched window at its top, then one
 * column per day (the date large, its events listed beneath in time order). Columns and lines appear one after another.
 */
export function EventsSection() {
  const { events, images, site } = wedding;
  const arch = images.eventsArch;
  const days = groupByDay(events.items, site.locale, site.timeZone);

  return (
    <section className="days" id="events" aria-labelledby="events-title">
      <Reveal variant="zoom" className="days-arch kenburns">
        <Image src={arch.src} alt={arch.alt} fill sizes="(min-width: 768px) 420px, 70vw" loading="eager" />
      </Reveal>

      <div className="days-band">
        <Reveal className="section-heading section-heading--light">
          <p className="eyebrow-caps">{events.eyebrow}</p>
          <h2 id="events-title" className="section-title settle">
            {events.title}
          </h2>
          <p className="section-lede">{events.subtitle}</p>
        </Reveal>

        <div className="days-grid">
          {days.map((day, dayIndex) => (
            <Reveal key={`${day.date.day}-${day.date.month}`} delay={dayIndex * 0.18} className="day">
              <p className="day__weekday">{day.date.weekday}</p>
              <p className="day__number">{day.date.day}</p>
              <p className="day__month">
                {day.date.month} {day.date.year}
              </p>

              <ul className="day__events">
                {day.events.map((item, index) => (
                  <li key={item.id}>
                    <Reveal delay={dayIndex * 0.18 + 0.25 + index * 0.15}>
                      <p className="day__time">{formatTimeRange(item.start, item.end, site)}</p>
                      <h3 className="day__name">{item.name}</h3>
                      <p className="day__tagline">{item.tagline}</p>
                      <p className="day__venue">{item.venue.name}</p>
                      <p className="day__desc">{item.description}</p>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
