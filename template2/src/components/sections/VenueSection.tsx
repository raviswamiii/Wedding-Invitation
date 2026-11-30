import Image from "next/image";
import { wedding } from "@/data/wedding";
import { mapsSearchUrl, venueLocation } from "@/lib/wedding";
import { Reveal } from "@/components/ui/Reveal";

export function VenueSection() {
  const location = venueLocation(wedding.venue, true);
  const mapUrl = mapsSearchUrl(wedding.venue.name, location);

  return (
    <section className="venue-section" id="venue" aria-labelledby="venue-title">
      <Reveal className="venue-photo-wrap">
        <Image src="/images/positano-coast.webp" alt="Positano buildings above the waterfront" fill sizes="(max-width: 760px) 100vw, 55vw" className="venue-photo" />
      </Reveal>
      <div className="venue-paper paper-texture">
        <Reveal>
          <p className="eyebrow">The place</p>
          <h2 id="venue-title">{wedding.venue.name}</h2>
          <p className="venue-location">{location}</p>
          <ul className="venue-notes">
            {wedding.venue.travelNotes.map((note) => <li key={note}>{note}</li>)}
          </ul>
          <a className="map-link" href={mapUrl} target="_blank" rel="noreferrer">Find the location <span aria-hidden="true">↗</span></a>
        </Reveal>
      </div>
    </section>
  );
}
