import Image from "next/image";
import { Drift } from "@/components/ui/Drift";
import { Reveal } from "@/components/ui/Reveal";
import { wedding } from "@/data/wedding";
import { formatTimeRange, mapsSearchUrl } from "@/utils/date";

/**
 * The main venue: its name and address, a wide painting of the lake from the palace,
 * then two paper cards: how to get there, and the celebrations held there.
 */
export function VenueSection() {
  const { events, images, site, venue } = wedding;
  const view = images.venueView;
  const day = new Intl.DateTimeFormat(site.locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: site.timeZone,
  });
  const hosted = events.items.filter((item) => item.venue.mapQuery === venue.venue.mapQuery);

  return (
    <section className="venue-section paper-surface" id="venue" aria-labelledby="venue-title">
      <Reveal className="venue-header">
        <p className="eyebrow-caps">{venue.eyebrow}</p>
        <h2 id="venue-title" className="section-title">
          {venue.venue.name}
        </h2>
        <p className="venue-address">{venue.venue.address}</p>
      </Reveal>

      <Reveal variant="zoom" delay={0.1} className="venue-view">
        <Drift y={46}>
          <Image
            src={view.src}
            alt={view.alt}
            width={view.width}
            height={view.height}
            sizes="(min-width: 1100px) 1000px, 94vw"
          />
        </Drift>
      </Reveal>

      <Reveal delay={0.1} className="venue-map">
        <a className="pill-link" href={mapsSearchUrl(venue.venue.mapQuery)} target="_blank" rel="noreferrer">
          {venue.mapLabel}
        </a>
      </Reveal>

      <div className="venue-cards">
        <Reveal variant="left" className="paper-panel-shadow">
          <div className="paper-panel venue-card">
            <h3 className="venue-card__heading">{venue.gettingThereLabel}</h3>
            <ul className="venue-notes">
              {venue.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        </Reveal>

        {hosted.length > 0 ? (
          <Reveal variant="right" delay={0.12} className="paper-panel-shadow">
            <div className="paper-panel venue-card">
              <h3 className="venue-card__heading">{venue.hostingLabel}</h3>
              <ul className="venue-hosted">
                {hosted.map((item) => (
                  <li key={item.id}>
                    <span className="venue-hosted__name">{item.name}</span>
                    <span className="venue-hosted__when">
                      {day.format(new Date(item.start))}
                      <span aria-hidden="true"> · </span>
                      {formatTimeRange(item.start, item.end, site)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
