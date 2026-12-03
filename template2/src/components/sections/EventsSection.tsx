import Image from "next/image";
import { Drift } from "@/components/ui/Drift";
import { Reveal } from "@/components/ui/Reveal";
import { wedding } from "@/data/wedding";
import { formatShortDay, formatTime, formatTimeRange, mapsSearchUrl } from "@/utils/date";

/**
 * The celebrations: an arched painting of a palace gateway rests on a night-blue painted panel
 * (as the reel's dark "Celebration" card), followed by one cream paper card per event.
 * Cards slide in from alternating sides as they scroll into view.
 */
export function EventsSection() {
  const { events, images, site, venue, weddingDate } = wedding;
  const arch = images.eventsArch;

  return (
    <section className="events-section paper-surface" id="events" aria-labelledby="events-title">
      <div className="events-stage">
        <Drift y={-40} className="events-arch">
          <Reveal variant="zoom">
            <Image
              src={arch.src}
              alt={arch.alt}
              width={arch.width}
              height={arch.height}
              sizes="(min-width: 768px) 520px, 86vw"
            />
          </Reveal>
        </Drift>

        <div className="night-panel-shadow">
          <div className="night-panel">
            <Reveal>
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

            <ol className="events-list">
              {events.items.map((item, index) => (
                <li key={item.id}>
                  <Reveal variant={index % 2 === 0 ? "left" : "right"} delay={0.05}>
                    <article className="paper-panel event-card" aria-labelledby={`${item.id}-name`}>
                      <p className="event-card__date">
                        <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                        {formatShortDay(item.start, site)}
                      </p>
                      <h3 id={`${item.id}-name`} className="event-card__name">
                        {item.name}
                      </h3>
                      <p className="event-card__tagline">{item.tagline}</p>
                      <p className="event-card__desc">{item.description}</p>
                      <dl className="event-card__meta">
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
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
