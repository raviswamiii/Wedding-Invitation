import type { CSSProperties } from "react";
import Image from "next/image";
import { Drift } from "@/components/ui/Drift";
import { Reveal } from "@/components/ui/Reveal";
import { wedding } from "@/data/wedding";
import { formatShortDay, formatTime, formatTimeRange, mapsSearchUrl } from "@/utils/date";

/**
 * Celebrations: a full-width night-blue painted band with torn edges, the arched palace-gate painting resting on
 * its top edge. Then one row per event, alternating sides: the event's name large on one side (with a soft glow of
 * its own colour), a paper card of details on the other. Each half slides in from its own side.
 */
export function EventsSection() {
  const { events, images, site, venue, weddingDate } = wedding;
  const arch = images.eventsArch;

  return (
    <section className="events-band" id="events" aria-labelledby="events-title">
      <Drift y={-36} className="events-arch">
        <Reveal variant="zoom">
          <Image src={arch.src} alt={arch.alt} width={arch.width} height={arch.height} sizes="(min-width: 768px) 560px, 88vw" />
        </Reveal>
      </Drift>

      <div className="events-night torn-band">
        <div className="band-container">
          <Reveal className="events-header">
            <p className="eyebrow-caps eyebrow-caps--light">{events.eyebrow}</p>
            <h2 id="events-title" className="section-title section-title--light">
              {events.title}
            </h2>
            <p className="events-subtitle">{events.subtitle}</p>
          </Reveal>

          <Reveal delay={0.1} className="events-featured">
            <p className="events-featured__name">{venue.venue.name}</p>
            <p className="events-featured__meta">
              {venue.venue.address}
              <span aria-hidden="true"> · </span>
              {formatTime(weddingDate, site)}
            </p>
            <a
              className="pill-link pill-link--light"
              href={mapsSearchUrl(venue.venue.mapQuery)}
              target="_blank"
              rel="noreferrer"
            >
              {events.mapLabel}
            </a>
          </Reveal>

          <ol className="event-rows">
            {events.items.map((item, index) => {
              const titleFrom = index % 2 === 0 ? "left" : "right";
              const cardFrom = index % 2 === 0 ? "right" : "left";
              return (
                <li key={item.id} className="event-row" style={{ "--wash": item.wash } as CSSProperties}>
                  <Reveal variant={titleFrom} className="event-row__title">
                    <p className="event-row__date">
                      <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                      {formatShortDay(item.start, site)}
                    </p>
                    <h3 id={`${item.id}-name`} className="event-row__name">
                      {item.name}
                    </h3>
                    <p className="event-row__tagline">{item.tagline}</p>
                  </Reveal>

                  <Reveal variant={cardFrom} delay={0.12} className="paper-panel-shadow event-row__card-wrap">
                    <article className="paper-panel event-row__card" aria-labelledby={`${item.id}-name`}>
                      <p className="event-row__desc">{item.description}</p>
                      <dl className="event-row__meta">
                        <div>
                          <dt>{events.whenLabel}</dt>
                          <dd>{formatTimeRange(item.start, item.end, site)}</dd>
                        </div>
                        <div>
                          <dt>{events.whereLabel}</dt>
                          <dd>{item.venue.name}</dd>
                        </div>
                      </dl>
                      <a
                        className="pill-link"
                        href={mapsSearchUrl(item.venue.mapQuery)}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {events.mapLabel}
                      </a>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
