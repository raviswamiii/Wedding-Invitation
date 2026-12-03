import { getImageProps } from "next/image";
import { wedding } from "@/data/wedding";
import { dateParts, formatTime } from "@/utils/date";

/** The card's painted frame: Udaipur painted in thick strokes, portrait on tall screens and landscape on wide ones. */
function CardArt() {
  const { cardPortrait, cardLandscape } = wedding.images;
  const common = { alt: "", sizes: "100vw", loading: "eager" as const };
  const {
    props: { srcSet: wide },
  } = getImageProps({ ...common, ...cardLandscape });
  const {
    props: { srcSet: tall, ...rest },
  } = getImageProps({ ...common, ...cardPortrait });
  return (
    <picture className="invite-card__art">
      <source media="(orientation: landscape)" srcSet={wide} />
      <source srcSet={tall} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- decorative, alt="" comes from getImageProps */}
      <img {...rest} draggable={false} />
    </picture>
  );
}

/**
 * The invitation card found inside the envelope: a painted frame with a panel of bare cream paper in the middle
 * (its edge is where the paint stops, not a drawn border) holding the couple's names, date and venue.
 */
export function InvitationCardSection() {
  const { couple, hero, location, site, venue, weddingDate } = wedding;
  const date = dateParts(weddingDate, site);
  const time = formatTime(weddingDate, site);

  return (
    <section className="invite-card" id="home" aria-labelledby="invite-card-names">
      <CardArt />

      <div className="invite-card__panel-shadow">
        <div className="invite-card__panel">
          <p className="invite-card__preface">{hero.preface}</p>

          <h1 id="invite-card-names" className="invite-card__names">
            <span>{couple.partnerOne.firstName}</span>
            <span className="invite-card__amp" aria-hidden="true">
              &amp;
            </span>
            <span className="sr-only"> and </span>
            <span>{couple.partnerTwo.firstName}</span>
          </h1>

          <p className="invite-card__invite">{hero.invite}</p>

          <time className="invite-card__date" dateTime={weddingDate}>
            <span className="invite-card__date-side">{date.weekday}</span>
            <span className="invite-card__date-day">{date.day}</span>
            <span className="invite-card__date-side">
              {date.month} {date.year}
            </span>
          </time>
          <p className="invite-card__time">{time}</p>

          <p className="invite-card__venue">
            {venue.venue.name}
            <span>{location}</span>
          </p>
        </div>
      </div>

      <a className="invite-card__scroll" href="#countdown">
        {hero.scrollLabel}
      </a>
    </section>
  );
}
