import Image from "next/image";
import { wedding } from "@/data/wedding";
import { celebrationDate, formatDate, formatTime, mapsSearchUrl, venueLocation } from "@/lib/wedding";
import { Reveal } from "@/components/ui/Reveal";

export function CelebrationsSection() {
  const location = venueLocation(wedding.venue, true);
  const mapUrl = mapsSearchUrl(wedding.venue.name, location);

  return (
    <section className="celebrations-section" id="celebrations" aria-labelledby="celebrations-title">
      <div className="celebration-panel olive-panel">
        <div className="celebration-illustration" aria-hidden="true">
          <Image src={wedding.images.coast} alt="" fill sizes="(max-width: 760px) 100vw, 42vw" />
        </div>
        <div className="celebration-copy">
          <Reveal>
            <p className="eyebrow">All together, by the sea</p>
            <h2 id="celebrations-title">The Celebration</h2>
            <p className="celebration-place">{venueLocation(wedding.venue)}</p>
            <p className="celebration-intro">A weekend of good food, happy tears, and dancing a little longer.</p>
            <a className="light-link" href={mapUrl} target="_blank" rel="noreferrer">Find the villa <span aria-hidden="true">↗</span></a>
          </Reveal>
        </div>
        <div className="celebration-list">
          {wedding.events.map((event, index) => {
            const date = celebrationDate(event.date, wedding.weddingDate);
            return (
              <Reveal key={event.id} delay={index * 0.06}>
                <article className="celebration-event">
                  <span className="celebration-event__date">
                    {formatDate(date, { locale: wedding.locale, timeZone: wedding.timeZone, weekday: "short" })}
                    <small>{formatTime(date, wedding.locale, wedding.timeZone)}</small>
                  </span>
                  <span className="celebration-event__copy">
                    <strong>{event.title}</strong>
                    <span>{event.description}</span>
                  </span>
                </article>
              </Reveal>
            );
          })}
        </div>
        <span className="olive-flower" aria-hidden="true">✿</span>
      </div>
    </section>
  );
}
