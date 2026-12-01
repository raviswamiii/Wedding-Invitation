import Image from "next/image";
import { ScallopedCard } from "@/components/ui/ThickCard";
import { wedding } from "@/data/wedding";
import { coupleInitials, dateParts, formatTime } from "@/utils/date";

/**
 * Full-bleed Mediterranean watercolour scene (olive canopy above, coastal village & stone estate below)
 * framing a thick die-cut scalloped cream cardstock invitation.
 */
export function HeroSection() {
  const { couple, hero, images, location, site, venue, weddingDate } = wedding;
  const [initialOne, initialTwo] = coupleInitials(
    couple.partnerOne,
    couple.partnerTwo,
  );
  const date = dateParts(weddingDate, site);
  const ceremonyTime = formatTime(weddingDate, site);

  return (
    <section
      className="hero-section"
      id="home"
      aria-labelledby="hero-couple-names"
    >
      <div className="hero-coast-layer" aria-hidden="true">
        <Image
          src={images.coastalVilla.src}
          alt={images.coastalVilla.alt}
          fill
          priority
          sizes="100vw"
        />
      </div>

      <div className="hero-sky-layer" aria-hidden="true">
        <Image
          src={images.skyOlives.src}
          alt=""
          fill
          priority
          sizes="100vw"
        />
      </div>

      <div className="hero-atmosphere" aria-hidden="true" />

      <div className="hero-card-outer">
        <ScallopedCard>
          <div className="hero-card-inner">
            <div className="hero-crest" aria-hidden="true">
              <Image
                src={images.oliveBranch.src}
                alt=""
                width={images.oliveBranch.width}
                height={images.oliveBranch.height}
                className="hero-crest__olive"
              />
              <span className="hero-crest__monogram">
                {initialOne} &amp; {initialTwo}
              </span>
            </div>

            <p className="hero-preface">{hero.preface}</p>

            <h1 id="hero-couple-names" className="hero-names">
              <span>{couple.partnerOne.firstName}</span>
              <span className="hero-names__amp" aria-hidden="true">
                &amp;
              </span>
              <span>{couple.partnerTwo.firstName}</span>
            </h1>

            <p className="hero-invite-line">{hero.invite}</p>

            <div className="hero-date-matrix">
              <span className="hero-date-side">{date.weekday}</span>
              <time dateTime={weddingDate} className="hero-date-center">
                <span className="hero-date-month">{date.month}</span>
                <span className="hero-date-day">{date.day}</span>
                <span className="hero-date-year">{date.year}</span>
              </time>
              <span className="hero-date-side">{ceremonyTime}</span>
            </div>

            <p className="hero-venue-label">
              {venue.venue.name}
              <span className="hero-venue-sub">{location}</span>
            </p>

            <Image
              src={images.villaEmblem.src}
              alt=""
              width={images.villaEmblem.width}
              height={images.villaEmblem.height}
              aria-hidden="true"
              className="hero-villa-emblem"
            />

            <a className="hero-scroll-link" href="#countdown">
              {hero.scrollLabel}
            </a>
          </div>
        </ScallopedCard>
      </div>
    </section>
  );
}
