import Image from "next/image";
import { wedding } from "@/data/wedding";
import { mapsSearchUrl, venueLocation } from "@/lib/wedding";
import { Reveal } from "@/components/ui/Reveal";

export function VenueSection() {
  const location = venueLocation(wedding.venue, true);
  const mapUrl = mapsSearchUrl(wedding.venue.name, location);

  return (
    <section className="venue-section" id="venue" aria-labelledby="venue-title">
      <div className="venue-photo-wrap">
        <Image src={wedding.images.coast} alt={wedding.images.coastDescription} fill sizes="(max-width: 760px) 100vw, 44vw" className="venue-photo" />
        <span className="venue-photo__caption">{wedding.venue.region}</span>
      </div>
      <div className="venue-content">
        <Reveal>
          <p className="eyebrow">A place to settle in</p>
          <h2 id="venue-title">Where to stay</h2>
          <p className="venue-lede">A few places we love near the celebrations. We recommend booking early for a September weekend on the coast.</p>
        </Reveal>
        <div className="stay-cards">
          {wedding.stays.map((stay, index) => (
            <Reveal key={stay.name} delay={index * 0.08}>
              <article className="stay-card paper-texture">
                <p className="eyebrow">{stay.type}</p>
                <h3>{stay.name}</h3>
                <p>{stay.details}</p>
                <span className="stay-card__location">{stay.location}</span>
                <a className="map-link" href={stay.link} target="_blank" rel="noreferrer">Explore the area <span aria-hidden="true">↗</span></a>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="venue-details paper-texture">
          <div>
            <p className="eyebrow">The celebration</p>
            <h3>{wedding.venue.name}</h3>
            <p className="venue-location">{location}</p>
          </div>
          <ul className="venue-notes">
            {wedding.venue.travelNotes.map((note) => <li key={note}>{note}</li>)}
          </ul>
          <a className="map-link" href={mapUrl} target="_blank" rel="noreferrer">Find the venue <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  );
}
