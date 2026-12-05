import { wedding } from "@/data/wedding";

export default function WeddingVenue() {
  const { venue, notes } = wedding.venueSection;

  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue.mapQuery)}`;

  return (
    <section
      id="wedding-venue"
      aria-labelledby="wedding-venue-heading"
      className="invitation-reveal w-full text-center"
    >
      <div className="mb-7">
        <p className="mb-3 font-serif text-[10px] uppercase tracking-[0.3em] text-[#A77B45]">
          Join Us At
        </p>

        <h2
          id="wedding-venue-heading"
          className="font-hero text-3xl font-medium leading-tight text-[#855638] sm:text-4xl"
        >
          {wedding.venueSection.heading}
        </h2>
      </div>

      <div className="rounded-t-[52px] rounded-b-xl border border-[#C49A61]/60 bg-[#FFF8ED]/65 px-5 py-8 shadow-[0_5px_20px_rgba(130,91,47,0.07)] sm:px-7">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#C49A61]/60 text-2xl text-[#A77B45]">
          ♧
        </div>

        <p className="mb-2 text-[9px] uppercase tracking-[0.25em] text-[#A77B45]">
          Wedding Celebration Venue
        </p>

        <h3 className="font-hero text-2xl font-medium leading-snug text-[#87583A] sm:text-3xl">
          {venue.name}
        </h3>

        <p className="mx-auto mt-4 max-w-xs text-xs leading-6 text-[#8B7059]">
          {venue.address}
        </p>

        <p className="mx-auto mt-5 max-w-sm text-xs leading-6 text-[#967A61]">
          {wedding.venueSection.directionsNote}
        </p>

        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex items-center justify-center gap-3 border border-[#B78B53] px-6 py-3 text-[10px] uppercase tracking-[0.18em] text-[#87583A] transition-all duration-300 hover:bg-[#B78B53] hover:text-white"
        >
          {wedding.venueSection.mapLabel}
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="mt-8 text-left">
        <h3 className="mb-5 text-center font-serif text-lg italic text-[#87583A]">
          {wedding.venueSection.gettingThereLabel}
        </h3>

        <div className="space-y-4">
          {notes.map((note, index) => (
            <div
              key={index}
              className="flex items-start gap-4 border-b border-[#C49A61]/30 pb-4 last:border-b-0"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#C49A61]/60 font-serif text-xs text-[#A77B45]">
                {index + 1}
              </span>

              <p className="pt-1 text-xs leading-6 text-[#8B7059]">{note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
