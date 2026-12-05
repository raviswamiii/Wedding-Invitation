import { wedding } from "@/data/wedding";

function formatEventDate(date: string) {
  return new Intl.DateTimeFormat(wedding.site.locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: wedding.site.timeZone,
  }).format(new Date(date));
}

function formatEventTime(date: string) {
  return new Intl.DateTimeFormat(wedding.site.locale, {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: wedding.site.timeZone,
  }).format(new Date(date));
}

export default function WeddingEvents() {
  const events = [...wedding.events.items].sort(
    (a, b) => new Date(a.start).getTime() - new Date(b.start).getTime(),
  );

  return (
    <section
      id="wedding-events"
      aria-labelledby="wedding-events-heading"
      className="invitation-reveal w-full"
    >
      <div className="mb-8 text-center">
        <p className="mb-3 font-serif text-[10px] uppercase tracking-[0.3em] text-[#A77B45]">
          {wedding.events.eyebrow}
        </p>

        <h2
          id="wedding-events-heading"
          className="font-hero text-3xl font-medium leading-tight text-[#855638] sm:text-4xl"
        >
          {wedding.events.title}
        </h2>

        <p className="mx-auto mt-3 max-w-sm text-xs leading-6 text-[#8B7059] sm:text-sm">
          {wedding.events.subtitle}
        </p>
      </div>

      <div className="relative space-y-5">
        {events.map((event, index) => {
          const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.venue.mapQuery)}`;

          return (
            <article
              key={event.id}
              className="relative rounded-t-[42px] rounded-b-xl border border-[#C49A61]/55 bg-[#FFF8ED]/65 px-4 py-6 shadow-[0_5px_18px_rgba(130,91,47,0.06)] sm:px-6"
            >
              <div className="mb-4 flex items-center justify-center gap-3">
                <span className="h-px w-8 bg-[#C49A61]/70" />

                <span className="font-serif text-[10px] uppercase tracking-[0.24em] text-[#A77B45]">
                  Celebration {String(index + 1).padStart(2, "0")}
                </span>

                <span className="h-px w-8 bg-[#C49A61]/70" />
              </div>

              <div className="text-center">
                <h3 className="font-hero text-2xl font-medium text-[#87583A] sm:text-3xl">
                  {event.name}
                </h3>

                <p className="mt-1 font-serif text-sm italic text-[#A77B45]">
                  {event.tagline}
                </p>
              </div>

              <div className="my-5 flex items-center justify-center gap-3">
                <span className="h-px flex-1 bg-[#C49A61]/40" />
                <span className="text-[#B78B53]">✦</span>
                <span className="h-px flex-1 bg-[#C49A61]/40" />
              </div>

              <div className="space-y-4 text-center">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.22em] text-[#A77B45]">
                    {wedding.events.whenLabel}
                  </p>

                  <p className="mt-1 text-sm font-medium text-[#76543B]">
                    {formatEventDate(event.start)}
                  </p>

                  <p className="mt-1 text-xs text-[#967A61]">
                    {formatEventTime(event.start)}
                    {" – "}
                    {formatEventTime(event.end)}
                  </p>
                </div>

                <div>
                  <p className="text-[9px] uppercase tracking-[0.22em] text-[#A77B45]">
                    {wedding.events.whereLabel}
                  </p>

                  <p className="mt-1 text-sm font-medium text-[#76543B]">
                    {event.venue.name}
                  </p>

                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-[10px] uppercase tracking-[0.15em] text-[#A66F40] underline decoration-[#C49A61]/50 underline-offset-4 transition-colors hover:text-[#75472C]"
                  >
                    {wedding.events.mapLabel} ↗
                  </a>
                </div>
              </div>

              <p className="mx-auto mt-5 max-w-sm text-center text-xs leading-6 text-[#8B7059]">
                {event.description}
              </p>

              <div className="mt-5 border-t border-[#C49A61]/30 pt-4 text-center">
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#A77B45]">
                  Dress Code
                </p>

                <p className="mt-1 font-serif text-sm italic text-[#87583A]">
                  {event.dressCode}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
