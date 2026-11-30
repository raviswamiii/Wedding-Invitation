import Image from "next/image";
import { wedding } from "@/data/wedding";
import { celebrationDate, formatDate, formatTime, venueLocation } from "@/lib/wedding";
import { Reveal } from "@/components/ui/Reveal";

export function CelebrationsSection() {
  const events = wedding.events;

  return (
    <section className="celebrations-section" id="celebrations" aria-labelledby="celebrations-title">
      <Image src="/images/positano-coast.webp" alt="" fill sizes="100vw" className="celebrations-photo" />
      <div className="celebrations-shade" aria-hidden="true" />
      <div className="celebration-panel paper-texture">
        <Reveal>
          <p className="eyebrow">All together, by the sea</p>
          <h2 id="celebrations-title">The Celebration</h2>
          <p className="celebration-place">{venueLocation(wedding.venue)}</p>
          <p className="celebration-intro">A weekend of good food, happy tears, and dancing a little longer.</p>
        </Reveal>
        <div className="celebration-list">
          {events.map((event, index) => {
            const date = celebrationDate(event.date, wedding.weddingDate);
            return (
              <Reveal key={event.id} delay={index * 0.07}>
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
      </div>
    </section>
  );
}
