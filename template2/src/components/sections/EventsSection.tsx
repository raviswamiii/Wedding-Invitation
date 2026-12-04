import Image from "next/image";
import type { CSSProperties } from "react";
import { Mehndi } from "@/components/ui/Mehndi";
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

/** A small ink medallion (a diamond of four petals), optionally between two fine rules. */
function Medallion({ rules = false, className = "" }: { rules?: boolean; className?: string }) {
  return (
    <span className={`medallion${rules ? " medallion--rules" : ""} ${className}`.trim()} aria-hidden="true">
      <svg viewBox="0 0 36 22" width="36" height="22">
        <path d="M18 2 25 11 18 20 11 11Z" fill="none" stroke="currentColor" strokeWidth="1" />
        <path
          d="M18 6c1.6 1.8 1.6 3.2 0 5-1.6-1.8-1.6-3.2 0-5Zm0 10c-1.6-1.8-1.6-3.2 0-5 1.6 1.8 1.6 3.2 0 5Z"
          fill="currentColor"
        />
        <path
          d="M13 11c1.8-1.6 3.2-1.6 5 0-1.8 1.6-3.2 1.6-5 0Zm10 0c-1.8 1.6-3.2 1.6-5 0 1.8-1.6 3.2-1.6 5 0Z"
          fill="currentColor"
        />
        <circle cx="5" cy="11" r="1.2" fill="currentColor" />
        <circle cx="31" cy="11" r="1.2" fill="currentColor" />
      </svg>
    </span>
  );
}

/** An event's lines. `date` (e.g. "Friday, 19 February") is shown before the time for the later events. */
function EventText({ item, date }: { item: WeddingEvent; date?: string }) {
  const { site } = wedding;
  return (
    <>
      <p className="day__time">
        {date ? <span className="day__time-weekday">{date}</span> : null}
        {formatTimeRange(item.start, item.end, site)}
      </p>
      <h3 className="day__name">{item.name}</h3>
      <p className="day__tagline">{item.tagline}</p>
      <p className="day__venue">{item.venue.name}</p>
      <p className="day__desc">{item.description}</p>
    </>
  );
}

/**
 * The wedding days, laid out like a printed programme on the cream paper: a ruled heading with a small medallion,
 * one column per day (the date large, its first event beneath) parted by fine rules, then the later events centred
 * in a row below, each naming its day. A painting of Lake Pichola fades up from the foot of the section.
 * On phones everything runs in one column, in time order.
 */
export function EventsSection() {
  const { events, images, site } = wedding;
  const lake = images.eventsLake;
  const days = groupByDay(events.items, site.locale, site.timeZone);
  // two grid tracks per day; the later events share one centred row below, each spanning two tracks
  const laterCount = days.reduce((n, day) => n + day.events.length - 1, 0);
  const laterFits = laterCount <= days.length;
  const firstLaterTrack = days.length - laterCount + 1;
  let laterSlot = 0;

  return (
    <section className="days" id="events" aria-labelledby="events-title">
      {/* mehndi line art around the programme: lace in the top corners, the dhol and the shehnais at the foot */}
      <div className="mehndi-field">
        <Mehndi art="corner" className="mehndi-corner mehndi-corner--left" />
        <Mehndi art="corner" className="mehndi-corner mehndi-corner--right" />
        <Mehndi art="dhol" className="mehndi-dhol" />
        <Mehndi art="shehnai" className="mehndi-shehnai" />
      </div>
      <div className="days-inner">
        <Reveal className="section-heading days-heading">
          <Medallion rules className="days-rule" />
          <p className="eyebrow-caps">{events.eyebrow}</p>
          <h2 id="events-title" className="section-title settle">
            {events.title}
          </h2>
          <p className="section-lede">{events.subtitle}</p>
          <Medallion rules className="days-rule days-rule--short" />
        </Reveal>

        <div className="days-grid" style={{ "--day-tracks": days.length * 2 } as CSSProperties}>
          {days.map((day, dayIndex) => {
            const [first, ...rest] = day.events;
            return (
              <div key={`${day.date.day}-${day.date.month}`} className="day">
                <Reveal
                  delay={dayIndex * 0.18}
                  className="day__main"
                  style={{ "--day-col": `${dayIndex * 2 + 1} / span 2` } as CSSProperties}
                >
                  {dayIndex > 0 ? <Medallion className="day__divider" /> : null}
                  <p className="day__weekday">{day.date.weekday}</p>
                  <p className="day__number">{day.date.day}</p>
                  <p className="day__month">
                    {day.date.month} {day.date.year}
                  </p>
                  <div className="day__event">
                    <EventText item={first} />
                  </div>
                </Reveal>

                {rest.map((item) => {
                  const slot = laterSlot++;
                  return (
                    <Reveal
                      key={item.id}
                      delay={0.5 + slot * 0.18}
                      className={`day__later${slot > 0 ? " day__later--next" : ""}`}
                      style={
                        {
                          "--day-col": laterFits ? `${firstLaterTrack + slot * 2} / span 2` : "auto / span 2",
                        } as CSSProperties
                      }
                    >
                      <Medallion rules className="day__later-mark" />
                      <EventText item={item} date={`${day.date.weekday}, ${day.date.day} ${day.date.month}`} />
                    </Reveal>
                  );
                })}
              </div>
            );
          })}
        </div>

        <Reveal variant="fade" delay={0.3}>
          <Medallion rules className="days-rule days-rule--foot" />
        </Reveal>
      </div>

      <Reveal variant="fade" className="days-lake">
        <Image src={lake.src} alt={lake.alt} fill sizes="100vw" />
      </Reveal>
    </section>
  );
}
