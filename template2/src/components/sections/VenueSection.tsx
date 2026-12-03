import Image from "next/image";
import { Drift } from "@/components/ui/Drift";
import { Reveal } from "@/components/ui/Reveal";
import { wedding } from "@/data/wedding";
import { formatTimeRange, mapsSearchUrl } from "@/utils/date";

/**
 * Venue band, split in two on wide screens: the lake painting fills the left half (flush to the screen edge,
 * its right edge torn), the venue's name, address and two paper cards fill the right.
 * On phones the painting comes first, full width, and the text follows.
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
    <section className="venue-band" id="venue" aria-labelledby="venue-title">
      <Reveal variant="fade" className="venue-art">
        <Drift y={60} className="band-art-drift">
          <Image src={view.src} alt={view.alt} fill sizes="(min-width: 960px) 50vw, 100vw" className="band-art-img" />
        </Drift>
      </Reveal>

      <div className="venue-copy">
        <Reveal variant="right">
          <p className="eyebrow-caps">{venue.eyebrow}</p>
          <h2 id="venue-title" className="section-title">
            {venue.venue.name}
          </h2>
          <p className="venue-address">{venue.venue.address}</p>
          <a className="pill-link" href={mapsSearchUrl(venue.venue.mapQuery)} target="_blank" rel="noreferrer">
            {venue.mapLabel}
          </a>
        </Reveal>

        <div className="venue-cards">
          <Reveal variant="rise" delay={0.1} className="paper-panel-shadow">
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
            <Reveal variant="rise" delay={0.22} className="paper-panel-shadow">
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
      </div>
    </section>
  );
}
