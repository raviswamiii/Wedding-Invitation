import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { OlivePanelCard } from "@/components/ui/ThickCard";
import { wedding } from "@/data/wedding";
import {
  formatShortDay,
  formatTime,
  formatTimeRange,
  mapsSearchUrl,
} from "@/utils/date";

/**
 * The Celebration section matching the video's deep olive-green cardstock panel
 * topped with an arched stone-fountain garden vignette, ornate scalloped frame,
 * main venue map link, and all scheduled wedding celebrations.
 */
export function EventsSection() {
  const { events, images, site, venue, weddingDate } = wedding;
  const mainMapUrl = mapsSearchUrl(venue.venue.mapQuery);
  const ceremonyTime = formatTime(weddingDate, site);

  return (
    <section
      className="events-section paper-surface"
      id="events"
      aria-labelledby="events-title"
    >
      <div className="celebration-wrapper">
        <div className="celebration-fountain-crest" aria-hidden="true">
          <Image
            src={images.fountain.src}
            alt={images.fountain.alt}
            width={images.fountain.width}
            height={images.fountain.height}
          />
        </div>

        <OlivePanelCard className="celebration-olive-panel">
          <Reveal>
            <p className="eyebrow-caps">{events.eyebrow}</p>
            <h2 id="events-title" className="celebration-title">
              {events.title}
            </h2>
            <p className="celebration-subtitle">{events.subtitle}</p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="celebration-featured-venue">
              <h3>{venue.venue.name}</h3>
              <p>
                {venue.venue.address} · {ceremonyTime}
              </p>
              <a
                className="stone-button"
                href={mainMapUrl}
                target="_blank"
                rel="noreferrer"
              >
                {events.mapLabel}
              </a>
            </div>
          </Reveal>

          <div className="events-grid">
            {events.items.map((item, index) => (
              <Reveal key={item.id} delay={0.06 * index}>
                <article className="event-inset-card">
                  <span className="event-inset-card__date">
                    {formatShortDay(item.start, site)}
                  </span>
                  <h3 className="event-inset-card__title">{item.name}</h3>
                  <p className="event-inset-card__tagline">{item.tagline}</p>
                  <p className="event-inset-card__desc">{item.description}</p>
                  <div className="event-inset-card__meta">
                    <div>
                      <strong>{events.whenLabel}</strong>
                      <span>{formatTimeRange(item.start, item.end, site)}</span>
                    </div>
                    <div>
                      <strong>{events.whereLabel}</strong>
                      <span>{item.venue.name}</span>
                    </div>
                  </div>
                  <a
                    className="event-inset-card__map"
                    href={mapsSearchUrl(item.venue.mapQuery)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {events.mapLabel}
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </OlivePanelCard>
      </div>

      <div className="coastal-panorama-bridge" aria-hidden="true">
        <Image
          src={images.coastalPanorama.src}
          alt=""
          width={images.coastalPanorama.width}
          height={images.coastalPanorama.height}
        />
      </div>
    </section>
  );
}
