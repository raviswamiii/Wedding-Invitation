import { wedding } from "@/data/wedding";
import { celebrationDate, formatDate, formatTime } from "@/lib/wedding";
import { Reveal } from "@/components/ui/Reveal";

export function TheDaySection() {
  const weddingDay = wedding.events.filter((event) => event.day === "wedding");

  return (
    <section className="the-day-section paper-texture" id="the-day" aria-labelledby="the-day-title">
      <Reveal className="the-day-heading">
        <p className="eyebrow">{formatDate(wedding.weddingDate, { locale: wedding.locale, timeZone: wedding.timeZone, weekday: "long" })}, together</p>
        <h2 id="the-day-title">The Day</h2>
        <p className="section-intro">{wedding.invitation.ceremonyLine}</p>
      </Reveal>
      <div className="day-timeline">
        {weddingDay.map((event, index) => {
          const date = celebrationDate(event.date, wedding.weddingDate);
          return (
            <Reveal key={event.id} delay={index * 0.09}>
              <article className="day-moment">
                <span className="day-moment__marker" aria-hidden="true">{index === 0 ? "♡" : "✦"}</span>
                <time dateTime={date} className="day-moment__time">{formatTime(date, wedding.locale, wedding.timeZone)}</time>
                <div className="day-moment__copy">
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
      <p className="day-date">{formatDate(wedding.weddingDate, { locale: wedding.locale, timeZone: wedding.timeZone, weekday: "long", year: "numeric" })}</p>
      <span className="day-flower day-flower--left" aria-hidden="true">✿</span>
      <span className="day-flower day-flower--right" aria-hidden="true">✿</span>
    </section>
  );
}
