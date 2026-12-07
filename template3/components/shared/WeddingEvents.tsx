import Image from "next/image";
import { wedding } from "@/data/wedding";

function formatEventDate(date: string) {
  const parts = new Intl.DateTimeFormat(wedding.site.locale, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: wedding.site.timeZone,
  }).formatToParts(new Date(date));
  const value = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";

  return `${value("day")} ${value("month")}, ${value("year")}`;
}

function formatEventTime(date: string) {
  return new Intl.DateTimeFormat(wedding.site.locale, {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: wedding.site.timeZone,
  }).format(new Date(date));
}

const eventBadgeImages: Record<string, string> = {
  haldi: "/images/events/haldi-emblem.png",
  "tilak-mehndi": "/images/events/mehndi-emblem.png",
  sangeet: "/images/events/sangeet-emblem.png",
  reception: "/images/events/reception-emblem.png",
  "baraat-pheras": "/images/events/vedic-fire-emblem.png",
};

function LotusDivider() {
  return (
    <svg
      aria-hidden="true"
      className="h-7 w-8 text-[#a87831]"
      viewBox="0 0 40 32"
      fill="none"
    >
      <path
        d="M20 5c-2 6-5 9-11 11 3 5 7 6 11 4-4 2-7 5-8 8 4 1 7-1 8-4 1 3 4 5 8 4-1-3-4-6-8-8 4 2 8 1 11-4-6-2-9-5-11-11Z"
        fill="currentColor"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.2"
      />
      <path d="M10 28h20" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function EventBadge({ eventId }: { eventId: string }) {
  const src = eventBadgeImages[eventId] ?? "/images/events/vedic-fire-emblem.png";

  return (
    <div className="h-[104px] w-[104px] sm:h-[176px] sm:w-[176px]">
      <Image
        src={src}
        alt=""
        aria-hidden="true"
        width={512}
        height={512}
        sizes="(min-width: 640px) 176px, 104px"
        className="h-full w-full object-contain"
      />
    </div>
  );
}

export default function WeddingEvents() {
  const events = [...wedding.events.items].sort(
    (a, b) => new Date(a.start).getTime() - new Date(b.start).getTime(),
  );

  return (
    <section
      id="wedding-events"
      aria-labelledby="wedding-events-heading"
      className="border invitation-reveal relative w-[92vw] max-w-[900px] bg-transparent px-2 pb-7 pt-6 sm:px-4 sm:pb-9 sm:pt-8"
    >
      <div className="w-full">
        <div className="flex items-center justify-center gap-3" aria-hidden="true">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#c5954b]" />
          <LotusDivider />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#c5954b]" />
        </div>

        <div className="mt-1 flex items-center justify-center gap-3 sm:gap-5">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#c5954b]/70 to-[#c5954b]" />
          <h2
            id="wedding-events-heading"
            className="whitespace-nowrap font-display text-[clamp(0.48rem,2.6vw,1.2rem)] font-semibold uppercase tracking-[0.24em] text-[#7e351b]"
          >
            Wedding Events
          </h2>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#c5954b]/70 to-[#c5954b]" />
        </div>

        <div className="mt-4 text-center text-[11px] leading-none text-[#b8873a] sm:mt-5 sm:text-xs">
          ✦
        </div>

        <ol className="relative mx-auto mt-5 grid w-full max-w-[640px] translate-x-[clamp(2rem,11vw,5rem)] gap-y-5 before:absolute before:bottom-[65px] before:left-[11px] before:top-[65px] before:z-0 before:w-px before:bg-[#c99a52]/80 before:content-[''] sm:mt-4 sm:gap-y-6 sm:before:bottom-[100px] sm:before:left-[28px] sm:before:top-[100px]">
          {events.map((event) => {
            const eventNameSize =
              event.name.length > 14
                ? "text-[28px] sm:text-[48px]"
                : "text-[32px] sm:text-[58px]";

            return (
              <li
                className="relative z-10 grid min-h-[130px] grid-cols-[120px_minmax(0,1fr)] items-center gap-6 sm:min-h-[200px] sm:grid-cols-[184px_minmax(0,1fr)] sm:gap-46"
                key={event.id}
              >
                <div className="relative flex -translate-x-12 items-center justify-center sm:-translate-x-16">
                  <EventBadge eventId={event.id} />
                  <span
                    className="absolute left-[calc(50%+54px)] top-1/2 h-px w-6 -translate-y-1/2 bg-[#c99a52] after:absolute after:right-0 after:top-1/2 after:h-1.5 after:w-1.5 after:-translate-y-1/2 after:rounded-full after:bg-[#b98132] after:content-[''] sm:left-[calc(50%+86px)] sm:w-10"
                    style={{ position: "absolute" }}
                  />
                </div>

                <div className="min-w-0 py-1 text-left">
                  <h3 className={`font-display font-medium leading-none text-[#793719] ${eventNameSize}`}>
                    {event.name}
                  </h3>
                  <p className="mt-3 font-body text-[14px] leading-snug text-[#793719] sm:mt-4 sm:text-[22px]">
                    {formatEventDate(event.start)}
                    <span className="mx-1.5 text-[#9b6c32] sm:mx-2">|</span>
                    <span className="uppercase">{formatEventTime(event.start)}</span>
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
