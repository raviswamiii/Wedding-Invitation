import Image from "next/image";
import { Birds } from "@/components/ui/Birds";
import { Ornament, ShapedCard } from "@/components/ui/ShapedCard";
import { Reveal } from "@/components/ui/Reveal";
import { wedding } from "@/data/wedding";

/**
 * Venue: a wide painting of Lake Pichola from the palace, fading softly into the paper, with a clean ivory card
 * resting on its lower part: the venue's name and address, and how guests arrive (side by side).
 */
export function VenueSection() {
  const { images, venue } = wedding;
  const view = images.venueView;

  return (
    <section className="venue" id="venue" aria-labelledby="venue-title">
      <Reveal variant="fade" className="venue-view kenburns">
        <Image src={view.src} alt={view.alt} fill sizes="100vw" loading="eager" />
        <Birds seed={3} />
      </Reveal>

      <div className="venue-card-wrap">
        <Reveal variant="rise">
          <ShapedCard className="venue-card">
            <p className="eyebrow-caps">{venue.eyebrow}</p>
            <h2 id="venue-title" className="section-title settle">
              {venue.venue.name}
            </h2>
            <p className="venue-address">{venue.venue.address}</p>
            <Ornament />

            <dl className="venue-arrival">
              {venue.arrival.map((note, index) => (
                <Reveal key={note.label} delay={0.3 + index * 0.14}>
                  <dt>{note.label}</dt>
                  <dd>{note.detail}</dd>
                </Reveal>
              ))}
            </dl>
          </ShapedCard>
        </Reveal>
      </div>
    </section>
  );
}
