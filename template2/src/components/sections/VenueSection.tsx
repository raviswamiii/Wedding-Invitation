import { Reveal } from "@/components/ui/Reveal";
import { ScallopedCard } from "@/components/ui/ThickCard";
import { wedding } from "@/data/wedding";
import { formatTimeRange, mapsSearchUrl } from "@/utils/date";

/**
 * Main venue details and two thick scalloped cardstock inserts:
 * arrival & travel notes alongside the celebrations hosted at the estate.
 */
export function VenueSection() {
  const { events, site, venue } = wedding;
  const dayFormatter = new Intl.DateTimeFormat(site.locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: site.timeZone,
  });

  const hostedEvents = events.items.filter(
    (item) => item.venue.mapQuery === venue.venue.mapQuery,
  );

  return (
    <section
      className="venue-section paper-surface"
      id="venue"
      aria-labelledby="venue-title"
    >
      <Reveal className="venue-header">
        <p className="eyebrow-caps">{venue.eyebrow}</p>
        <h2 id="venue-title" className="venue-title">
          {venue.venue.name}
        </h2>
        <p className="venue-address">{venue.venue.address}</p>
        <a
          className="stone-button stone-button--dark"
          href={mapsSearchUrl(venue.venue.mapQuery)}
          target="_blank"
          rel="noreferrer"
        >
          {venue.mapLabel}
        </a>
      </Reveal>

      <div className="venue-cards-grid">
        <Reveal delay={0.06}>
          <ScallopedCard className="venue-card-wrap">
            <div className="venue-card-inner">
              <h3 className="venue-card-heading">{venue.gettingThereLabel}</h3>
              <ul className="venue-notes-list">
                {venue.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          </ScallopedCard>
        </Reveal>

        {hostedEvents.length > 0 && (
          <Reveal delay={0.14}>
            <ScallopedCard className="venue-card-wrap">
              <div className="venue-card-inner">
                <h3 className="venue-card-heading">{venue.hostingLabel}</h3>
                <div className="venue-hosted-list">
                  {hostedEvents.map((item) => (
                    <div key={item.id} className="venue-hosted-item">
                      <h4>{item.name}</h4>
                      <p>
                        {dayFormatter.format(new Date(item.start))} ·{" "}
                        {formatTimeRange(item.start, item.end, site)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </ScallopedCard>
          </Reveal>
        )}
      </div>
    </section>
  );
}
